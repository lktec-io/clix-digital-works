import { useState } from 'react';
import { API } from '../../../config/api';
import { useApi, useFormState, useMutation } from '../../../hooks/useCrm';
import { fieldErrors, formatDateTime, labelFor } from '../../../utils/crm';
import { SW_ASSET, STATUS_HELP_ASSET } from '../../../utils/stationery';
import { Modal, Field, Select, FormSection, FormError, MoreDetails, ErrorState } from '../crm/ui';

const str = v => (v === null || v === undefined ? '' : String(v));

const DEFAULTS = {
  name: '', category: '', tracking: 'individual', quantity: '1', asset_condition: 'good', status: 'active',
  brand: '', model: '', serial_number: '', purchase_date: '', purchase_cost: '', location: '', supplier: '', notes: '',
};

/**
 * Register / edit an asset. The Asset ID is never typed: the server issues it
 * on save and it can't be changed afterwards (so its QR label stays valid).
 * Registering several identical devices creates one record per device.
 */
export function AssetForm({ asset, options, onClose, onSaved }) {
  const isEdit = Boolean(asset?.id);
  const { values, set, bind } = useFormState(() => (
    Object.fromEntries(Object.entries(DEFAULTS).map(([k, d]) => [k, asset?.[k] != null ? str(asset[k]) : d]))
  ));
  const [units, setUnits] = useState('1');
  const [serialList, setSerialList] = useState('');
  const [showMore, setShowMore] = useState(isEdit && Boolean(asset.purchase_date || asset.purchase_cost || asset.supplier || asset.notes));
  const { run, busy, error } = useMutation();
  const errors = fieldErrors(error);

  const isBatch = values.tracking === 'bulk';
  const unitCount = Math.max(1, Math.min(options?.max_units || 50, parseInt(units, 10) || 1));
  const multi = !isEdit && !isBatch && unitCount > 1;

  const submit = async e => {
    e.preventDefault();
    const body = { ...values, quantity: isBatch ? values.quantity : 1 };
    if (!isEdit && !isBatch) {
      body.units = unitCount;
      if (multi) {
        body.serial_numbers = serialList.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
        body.serial_number = '';
      }
    }
    try {
      const res = await run(isEdit ? `${API.stationeryAssets}/${asset.id}` : API.stationeryAssets, {
        method: isEdit ? 'PUT' : 'POST', body,
      });
      onSaved?.(res);
    } catch { /* shown below */ }
  };

  const saveLabel = multi ? `Register ${unitCount} Assets` : isEdit ? 'Save Changes' : 'Register Asset';

  return (
    <Modal
      open
      size="lg"
      title={isEdit ? `Edit ${asset.asset_code}` : 'Register Asset'}
      onClose={onClose}
      busy={busy}
      footer={(
        <>
          <button type="button" className="crm-btn crm-btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button type="submit" form="stn-asset-form" className="crm-btn crm-btn-primary" disabled={busy || !options}>
            {busy ? 'Saving…' : saveLabel}
          </button>
        </>
      )}
    >
      <form id="stn-asset-form" onSubmit={submit} noValidate>
        <div className="stn-id-note">
          <span className="stn-id-note__label">Asset ID</span>
          {isEdit
            ? <span className="stn-code">{asset.asset_code}</span>
            : <span className="stn-id-note__auto">Assigned automatically when you save{multi ? ` — one per unit (${unitCount})` : ''}</span>}
          <span className="stn-id-note__hint">{isEdit ? 'Fixed — the printed QR label always points here.' : 'A QR code is created with it.'}</span>
        </div>

        <FormSection>
          <Field label="Asset name" required error={errors.name} full>
            {id => <input id={id} className="crm-input" maxLength={190} placeholder="e.g. HP LaserJet Printer" {...bind('name')} />}
          </Field>
          <Field label="Category" required error={errors.category}>
            {id => <Select id={id} value={values.category} onChange={v => set('category', v)} options={options?.categories} placeholder="Choose a category" />}
          </Field>
          <Field label="How is it counted?" required sw={SW_ASSET.tracking} error={errors.tracking}>
            {id => <Select id={id} value={values.tracking} onChange={v => set('tracking', v)} options={options?.tracking} />}
          </Field>

          {isBatch ? (
            <Field label="Quantity" required error={errors.quantity} hint="Number of identical items in this batch.">
              {id => <input id={id} className="crm-input" type="number" min={1} inputMode="numeric" {...bind('quantity')} />}
            </Field>
          ) : !isEdit && (
            <Field label="Number of units" sw={SW_ASSET.units} error={errors.units}
              hint={`Identical devices, 1–${options?.max_units || 50}. Each gets its own record.`}>
              {id => <input id={id} className="crm-input" type="number" min={1} max={options?.max_units || 50} inputMode="numeric" value={units} onChange={e => setUnits(e.target.value)} />}
            </Field>
          )}

          <Field label="Condition" required sw={SW_ASSET.condition} error={errors.asset_condition}>
            {id => <Select id={id} value={values.asset_condition} onChange={v => set('asset_condition', v)} options={options?.conditions} />}
          </Field>
          <Field label="Status" required sw={SW_ASSET.status} error={errors.status} hint={STATUS_HELP_ASSET[values.status]}>
            {id => <Select id={id} value={values.status} onChange={v => set('status', v)} options={options?.statuses} />}
          </Field>
        </FormSection>

        <FormSection title="Identification">
          <Field label="Brand" optional error={errors.brand}>
            {id => <input id={id} className="crm-input" maxLength={100} placeholder="e.g. HP" {...bind('brand')} />}
          </Field>
          <Field label="Model" optional error={errors.model}>
            {id => <input id={id} className="crm-input" maxLength={100} placeholder="e.g. LaserJet Pro" {...bind('model')} />}
          </Field>
          {!isBatch && !multi && (
            <Field label="Serial number" optional error={errors.serial_number}>
              {id => <input id={id} className="crm-input" maxLength={100} autoComplete="off" placeholder="e.g. HP123456" {...bind('serial_number')} />}
            </Field>
          )}
          {multi && (
            <Field label="Serial numbers" optional full error={errors.serial_numbers || errors.serial_number}
              hint={`One per line, in unit order. Leave blank if unknown — you can add them per asset later.`}>
              {id => <textarea id={id} className="crm-input stn-serials" rows={Math.min(6, unitCount)} value={serialList} onChange={e => setSerialList(e.target.value)} />}
            </Field>
          )}
          <Field label="Location" optional error={errors.location}>
            {id => <input id={id} className="crm-input" maxLength={190} placeholder="e.g. Clix Stationery Office" {...bind('location')} />}
          </Field>
        </FormSection>

        <MoreDetails
          open={showMore || Boolean(errors.purchase_date || errors.purchase_cost || errors.supplier || errors.notes)}
          onToggle={() => setShowMore(o => !o)}
          label="Add purchase details & notes"
        >
          <FormSection title="Purchase & notes">
            <Field label="Purchase date" optional error={errors.purchase_date}>
              {id => <input id={id} className="crm-input" type="date" {...bind('purchase_date')} />}
            </Field>
            <Field label={multi ? 'Purchase cost per unit (TZS)' : 'Purchase cost (TZS)'} optional error={errors.purchase_cost}>
              {id => <input id={id} className="crm-input" inputMode="decimal" autoComplete="off" placeholder="e.g. 1,250,000" {...bind('purchase_cost')} />}
            </Field>
            <Field label="Supplier" optional error={errors.supplier} full>
              {id => <input id={id} className="crm-input" maxLength={190} {...bind('supplier')} />}
            </Field>
            <Field label="Description / notes" optional error={errors.notes} full hint="Internal only — never printed on the label or in the QR code.">
              {id => <textarea id={id} className="crm-input" rows={3} maxLength={2000} {...bind('notes')} />}
            </Field>
          </FormSection>
        </MoreDetails>

        <FormError error={error} />
      </form>
    </Modal>
  );
}

/**
 * Edit from a list row. List rows deliberately omit purchase cost, supplier
 * and notes, so the full record is loaded first — saving a partial row would
 * otherwise blank those fields.
 */
export function EditAsset({ assetId, options, onClose, onSaved }) {
  const { data, error, reload } = useApi(`${API.stationeryAssets}/${assetId}`);
  if (data?.data) return <AssetForm asset={data.data} options={options} onClose={onClose} onSaved={onSaved} />;
  return (
    <Modal open size="sm" title="Edit asset" onClose={onClose}>
      {error
        ? <ErrorState error={error} what="this asset" onRetry={reload} />
        : <p className="crm-confirm-text" role="status">Loading asset…</p>}
    </Modal>
  );
}

/**
 * Stock-take check for one asset. The verifier and the time are recorded by
 * the server from the signed-in session and its clock.
 */
export function VerifyForm({ asset, options, onClose, onSaved }) {
  const { values, set, bind } = useFormState(() => ({
    result: 'found', condition_observed: asset.asset_condition, counted_quantity: asset.tracking === 'bulk' ? String(asset.quantity) : '',
    location_observed: asset.location || '', notes: '',
  }));
  const { run, busy, error } = useMutation();
  const errors = fieldErrors(error);
  const found = values.result === 'found';

  const submit = async e => {
    e.preventDefault();
    const body = {
      result: values.result,
      notes: values.notes,
      ...(found ? {
        condition_observed: values.condition_observed,
        location_observed: values.location_observed,
        counted_quantity: asset.tracking === 'bulk' && values.counted_quantity !== '' ? Number(values.counted_quantity) : null,
      } : {}),
    };
    try {
      const res = await run(`${API.stationeryAssets}/${asset.id}/verify`, { method: 'POST', body });
      onSaved?.(res);
    } catch { /* shown below */ }
  };

  return (
    <Modal
      open
      title="Stock-take check"
      onClose={onClose}
      busy={busy}
      footer={(
        <>
          <button type="button" className="crm-btn crm-btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button type="submit" form="stn-verify-form" className={`crm-btn ${found ? 'crm-btn-primary' : 'crm-btn-danger'}`} disabled={busy}>
            {busy ? 'Saving…' : found ? 'Confirm Verified' : 'Mark as Missing'}
          </button>
        </>
      )}
    >
      <form id="stn-verify-form" onSubmit={submit} noValidate>
        <p className="crm-form-context">
          <span className="stn-code">{asset.asset_code}</span> {asset.name}
          {asset.last_verified_at && <span className="crm-muted"> · last checked {formatDateTime(asset.last_verified_at)}</span>}
        </p>
        <p className="crm-sw" style={{ marginBottom: 'var(--space-md)' }}>{SW_ASSET.stocktake}</p>

        <div className="stn-choice" role="radiogroup" aria-label="Is the item here?">
          {(options?.verification_results || []).map(o => (
            <label key={o.value} className={`stn-choice__opt${values.result === o.value ? ' is-on' : ''}${o.value === 'missing' ? ' is-danger' : ''}`}>
              <input type="radio" name="result" value={o.value} checked={values.result === o.value} onChange={() => set('result', o.value)} />
              <span className="stn-choice__title">{o.value === 'found' ? 'Found — it is here' : 'Not found'}</span>
              <span className="stn-choice__sub">{o.value === 'found' ? 'Record that the item was seen today.' : SW_ASSET.missing}</span>
            </label>
          ))}
        </div>

        <FormSection>
          {found && (
            <>
              <Field label="Condition seen" error={errors.condition_observed}>
                {id => <Select id={id} value={values.condition_observed} onChange={v => set('condition_observed', v)} options={options?.conditions} />}
              </Field>
              {asset.tracking === 'bulk' && (
                <Field label="Counted quantity" error={errors.counted_quantity} hint={`Registered: ${asset.quantity}`}>
                  {id => <input id={id} className="crm-input" type="number" min={0} inputMode="numeric" {...bind('counted_quantity')} />}
                </Field>
              )}
              <Field label="Location seen" optional error={errors.location_observed} full>
                {id => <input id={id} className="crm-input" maxLength={190} {...bind('location_observed')} />}
              </Field>
            </>
          )}
          <Field label="Notes" optional error={errors.notes} full>
            {id => <input id={id} className="crm-input" maxLength={500} placeholder={found ? 'e.g. Toner low' : 'e.g. Not on shelf; asked front desk'} {...bind('notes')} />}
          </Field>
        </FormSection>
        <FormError error={error} />
      </form>
    </Modal>
  );
}

/** Quick status change — Missing / Under Maintenance / Retired never delete anything. */
export function StatusForm({ asset, status, options, onClose, onSaved }) {
  const { values, bind } = useFormState(() => ({ note: '' }));
  const { run, busy, error } = useMutation();
  const label = labelFor(options?.statuses, status);

  const submit = async e => {
    e.preventDefault();
    try {
      await run(`${API.stationeryAssets}/${asset.id}/status`, { method: 'POST', body: { status, note: values.note } });
      onSaved?.();
    } catch { /* shown below */ }
  };

  return (
    <Modal
      open
      size="sm"
      title={`Mark as ${label}`}
      onClose={onClose}
      busy={busy}
      footer={(
        <>
          <button type="button" className="crm-btn crm-btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button type="submit" form="stn-status-form" className={`crm-btn ${status === 'missing' || status === 'retired' ? 'crm-btn-danger' : 'crm-btn-primary'}`} disabled={busy}>
            {busy ? 'Saving…' : `Mark ${label}`}
          </button>
        </>
      )}
    >
      <form id="stn-status-form" onSubmit={submit} noValidate>
        <p className="crm-confirm-text" style={{ marginBottom: 'var(--space-md)' }}>
          <span className="stn-code">{asset.asset_code}</span> {asset.name} will be marked <strong>{label}</strong>.{' '}
          {STATUS_HELP_ASSET[status]} The asset, its QR label and its history are kept.
        </p>
        <Field label="Note" optional>
          {id => <input id={id} className="crm-input" maxLength={255} placeholder="Why? (shown in the history)" {...bind('note')} />}
        </Field>
        <FormError error={error} />
      </form>
    </Modal>
  );
}

/** Permanent delete — only for a record registered by mistake; the server refuses it once stock-take history exists. */
export function DeleteAssetForm({ asset, onClose, onDeleted }) {
  const { values, bind } = useFormState(() => ({ confirm_code: '' }));
  const { run, busy, error } = useMutation();
  const errors = fieldErrors(error);
  const matches = values.confirm_code.trim().toUpperCase() === asset.asset_code;

  const submit = async e => {
    e.preventDefault();
    try {
      await run(`${API.stationeryAssets}/${asset.id}`, { method: 'DELETE', body: values });
      onDeleted?.();
    } catch { /* shown below */ }
  };

  return (
    <Modal
      open
      size="sm"
      title="Delete asset record?"
      onClose={onClose}
      busy={busy}
      footer={(
        <>
          <button type="button" className="crm-btn crm-btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
          <button type="submit" form="stn-delete-form" className="crm-btn crm-btn-danger" disabled={busy || !matches}>
            {busy ? 'Deleting…' : 'Delete Permanently'}
          </button>
        </>
      )}
    >
      <form id="stn-delete-form" onSubmit={submit} noValidate>
        <p className="crm-confirm-text" style={{ marginBottom: 'var(--space-md)' }}>
          Only delete a record that was registered by mistake. A real item that is lost or out of service should be marked
          <strong> Missing</strong> or <strong>Retired</strong> instead, so its history is kept. Assets with stock-take history
          cannot be deleted. The ID {asset.asset_code} will not be reused.
        </p>
        <Field label={`Type ${asset.asset_code} to confirm`} error={errors.confirm_code}>
          {id => <input id={id} className="crm-input" autoComplete="off" spellCheck={false} {...bind('confirm_code')} />}
        </Field>
        <FormError error={error} />
      </form>
    </Modal>
  );
}
