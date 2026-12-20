import { Router } from 'express';
import { body, param, query as queryParam } from 'express-validator';
import { requireAuth } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';
import { crmQuery, crmQueryOne, withTransaction, pageParams, likeParam } from '../db/crm.js';
import {
  route, clean, normalizeMoney, notFound, HttpError, fieldError, actor, labelOf,
  idParam, requiredText, optionalText, oneOf, dateField, moneyField, searchQuery,
} from './crm/shared.js';
import {
  SV, STATIONERY_OPTIONS, ASSET_CONDITIONS, ASSET_STATUSES, ASSET_CODE_RE,
  MAX_UNITS_PER_REGISTRATION, MAX_LABELS_PER_PRINT, formatAssetCode, scanUrlFor,
} from '../constants/stationery.js';

/**
 * Stationery asset & equipment inventory API, mounted at /api/admin/stationery.
 *
 * Security: every route sits behind the existing admin JWT middleware, applied
 * once at the top of this router, plus an explicit role check — no route can be
 * exposed by forgetting a per-route guard. All SQL is parameterized; the only
 * interpolated fragments are fixed literals and integers from pageParams().
 *
 * Asset IDs and QR payloads are issued here, never accepted from the client.
 */
export const stationeryRouter = Router();

stationeryRouter.use(requireAuth);
stationeryRouter.use((req, res, next) => {
  if (req.admin?.role !== 'admin') return res.status(403).json({ error: 'You do not have access to stationery assets' });
  next();
});

/* ── Shared SQL ────────────────────────────────────────────────────────── */

const LIST_COLUMNS = `
  a.id, a.asset_code, a.qr_payload, a.name, a.category, a.tracking, a.quantity, a.asset_condition, a.status,
  a.brand, a.model, a.serial_number, a.location, a.last_verified_at, a.last_verified_by,
  a.last_verification, a.created_at`;

const DETAIL_COLUMNS = `${LIST_COLUMNS},
  a.purchase_date, a.purchase_cost, a.supplier, a.notes, a.created_by, a.updated_at`;

/** Fields an admin may write. asset_code and qr_payload are deliberately absent. */
const EDITABLE = [
  'name', 'category', 'tracking', 'quantity', 'asset_condition', 'status', 'brand', 'model',
  'serial_number', 'purchase_date', 'purchase_cost', 'location', 'supplier', 'notes',
];

const assetRules = [
  requiredText('name', 'Asset name'),
  oneOf('category', 'Category', SV.category),
  oneOf('tracking', 'Tracking', SV.tracking),
  body('quantity').optional({ values: 'falsy' })
    .isInt({ min: 1, max: 1_000_000 }).withMessage('Quantity must be a whole number of at least 1').toInt(),
  oneOf('asset_condition', 'Condition', SV.condition),
  oneOf('status', 'Status', SV.status),
  optionalText('brand', 'Brand', 100),
  optionalText('model', 'Model', 100),
  optionalText('serial_number', 'Serial number', 100),
  dateField('purchase_date', 'Purchase date'),
  moneyField('purchase_cost', 'Purchase cost'),
  optionalText('location', 'Location', 190),
  optionalText('supplier', 'Supplier', 190),
  optionalText('notes', 'Notes', 2000),
];

const assetValues = b => {
  const tracking = b.tracking;
  return {
    name:            clean(b.name),
    category:        b.category,
    tracking,
    // A counted batch carries a quantity; an individual item is always exactly one.
    quantity:        tracking === 'bulk' ? (Number(b.quantity) || 1) : 1,
    asset_condition: b.asset_condition,
    status:          b.status,
    brand:           clean(b.brand),
    model:           clean(b.model),
    serial_number:   tracking === 'bulk' ? null : clean(b.serial_number),
    purchase_date:   clean(b.purchase_date),
    purchase_cost:   normalizeMoney(b.purchase_cost),
    location:        clean(b.location),
    supplier:        clean(b.supplier),
    notes:           clean(b.notes),
  };
};

/** Appends a line to an asset's own history (never to the CRM activity log). */
function logEvent(tx, assetId, action, description, req) {
  return tx.query(
    'INSERT INTO stationery_asset_events (asset_id, action, description, actor) VALUES (?, ?, ?, ?)',
    [assetId, action, description.slice(0, 500), actor(req)],
  );
}

/**
 * A serial number identifies one physical device, so two live records may not
 * share one (case-insensitive). `exceptId` skips the asset being edited.
 */
async function assertSerialFree(tx, serials, exceptId = null) {
  for (const serial of serials) {
    if (!serial) continue;
    const clash = await tx.queryOne(
      `SELECT asset_code FROM stationery_assets
       WHERE LOWER(serial_number) = LOWER(?) ${exceptId ? 'AND id <> ?' : ''} LIMIT 1`,
      exceptId ? [serial, exceptId] : [serial],
    );
    if (clash) throw fieldError('serial_number', `Serial number ${serial} is already registered as ${clash.asset_code}`);
  }
}

/**
 * Issues the next asset ID. The counter row is incremented and read through
 * LAST_INSERT_ID(expr) on the transaction's own connection, which takes a row
 * lock until commit — two simultaneous registrations can never get the same
 * number, and a rolled-back registration gives its number back. The UNIQUE key
 * on asset_code is the final guarantee.
 */
async function nextAssetCode(tx) {
  await tx.query(
    "UPDATE stationery_sequences SET seq_value = LAST_INSERT_ID(seq_value + 1) WHERE name = 'asset'",
  );
  const row = await tx.queryOne('SELECT LAST_INSERT_ID() AS n');
  const n = Number(row?.n);
  if (!n) throw new Error('Asset ID sequence is not initialised');
  return formatAssetCode(n);
}

/* ── Filters (shared by the list and "select all matching") ─────────────── */

const listFilterRules = [
  searchQuery(),
  queryParam('category').optional().isIn(['', ...SV.category]),
  queryParam('condition').optional().isIn(['', ...SV.condition]),
  queryParam('status').optional().isIn(['', ...SV.status]),
  queryParam('tracking').optional().isIn(['', ...SV.tracking]),
  queryParam('stocktake').optional().isIn(['', 'pending', 'verified']),
  queryParam('since').optional({ values: 'falsy' }).isISO8601({ strict: true }),
];

function buildWhere(q) {
  let where = '1=1';
  const params = [];
  if (q.category)  { where += ' AND a.category = ?';        params.push(q.category); }
  if (q.condition) { where += ' AND a.asset_condition = ?'; params.push(q.condition); }
  if (q.status)    { where += ' AND a.status = ?';          params.push(q.status); }
  if (q.tracking)  { where += ' AND a.tracking = ?';        params.push(q.tracking); }

  // Stock-take round: "pending" = not yet checked since the round started.
  if (q.stocktake && q.since) {
    const since = `${q.since.slice(0, 10)} 00:00:00`;
    if (q.stocktake === 'pending') {
      // Retired items are out of service and are not expected on the shelf.
      where += " AND a.status <> 'retired' AND (a.last_verified_at IS NULL OR a.last_verified_at < ?)";
    } else {
      where += ' AND a.last_verified_at >= ?';
    }
    params.push(since);
  }

  const search = (q.search || '').trim();
  if (search) {
    const like = likeParam(search);
    where += ` AND (a.asset_code LIKE ? OR a.name LIKE ? OR a.brand LIKE ? OR a.model LIKE ?
                    OR a.serial_number LIKE ? OR a.location LIKE ? OR a.supplier LIKE ?)`;
    params.push(like, like, like, like, like, like, like);
  }
  return { where, params };
}

/* ── Options ───────────────────────────────────────────────────────────── */

stationeryRouter.get('/options', (req, res) => res.json(STATIONERY_OPTIONS));

/* ── Summary (stock-take dashboard) ────────────────────────────────────── */

stationeryRouter.get(
  '/summary',
  queryParam('since').optional({ values: 'falsy' }).isISO8601({ strict: true }),
  handleValidation,
  route('stationery summary', async (req, res) => {
    const since = req.query.since ? `${req.query.since.slice(0, 10)} 00:00:00` : null;
    const totals = await crmQueryOne(
      `SELECT COUNT(*) AS total,
              COALESCE(SUM(status = 'active'), 0)      AS active,
              COALESCE(SUM(status = 'maintenance'), 0) AS maintenance,
              COALESCE(SUM(status = 'missing'), 0)     AS missing,
              COALESCE(SUM(status = 'retired'), 0)     AS retired,
              COALESCE(SUM(asset_condition = 'damaged' AND status <> 'retired'), 0) AS damaged,
              COALESCE(SUM(tracking = 'bulk'), 0)      AS batches,
              COALESCE(SUM(CASE WHEN tracking = 'bulk' THEN quantity ELSE 0 END), 0) AS batch_units,
              COALESCE(SUM(status <> 'retired'), 0)    AS in_scope,
              COALESCE(SUM(status <> 'retired' AND last_verified_at IS NOT NULL AND last_verified_at >= ?), 0) AS verified,
              MAX(last_verified_at) AS last_check
       FROM stationery_assets`,
      [since || '9999-12-31 00:00:00'],
    );
    const byCategory = await crmQuery(
      'SELECT category, COUNT(*) AS items FROM stationery_assets GROUP BY category ORDER BY items DESC',
    );
    res.json({ totals, by_category: byCategory, since: since ? since.slice(0, 10) : null });
  }),
);

/* ── List ──────────────────────────────────────────────────────────────── */

stationeryRouter.get(
  '/assets',
  listFilterRules,
  queryParam('sort').optional().isIn(['', 'newest', 'oldest', 'name', 'code', 'verified']),
  handleValidation,
  route('stationery list', async (req, res) => {
    const { page, limit, offset } = pageParams(req.query, 25);
    const { where, params } = buildWhere(req.query);
    const ORDER = {
      newest:   'a.id DESC',
      oldest:   'a.id ASC',
      name:     'a.name ASC, a.id ASC',
      code:     'a.asset_code ASC',
      verified: 'a.last_verified_at IS NULL DESC, a.last_verified_at ASC, a.id ASC',
    };
    const order = ORDER[req.query.sort] || ORDER.newest;

    const [count, rows] = await Promise.all([
      crmQueryOne(`SELECT COUNT(*) AS total FROM stationery_assets a WHERE ${where}`, params),
      crmQuery(
        `SELECT ${LIST_COLUMNS} FROM stationery_assets a WHERE ${where} ORDER BY ${order} LIMIT ${limit} OFFSET ${offset}`,
        params,
      ),
    ]);
    res.json({ data: rows, total: count.total, page, limit });
  }),
);

/** Ids of every asset matching the filters — powers "select all matching" for label printing. */
stationeryRouter.get(
  '/assets-ids',
  listFilterRules,
  handleValidation,
  route('stationery ids', async (req, res) => {
    const { where, params } = buildWhere(req.query);
    const rows = await crmQuery(
      `SELECT a.id FROM stationery_assets a WHERE ${where} ORDER BY a.id ASC LIMIT ${MAX_LABELS_PER_PRINT + 1}`,
      params,
    );
    res.json({
      ids: rows.slice(0, MAX_LABELS_PER_PRINT).map(r => r.id),
      truncated: rows.length > MAX_LABELS_PER_PRINT,
      max: MAX_LABELS_PER_PRINT,
    });
  }),
);

/* ── Label data (only what is printed — no cost, no notes) ─────────────── */

stationeryRouter.post(
  '/labels',
  body('ids').isArray({ min: 1, max: MAX_LABELS_PER_PRINT })
    .withMessage(`Choose between 1 and ${MAX_LABELS_PER_PRINT} assets`),
  body('ids.*').isInt({ min: 1 }).toInt(),
  handleValidation,
  route('stationery labels', async (req, res) => {
    const ids = [...new Set(req.body.ids)];
    const rows = await crmQuery(
      `SELECT id, asset_code, qr_payload, name, category, brand, model
       FROM stationery_assets WHERE id IN (${ids.map(() => '?').join(', ')})`,
      ids,
    );
    // Keep the order the admin selected.
    const byId = new Map(rows.map(r => [r.id, r]));
    res.json({ data: ids.map(id => byId.get(id)).filter(Boolean) });
  }),
);

/* ── QR scan resolution ────────────────────────────────────────────────── */

stationeryRouter.get(
  '/scan/:code',
  param('code').isString().trim().toUpperCase()
    .matches(ASSET_CODE_RE).withMessage('That is not a Clix asset ID'),
  handleValidation,
  route('stationery scan', async (req, res) => {
    const asset = await crmQueryOne(
      'SELECT id, asset_code, name FROM stationery_assets WHERE asset_code = ?',
      [req.params.code],
    );
    if (!asset) throw notFound('Asset');
    res.json({ data: asset });
  }),
);

/* ── Detail ────────────────────────────────────────────────────────────── */

stationeryRouter.get(
  '/assets/:id',
  idParam(),
  handleValidation,
  route('stationery detail', async (req, res) => {
    const asset = await crmQueryOne(`SELECT ${DETAIL_COLUMNS} FROM stationery_assets a WHERE a.id = ?`, [req.params.id]);
    if (!asset) throw notFound('Asset');
    const [verifications, events] = await Promise.all([
      crmQuery(
        `SELECT id, result, condition_observed, counted_quantity, location_observed, notes, verified_by, verified_at
         FROM stationery_asset_verifications WHERE asset_id = ? ORDER BY verified_at DESC, id DESC LIMIT 50`,
        [asset.id],
      ),
      crmQuery(
        `SELECT id, action, description, actor, created_at
         FROM stationery_asset_events WHERE asset_id = ? ORDER BY created_at DESC, id DESC LIMIT 50`,
        [asset.id],
      ),
    ]);
    res.json({ data: asset, verifications, events });
  }),
);

/* ── Register ──────────────────────────────────────────────────────────── */

stationeryRouter.post(
  '/assets',
  assetRules,
  body('units').optional({ values: 'falsy' })
    .isInt({ min: 1, max: MAX_UNITS_PER_REGISTRATION })
    .withMessage(`Register between 1 and ${MAX_UNITS_PER_REGISTRATION} units at a time`).toInt(),
  body('serial_numbers').optional({ values: 'null' }).isArray({ max: MAX_UNITS_PER_REGISTRATION }),
  body('serial_numbers.*').optional({ values: 'null' }).isString().trim().isLength({ max: 100 }),
  handleValidation,
  route('stationery create', async (req, res) => {
    const v = assetValues(req.body);
    // Several identical devices = several records, each with its own ID and QR.
    const units = v.tracking === 'individual' ? (req.body.units || 1) : 1;

    let serials;
    if (units === 1) {
      serials = [v.serial_number];
    } else {
      const list = (req.body.serial_numbers || []).map(clean);
      if (list.length > units) throw fieldError('serial_numbers', `You listed ${list.length} serial numbers for ${units} units`);
      serials = Array.from({ length: units }, (_, i) => list[i] || null);
    }
    const given = serials.filter(Boolean).map(s => s.toLowerCase());
    if (new Set(given).size !== given.length) {
      throw fieldError(units === 1 ? 'serial_number' : 'serial_numbers', 'The same serial number is listed twice');
    }

    const created = await withTransaction(async tx => {
      await assertSerialFree(tx, serials);
      const out = [];
      for (let i = 0; i < units; i += 1) {
        const code = await nextAssetCode(tx);
        const row = { ...v, serial_number: serials[i] };
        const result = await tx.query(
          `INSERT INTO stationery_assets (asset_code, qr_payload, ${EDITABLE.join(', ')}, created_by)
           VALUES (?, ?, ${EDITABLE.map(() => '?').join(', ')}, ?)`,
          [code, scanUrlFor(code), ...EDITABLE.map(k => row[k]), actor(req)],
        );
        await logEvent(
          tx, result.insertId, 'asset.registered',
          `Registered ${code} — ${v.name}${units > 1 ? ` (unit ${i + 1} of ${units})` : ''}`, req,
        );
        out.push({ id: result.insertId, asset_code: code });
      }
      return out;
    });

    res.status(201).json({ success: true, data: created, id: created[0].id });
  }),
);

/* ── Edit (never touches asset_code or qr_payload) ─────────────────────── */

stationeryRouter.put(
  '/assets/:id',
  idParam(),
  assetRules,
  handleValidation,
  route('stationery update', async (req, res) => {
    const id = req.params.id;
    const v = assetValues(req.body);
    await withTransaction(async tx => {
      const before = await tx.queryOne(
        'SELECT id, asset_code, name, status, asset_condition FROM stationery_assets WHERE id = ? FOR UPDATE',
        [id],
      );
      if (!before) throw notFound('Asset');
      await assertSerialFree(tx, [v.serial_number], id);

      await tx.query(
        `UPDATE stationery_assets SET ${EDITABLE.map(k => `${k} = ?`).join(', ')} WHERE id = ?`,
        [...EDITABLE.map(k => v[k]), id],
      );

      const changes = [];
      if (before.status !== v.status) {
        changes.push(`status ${labelOf(ASSET_STATUSES, before.status)} → ${labelOf(ASSET_STATUSES, v.status)}`);
      }
      if (before.asset_condition !== v.asset_condition) {
        changes.push(`condition ${labelOf(ASSET_CONDITIONS, before.asset_condition)} → ${labelOf(ASSET_CONDITIONS, v.asset_condition)}`);
      }
      await logEvent(tx, id, 'asset.updated', `Details updated${changes.length ? ` (${changes.join(', ')})` : ''}`, req);
    });
    res.json({ success: true });
  }),
);

/* ── Quick status change (mark missing / maintenance / retire / reactivate) ─ */

stationeryRouter.post(
  '/assets/:id/status',
  idParam(),
  oneOf('status', 'Status', SV.status),
  optionalText('note', 'Note', 255),
  handleValidation,
  route('stationery status', async (req, res) => {
    const { status } = req.body;
    const note = clean(req.body.note);
    await withTransaction(async tx => {
      const asset = await tx.queryOne('SELECT id, status FROM stationery_assets WHERE id = ? FOR UPDATE', [req.params.id]);
      if (!asset) throw notFound('Asset');
      if (asset.status === status) throw new HttpError(409, `This asset is already ${labelOf(ASSET_STATUSES, status)}`);
      await tx.query('UPDATE stationery_assets SET status = ? WHERE id = ?', [status, asset.id]);
      await logEvent(
        tx, asset.id, 'asset.status',
        `Status ${labelOf(ASSET_STATUSES, asset.status)} → ${labelOf(ASSET_STATUSES, status)}${note ? ` — ${note}` : ''}`, req,
      );
    });
    res.json({ success: true });
  }),
);

/* ── Stock-take verification ───────────────────────────────────────────────
   One physical check, appended to the history. The verifier and time come
   from the session and the database clock, never from the form.
   - Found: a Missing item becomes Active again; the observed condition and
     location (if given) update the asset.
   - Not found: the asset becomes Missing. Nothing is deleted. */

stationeryRouter.post(
  '/assets/:id/verify',
  idParam(),
  oneOf('result', 'Result', SV.verification),
  oneOf('condition_observed', 'Condition', SV.condition, { required: false }),
  body('counted_quantity').optional({ values: 'null' })
    .isInt({ min: 0, max: 1_000_000 }).withMessage('Counted quantity must be a whole number').toInt(),
  optionalText('location_observed', 'Location', 190),
  optionalText('notes', 'Notes', 500),
  handleValidation,
  route('stationery verify', async (req, res) => {
    const b = req.body;
    const found = b.result === 'found';
    const result = await withTransaction(async tx => {
      const asset = await tx.queryOne(
        'SELECT id, asset_code, tracking, quantity, status, asset_condition, location FROM stationery_assets WHERE id = ? FOR UPDATE',
        [req.params.id],
      );
      if (!asset) throw notFound('Asset');

      const condition = found ? (b.condition_observed || null) : null;
      const location = found ? clean(b.location_observed) : null;
      const counted = found && asset.tracking === 'bulk' && Number.isInteger(b.counted_quantity) ? b.counted_quantity : null;

      await tx.query(
        `INSERT INTO stationery_asset_verifications
           (asset_id, result, condition_observed, counted_quantity, location_observed, notes, verified_by)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [asset.id, b.result, condition, counted, location, clean(b.notes), actor(req)],
      );

      let status = asset.status;
      if (!found) status = 'missing';
      else if (asset.status === 'missing') status = 'active';

      await tx.query(
        `UPDATE stationery_assets
         SET last_verified_at = CURRENT_TIMESTAMP, last_verified_by = ?, last_verification = ?,
             status = ?, asset_condition = COALESCE(?, asset_condition), location = COALESCE(?, location)
         WHERE id = ?`,
        [actor(req), b.result, status, condition, location, asset.id],
      );

      const parts = [found ? 'Verified on site' : 'Not found during stock-take — marked Missing'];
      if (condition && condition !== asset.asset_condition) parts.push(`condition now ${labelOf(ASSET_CONDITIONS, condition)}`);
      if (counted !== null) parts.push(`counted ${counted} of ${asset.quantity}`);
      if (found && asset.status === 'missing') parts.push('back to Active');
      await logEvent(tx, asset.id, found ? 'stocktake.found' : 'stocktake.missing', parts.join(', '), req);

      return { status, counted_mismatch: counted !== null && counted !== asset.quantity };
    });
    res.json({ success: true, ...result });
  }),
);

/* ── Permanent delete (registered by mistake only) ─────────────────────────
   A real asset is never deleted: it is marked Missing or Retired and keeps
   its history. Deletion is refused once an asset has any stock-take record,
   because that history is evidence the item existed. The asset ID is not
   reused afterwards (the sequence only moves forward). */

stationeryRouter.delete(
  '/assets/:id',
  idParam(),
  body('confirm_code').isString().withMessage('Type the asset ID to confirm').trim().toUpperCase(),
  handleValidation,
  route('stationery delete', async (req, res) => {
    await withTransaction(async tx => {
      const asset = await tx.queryOne('SELECT id, asset_code FROM stationery_assets WHERE id = ? FOR UPDATE', [req.params.id]);
      if (!asset) throw notFound('Asset');
      if (req.body.confirm_code !== asset.asset_code) {
        throw fieldError('confirm_code', `Type ${asset.asset_code} exactly to confirm`);
      }
      const checks = await tx.queryOne(
        'SELECT COUNT(*) AS n FROM stationery_asset_verifications WHERE asset_id = ?',
        [asset.id],
      );
      if (Number(checks.n) > 0) {
        throw new HttpError(409, 'This asset has stock-take history, so it cannot be deleted. Mark it Retired or Missing instead.');
      }
      await tx.query('DELETE FROM stationery_asset_events WHERE asset_id = ?', [asset.id]);
      await tx.query('DELETE FROM stationery_assets WHERE id = ?', [asset.id]);
    });
    res.json({ success: true });
  }),
);

