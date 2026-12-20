/**
 * Stationery asset allowlists — the single source of truth for every
 * category, condition, status and tracking value. Stored as VARCHAR (not DB
 * ENUMs) so adding a value only means editing this file, exactly like
 * constants/crm.js. The admin UI fetches these through
 * GET /api/admin/stationery/options instead of hardcoding its own copy.
 *
 * Condition and status are deliberately separate questions:
 *   condition = what physical state the item is in   (New, Good, Fair, Damaged)
 *   status    = what is happening with it right now  (Active, Under Maintenance, Missing, Retired)
 * A damaged printer can still be Active; a brand-new laptop can be Missing.
 */

/* global process -- Node module; the root ESLint config assumes browser globals */

const option = (value, label) => ({ value, label });
const values = list => list.map(o => o.value);

/** Prefix of every asset ID: CLIX-ST-000001. Never change it once labels are printed. */
export const ASSET_CODE_PREFIX = 'CLIX-ST-';
export const ASSET_CODE_DIGITS = 6;
export const ASSET_CODE_RE = /^CLIX-ST-\d{6,}$/;

/**
 * Base URL encoded into every QR code, followed by /admin/stationery/scan/<asset id>.
 * It is captured into `qr_payload` when the asset is registered and never
 * rewritten, so a printed label keeps working even if this setting changes.
 */
export const ASSET_SCAN_BASE = (process.env.ADMIN_APP_URL || 'https://clixworks.co.tz').replace(/\/+$/, '');

export const ASSET_CATEGORIES = [
  option('printer', 'Printer'),
  option('photocopier', 'Photocopier'),
  option('scanner', 'Scanner'),
  option('computer', 'Computer'),
  option('laptop', 'Laptop'),
  option('laminator', 'Laminating Machine'),
  option('binding_machine', 'Binding Machine'),
  option('paper_cutter', 'Paper Cutter'),
  option('guillotine', 'Guillotine Cutter'),
  option('furniture', 'Office Furniture'),
  option('stationery_tool', 'Stationery Tool'),
  option('other', 'Other Equipment'),
];

export const ASSET_CONDITIONS = [
  option('new', 'New'),
  option('good', 'Good'),
  option('fair', 'Fair'),
  option('damaged', 'Damaged'),
];

export const ASSET_STATUSES = [
  option('active', 'Active'),
  option('maintenance', 'Under Maintenance'),
  option('missing', 'Missing'),
  option('retired', 'Retired'),
];

/**
 * individual = one physical device per record (own ID, own QR, own serial).
 * bulk       = a counted batch of identical small items under one ID
 *              (e.g. 12 staplers), where `quantity` is the count.
 */
export const ASSET_TRACKING = [
  option('individual', 'Individual item'),
  option('bulk', 'Counted batch'),
];

export const VERIFICATION_RESULTS = [
  option('found', 'Found'),
  option('missing', 'Not found'),
];

/** Most identical devices registered in one go (each gets its own ID + QR). */
export const MAX_UNITS_PER_REGISTRATION = 50;
/** Most labels printed in one job — keeps one print request a sensible size. */
export const MAX_LABELS_PER_PRINT = 300;

export const SV = {
  category:     values(ASSET_CATEGORIES),
  condition:    values(ASSET_CONDITIONS),
  status:       values(ASSET_STATUSES),
  tracking:     values(ASSET_TRACKING),
  verification: values(VERIFICATION_RESULTS),
};

export const STATIONERY_OPTIONS = {
  categories:           ASSET_CATEGORIES,
  conditions:           ASSET_CONDITIONS,
  statuses:             ASSET_STATUSES,
  tracking:             ASSET_TRACKING,
  verification_results: VERIFICATION_RESULTS,
  max_units:            MAX_UNITS_PER_REGISTRATION,
  max_labels:           MAX_LABELS_PER_PRINT,
};

export const formatAssetCode = n => `${ASSET_CODE_PREFIX}${String(n).padStart(ASSET_CODE_DIGITS, '0')}`;
export const scanUrlFor = code => `${ASSET_SCAN_BASE}/admin/stationery/scan/${code}`;
