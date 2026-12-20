import { useCallback, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiPlus, FiPackage, FiCheckCircle, FiTool, FiAlertTriangle, FiArchive, FiAlertOctagon, FiPrinter,
  FiEdit2, FiCheckSquare, FiSearch, FiX, FiClipboard, FiTrash2,
} from 'react-icons/fi';
import AdminLayout from '../AdminLayout';
import { API, apiFetch } from '../../../config/api';
import { useApi, useDialog, useQueryFilters, useSessionGuard } from '../../../hooks/useCrm';
import { formatDate, formatDateTime, labelFor, qs } from '../../../utils/crm';
import {
  STATUS_TONE, CONDITION_TONE, SW_ASSET, monthStart, brandModel, labelsUrl, codeFromInput,
} from '../../../utils/stationery';
import {
  Badge, DataView, FilterTabs, MetricBar, MoreMenu, Pagination, SearchBox, Select, Toolbar,
} from '../../../components/admin/crm/ui';
import QrCode from '../../../components/admin/stationery/QrCode';
import { AssetForm, EditAsset, VerifyForm, StatusForm, DeleteAssetForm } from '../../../components/admin/stationery/forms';
import '../../../styles/stationery.css';

const LIMIT = 25;

const VIEW_TABS = [
  { value: '', label: 'All assets' },
  { value: 'pending', label: 'To check' },
  { value: 'verified', label: 'Checked' },
];

function FindAsset() {
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const submit = e => {
    e.preventDefault();
    const code = codeFromInput(value);
    if (!code) { setError('Enter an asset ID such as CLIX-ST-000001, or scan its QR label.'); return; }
    navigate(`/admin/stationery/scan/${code}`);
  };
  return (
    <form className="stn-find" onSubmit={submit} role="search" aria-label="Find asset by ID">
      <label htmlFor="stn-find-input" className="stn-find__label">Find by asset ID or QR scan</label>
      <div className="stn-find__row">
        <FiSearch size={15} aria-hidden="true" className="stn-find__icon" />
        <input
          id="stn-find-input"
          className="crm-input"
          placeholder="CLIX-ST-000001"
          autoComplete="off"
          spellCheck={false}
          value={value}
          onChange={e => { setValue(e.target.value); setError(''); }}
        />
        <button type="submit" className="crm-btn crm-btn-ghost">Open</button>
      </div>
      {error && <span className="crm-field-error" role="alert">{error}</span>}
    </form>
  );
}

export default function AdminStationery() {
  const navigate = useNavigate();
  const guard = useSessionGuard();
  const [f, update] = useQueryFilters({ search: '', category: '', condition: '', status: '', view: '', since: '' });
  const since = f.since || monthStart();
  const { dialog, open, close } = useDialog();
  const [selected, setSelected] = useState(() => new Set());
  const [notice, setNotice] = useState(null);
  const [selectAllBusy, setSelectAllBusy] = useState(false);
  const [selectError, setSelectError] = useState('');

  const options = useApi(API.stationeryOptions).data;
  const summary = useApi(`${API.stationerySummary}${qs({ since })}`);

  const filterParams = {
    search: f.search, category: f.category, condition: f.condition, status: f.status,
    stocktake: f.view, since: f.view ? since : '',
  };
  const listUrl = `${API.stationeryAssets}${qs({
    ...filterParams, sort: f.view === 'pending' ? 'verified' : '', page: f.page, limit: LIMIT,
  })}`;
  const { data, loading, error, reload } = useApi(listUrl);
  const rows = useMemo(() => data?.data || [], [data]);

  const refresh = useCallback(() => { reload(); summary.reload(); }, [reload, summary]);
  const done = () => { close(); refresh(); };

  const t = summary.data?.totals;
  const filtered = Boolean(f.search || f.category || f.condition || f.status);

  /* ── Selection (kept across pages, for one print job) ── */
  const toggle = id => setSelected(s => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const pageIds = rows.map(r => r.id);
  const pageAllOn = pageIds.length > 0 && pageIds.every(id => selected.has(id));
  const togglePage = () => setSelected(s => {
    const n = new Set(s);
    if (pageAllOn) pageIds.forEach(id => n.delete(id)); else pageIds.forEach(id => n.add(id));
    return n;
  });
  const selectAllMatching = async () => {
    setSelectAllBusy(true);
    setSelectError('');
    try {
      const res = await apiFetch(`${API.stationeryAssetIds}${qs(filterParams)}`);
      setSelected(new Set(res.ids));
      if (res.truncated) setSelectError(`Only the first ${res.max} assets were selected — one print job holds up to ${res.max} labels.`);
    } catch (err) {
      if (!guard(err)) setSelectError('Could not select all matching assets. Please try again.');
    } finally {
      setSelectAllBusy(false);
    }
  };
  const maxLabels = options?.max_labels || 300;
  const printSelected = () => navigate(labelsUrl([...selected].slice(0, maxLabels)));

  const onRegistered = res => {
    close();
    refresh();
    const created = res?.data || [];
    if (created.length === 1) { navigate(`/admin/stationery/${created[0].id}`); return; }
    setNotice(created);
  };

  const addButton = (
    <button type="button" className="crm-btn crm-btn-primary" onClick={() => open('new')}>
      <FiPlus size={14} aria-hidden="true" /> Register Asset
    </button>
  );

  const rowMenu = a => [
    { label: 'Stock-take check', icon: FiCheckSquare, onClick: () => open('verify', a) },
    a.status !== 'maintenance' && a.status !== 'retired' && { label: 'Mark under maintenance', icon: FiTool, onClick: () => open('status', { asset: a, status: 'maintenance' }) },
    a.status !== 'active' && { label: 'Mark active', icon: FiCheckCircle, onClick: () => open('status', { asset: a, status: 'active' }) },
    a.status !== 'missing' && { label: 'Mark missing', icon: FiAlertTriangle, onClick: () => open('status', { asset: a, status: 'missing' }), danger: true },
    a.status !== 'retired' && { label: 'Retire', icon: FiArchive, onClick: () => open('status', { asset: a, status: 'retired' }), danger: true },
    !a.last_verified_at && { label: 'Delete (registered by mistake)', icon: FiTrash2, onClick: () => open('delete', a), danger: true },
  ];

  const inScope = Number(t?.in_scope || 0);
  const verified = Number(t?.verified || 0);
  const pct = inScope ? Math.round((verified / inScope) * 100) : 0;

  return (
    <AdminLayout title="Stationery Assets">
      <div className="crm-page-head">
        <div>
          <h2>Stationery Assets</h2>
          <p>Register equipment, print QR labels and check what is physically in the stationery office.</p>
          <p className="crm-sw">Vifaa vya stationery — usajili, lebo za QR na uhakiki wa vifaa.</p>
        </div>
        <div className="crm-page-actions">{addButton}</div>
      </div>

      {t && (
        <div className="stn-metrics"><MetricBar items={[
          { label: 'Registered', icon: FiPackage, value: Number(t.total), sub: Number(t.batches) ? `${t.batches} counted batch${Number(t.batches) === 1 ? '' : 'es'} · ${t.batch_units} items` : 'Individual assets', to: '/admin/stationery' },
          { label: 'Active', icon: FiCheckCircle, value: Number(t.active), sub: 'In use or ready', to: '/admin/stationery?status=active' },
          { label: 'Under maintenance', icon: FiTool, value: Number(t.maintenance), sub: 'Away for repair', subTone: Number(t.maintenance) ? 'amber' : undefined, to: '/admin/stationery?status=maintenance' },
          { label: 'Missing', icon: FiAlertTriangle, value: Number(t.missing), sub: 'Not found', subTone: Number(t.missing) ? 'red' : undefined, to: '/admin/stationery?status=missing' },
          { label: 'Damaged', icon: FiAlertOctagon, value: Number(t.damaged), sub: 'Condition, not retired', subTone: Number(t.damaged) ? 'red' : undefined, to: '/admin/stationery?condition=damaged' },
          { label: 'Retired', icon: FiArchive, value: Number(t.retired), sub: 'Out of service', to: '/admin/stationery?status=retired' },
        ]} /></div>
      )}

      <section className="crm-panel stn-stocktake" aria-labelledby="stn-st-title">
        <div className="stn-stocktake__main">
          <div className="stn-stocktake__head">
            <h3 id="stn-st-title"><FiClipboard size={15} aria-hidden="true" /> Stock-taking</h3>
            <label className="crm-inline-field">
              Round started
              <input type="date" className="crm-input" value={since} max={undefined}
                onChange={e => update({ since: e.target.value === monthStart() ? '' : e.target.value })} />
            </label>
          </div>
          <p className="stn-stocktake__text">
            <strong>{verified}</strong> of <strong>{inScope}</strong> assets checked since {formatDate(since)}
            {t?.last_check && <span className="crm-muted"> · last check {formatDateTime(t.last_check)}</span>}
          </p>
          <div className="stn-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Stock-take progress">
            <span style={{ width: `${pct}%` }} />
          </div>
          <p className="crm-sw">{SW_ASSET.stocktake} Retired items are not counted.</p>
          <div className="stn-stocktake__actions">
            <button type="button" className="crm-btn crm-btn-ghost crm-btn-sm" onClick={() => update({ view: 'pending' })}>
              Show {inScope - verified} still to check
            </button>
          </div>
        </div>
        <FindAsset />
      </section>

      {notice?.length > 1 && (
        <div className="stn-notice" role="status">
          <FiCheckCircle size={16} aria-hidden="true" />
          <span>Registered {notice.length} assets: {notice[0].asset_code} – {notice[notice.length - 1].asset_code}.</span>
          <Link className="crm-btn crm-btn-primary crm-btn-sm" to={labelsUrl(notice.map(x => x.id))}>
            <FiPrinter size={13} aria-hidden="true" /> Print their labels
          </Link>
          <button type="button" className="crm-icon-btn" onClick={() => setNotice(null)} aria-label="Dismiss"><FiX size={16} /></button>
        </div>
      )}

      <div className="admin-table-card">
        <FilterTabs tabs={VIEW_TABS} value={f.view} onChange={view => update({ view })} label="Stock-take view" />
        <Toolbar
          activeCount={[f.category, f.condition, f.status].filter(Boolean).length}
          search={<SearchBox value={f.search} onSearch={search => update({ search })} placeholder="Search ID, name, brand, serial, location…" label="Search assets" />}
        >
          <Select aria-label="Category" value={f.category} onChange={category => update({ category })} options={options?.categories} placeholder="Any category" />
          <Select aria-label="Condition" value={f.condition} onChange={condition => update({ condition })} options={options?.conditions} placeholder="Any condition" />
          <Select aria-label="Status" value={f.status} onChange={status => update({ status })} options={options?.statuses} placeholder="Any status" />
        </Toolbar>

        {selected.size > 0 && (
          <div className="stn-selbar" role="region" aria-label="Selected assets">
            <span className="stn-selbar__count"><strong>{selected.size}</strong> selected</span>
            {data && data.total > selected.size && (
              <button type="button" className="crm-btn crm-btn-ghost crm-btn-sm" onClick={selectAllMatching} disabled={selectAllBusy}>
                {selectAllBusy ? 'Selecting…' : `Select all ${Math.min(data.total, maxLabels)} matching`}
              </button>
            )}
            <button type="button" className="crm-btn crm-btn-ghost crm-btn-sm" onClick={() => { setSelected(new Set()); setSelectError(''); }}>Clear</button>
            <button type="button" className="crm-btn crm-btn-primary crm-btn-sm stn-selbar__print" onClick={printSelected}>
              <FiPrinter size={13} aria-hidden="true" /> Print {Math.min(selected.size, maxLabels)} label{selected.size === 1 ? '' : 's'}
            </button>
            {selectError && <span className="stn-selbar__error">{selectError}</span>}
          </div>
        )}

        <DataView
          loading={loading} error={error} data={data} isEmpty={!rows.length} what="assets" onRetry={reload}
          empty={f.view === 'pending' && !filtered ? `Every asset has been checked since ${formatDate(since)}.`
            : filtered || f.view ? 'No assets match your search or filters.' : 'No stationery assets registered yet.'}
          emptySw={filtered || f.view ? undefined : 'Anza kwa kusajili kifaa cha kwanza.'}
          emptyAction={filtered || f.view ? undefined : addButton}
          cols={8}
        >
          <div className="admin-table-wrap crm-table-desktop stn-table-wrap">
            <table className="admin-table crm-table stn-table">
              <thead>
                <tr>
                  <th className="stn-col-check">
                    <input type="checkbox" className="stn-check" checked={pageAllOn} onChange={togglePage} aria-label="Select all assets on this page" />
                  </th>
                  <th>QR / Asset ID</th>
                  <th>Asset</th>
                  <th>Category</th>
                  <th className="stn-col-opt">Brand / Model</th>
                  <th className="stn-col-opt2">Serial No.</th>
                  <th>Condition</th>
                  <th>Status</th>
                  <th className="stn-col-opt">Location</th>
                  <th className="stn-col-opt2">{f.view ? 'Last checked' : 'Registered'}</th>
                  <th><span className="crm-sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {rows.map(a => (
                  <tr key={a.id} className={selected.has(a.id) ? 'is-selected' : undefined}>
                    <td className="stn-col-check">
                      <input type="checkbox" className="stn-check" checked={selected.has(a.id)} onChange={() => toggle(a.id)} aria-label={`Select ${a.asset_code}`} />
                    </td>
                    <td>
                      <Link to={`/admin/stationery/${a.id}`} className="stn-idcell">
                        <QrCode className="stn-thumb" value={a.qr_payload} title={`QR preview for ${a.asset_code}`} />
                        <span className="stn-code">{a.asset_code}</span>
                      </Link>
                    </td>
                    <td className="crm-wrap">
                      <Link to={`/admin/stationery/${a.id}`} className="crm-cell-main stn-namelink stn-clamp2" title={a.name}>{a.name}</Link>
                      {a.tracking === 'bulk' && <div className="crm-cell-sub">Batch of {a.quantity}</div>}
                    </td>
                    <td className="crm-wrap">{labelFor(options?.categories, a.category)}</td>
                    <td className="crm-wrap stn-col-opt">{brandModel(a) ? <span className="stn-clamp2" title={brandModel(a)}>{brandModel(a)}</span> : <span className="crm-muted">—</span>}</td>
                    <td className="crm-wrap stn-col-opt2">{a.serial_number || <span className="crm-muted">—</span>}</td>
                    <td><Badge value={a.asset_condition} options={options?.conditions} tone={CONDITION_TONE[a.asset_condition]} /></td>
                    <td><Badge value={a.status} options={options?.statuses} tone={STATUS_TONE[a.status]} /></td>
                    <td className="crm-wrap stn-col-opt">{a.location || <span className="crm-muted">—</span>}</td>
                    <td className="crm-nowrap stn-col-opt2">
                      {f.view
                        ? (a.last_verified_at ? formatDate(a.last_verified_at.slice(0, 10)) : <span className="crm-muted">Never</span>)
                        : formatDate(String(a.created_at).slice(0, 10))}
                    </td>
                    <td>
                      <div className="crm-row-actions">
                        {f.view === 'pending' && (
                          <button type="button" className="crm-btn crm-btn-primary crm-btn-sm" onClick={() => open('verify', a)}>Check</button>
                        )}
                        <button type="button" className="crm-btn crm-btn-ghost crm-btn-sm stn-iconbtn" onClick={() => open('edit', a)} title="Edit" aria-label={`Edit ${a.asset_code}`}>
                          <FiEdit2 size={14} aria-hidden="true" />
                        </button>
                        <Link to={labelsUrl([a.id])} className="crm-btn crm-btn-ghost crm-btn-sm stn-iconbtn" title="Print QR label" aria-label={`Print QR label for ${a.asset_code}`}>
                          <FiPrinter size={14} aria-hidden="true" />
                        </Link>
                        <MoreMenu items={rowMenu(a)} label={`More actions for ${a.asset_code}`} buttonLabel="" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="crm-card-list stn-cards">
            {rows.map(a => (
              <li key={a.id} className={`crm-card stn-card${selected.has(a.id) ? ' is-selected' : ''}`}>
                <div className="crm-card-top">
                  <label className="stn-card__check">
                    <input type="checkbox" className="stn-check" checked={selected.has(a.id)} onChange={() => toggle(a.id)} />
                    <span className="crm-sr-only">Select {a.asset_code}</span>
                  </label>
                  <Link to={`/admin/stationery/${a.id}`} className="stn-card__main">
                    <span className="stn-code">{a.asset_code}</span>
                    <span className="crm-card-title">{a.name}</span>
                  </Link>
                </div>
                <div className="crm-card-meta">
                  <span>{labelFor(options?.categories, a.category)}{a.tracking === 'bulk' ? ` · ${a.quantity} items` : ''}</span>
                  {brandModel(a) && <span>{brandModel(a)}</span>}
                  {a.serial_number && <span>S/N {a.serial_number}</span>}
                  {a.location && <span>{a.location}</span>}
                </div>
                <div className="crm-card-meta">
                  <Badge value={a.asset_condition} options={options?.conditions} tone={CONDITION_TONE[a.asset_condition]} />
                  <Badge value={a.status} options={options?.statuses} tone={STATUS_TONE[a.status]} />
                  <span className="crm-muted">
                    {a.last_verified_at ? `Checked ${formatDate(a.last_verified_at.slice(0, 10))}` : `Registered ${formatDate(String(a.created_at).slice(0, 10))}`}
                  </span>
                </div>
                <div className="crm-card-actions">
                  <button type="button" className="crm-btn crm-btn-primary crm-btn-sm" onClick={() => open('verify', a)}>
                    <FiCheckSquare size={13} aria-hidden="true" /> Check
                  </button>
                  <button type="button" className="crm-btn crm-btn-ghost crm-btn-sm" onClick={() => open('edit', a)}>Edit</button>
                  <Link to={labelsUrl([a.id])} className="crm-btn crm-btn-ghost crm-btn-sm"><FiPrinter size={13} aria-hidden="true" /> Label</Link>
                  <MoreMenu items={rowMenu(a)} label={`More actions for ${a.asset_code}`} />
                </div>
              </li>
            ))}
          </ul>
          <Pagination page={data?.page || 1} limit={LIMIT} total={data?.total || 0} onPage={page => update({ page })} />
        </DataView>
      </div>

      {dialog?.type === 'new' && <AssetForm options={options} onClose={close} onSaved={onRegistered} />}
      {dialog?.type === 'edit' && <EditAsset assetId={dialog.item.id} options={options} onClose={close} onSaved={done} />}
      {dialog?.type === 'verify' && <VerifyForm asset={dialog.item} options={options} onClose={close} onSaved={done} />}
      {dialog?.type === 'status' && (
        <StatusForm asset={dialog.item.asset} status={dialog.item.status} options={options} onClose={close} onSaved={done} />
      )}
      {dialog?.type === 'delete' && (
        <DeleteAssetForm asset={dialog.item} onClose={close}
          onDeleted={() => { close(); setSelected(s => { const n = new Set(s); n.delete(dialog.item.id); return n; }); refresh(); }} />
      )}
    </AdminLayout>
  );
}
