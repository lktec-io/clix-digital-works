import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  FiArrowLeft, FiCheckSquare, FiPrinter, FiEdit2, FiTool, FiCheckCircle, FiAlertTriangle, FiArchive, FiTrash2,
  FiMaximize, FiX,
} from 'react-icons/fi';
import AdminLayout from '../AdminLayout';
import { API } from '../../../config/api';
import { useApi, useDialog } from '../../../hooks/useCrm';
import { formatDate, formatDateTime, formatTZS, labelFor } from '../../../utils/crm';
import { STATUS_TONE, CONDITION_TONE, STATUS_HELP_ASSET, SW_ASSET, labelsUrl } from '../../../utils/stationery';
import { Badge, DataView, EmptyState, InfoList, MoreMenu, PanelHeader } from '../../../components/admin/crm/ui';
import AssetLabel from '../../../components/admin/stationery/AssetLabel';
import { AssetForm, VerifyForm, StatusForm, DeleteAssetForm } from '../../../components/admin/stationery/forms';
import '../../../styles/stationery.css';

export default function AdminStationeryAsset() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const scanned = params.get('scanned') === '1';
  const { dialog, open, close } = useDialog();
  const options = useApi(API.stationeryOptions).data;
  const { data, loading, error, reload } = useApi(`${API.stationeryAssets}/${id}`);
  const asset = data?.data;
  const done = () => { close(); reload(); };
  const dismissScan = () => setParams(p => { const n = new URLSearchParams(p); n.delete('scanned'); return n; }, { replace: true });

  const menu = asset ? [
    asset.status !== 'maintenance' && asset.status !== 'retired' && { label: 'Mark under maintenance', icon: FiTool, onClick: () => open('status', 'maintenance') },
    asset.status !== 'active' && { label: 'Mark active', icon: FiCheckCircle, onClick: () => open('status', 'active') },
    asset.status !== 'missing' && { label: 'Mark missing', icon: FiAlertTriangle, onClick: () => open('status', 'missing'), danger: true },
    asset.status !== 'retired' && { label: 'Retire', icon: FiArchive, onClick: () => open('status', 'retired'), danger: true },
    !data.verifications.length && { label: 'Delete (registered by mistake)', icon: FiTrash2, onClick: () => open('delete'), danger: true },
  ] : [];

  const lastCheck = data?.verifications?.[0];

  return (
    <AdminLayout title={asset ? asset.asset_code : 'Stationery Asset'}>
      <Link to="/admin/stationery" className="crm-back"><FiArrowLeft size={14} aria-hidden="true" /> Stationery Assets</Link>

      <DataView loading={loading} error={error} data={data} isEmpty={false} what="this asset" onRetry={reload} cols={3}>
        {asset && (
          <div className="crm-stack">
            {scanned && (
              <div className="stn-notice stn-notice--scan" role="status">
                <FiMaximize size={16} aria-hidden="true" />
                <span>
                  Opened from QR label <strong className="stn-code">{asset.asset_code}</strong>.
                  {lastCheck ? ` Last checked ${formatDateTime(lastCheck.verified_at)}.` : ' Never checked yet.'}
                </span>
                <button type="button" className="crm-btn crm-btn-primary crm-btn-sm" onClick={() => open('verify')}>
                  <FiCheckSquare size={13} aria-hidden="true" /> Record stock-take check
                </button>
                <button type="button" className="crm-icon-btn" onClick={dismissScan} aria-label="Dismiss"><FiX size={16} /></button>
              </div>
            )}

            <div className="crm-panel">
              <div className="crm-detail-head">
                <div className="crm-detail-identity">
                  <span className="stn-code stn-code--lg">{asset.asset_code}</span>
                  <h2>{asset.name}</h2>
                  <div className="crm-detail-badges">
                    <Badge value={asset.status} options={options?.statuses} tone={STATUS_TONE[asset.status]} />
                    <Badge value={asset.asset_condition} options={options?.conditions} tone={CONDITION_TONE[asset.asset_condition]} />
                    <Badge label={labelFor(options?.categories, asset.category)} tone="muted" />
                    {asset.tracking === 'bulk' && <Badge label={`Batch of ${asset.quantity}`} tone="cyan" />}
                  </div>
                  <p className="stn-help">{STATUS_HELP_ASSET[asset.status]}</p>
                </div>
                <div className="crm-panel-actions stn-detail-actions">
                  <button type="button" className="crm-btn crm-btn-primary" onClick={() => open('verify')}>
                    <FiCheckSquare size={14} aria-hidden="true" /> Stock-take check
                  </button>
                  <Link to={labelsUrl([asset.id])} className="crm-btn crm-btn-ghost"><FiPrinter size={14} aria-hidden="true" /> Print Label</Link>
                  <button type="button" className="crm-btn crm-btn-ghost" onClick={() => open('edit')}><FiEdit2 size={14} aria-hidden="true" /> Edit</button>
                  <MoreMenu items={menu} label="More asset actions" />
                </div>
              </div>
            </div>

            <div className="crm-detail-grid">
              <div className="crm-stack">
                <div className="crm-panel">
                  <PanelHeader title="Asset details" />
                  <div className="crm-panel-body crm-panel-body-flush">
                    <InfoList items={[
                      { label: 'Asset ID', value: <span className="stn-code">{asset.asset_code}</span> },
                      { label: 'Category', value: labelFor(options?.categories, asset.category) },
                      { label: 'Brand', value: asset.brand },
                      { label: 'Model', value: asset.model },
                      { label: 'Serial number', value: asset.serial_number },
                      { label: 'Tracking', value: asset.tracking === 'bulk' ? `Counted batch — ${asset.quantity} items` : 'Individual item' },
                      { label: 'Condition', value: labelFor(options?.conditions, asset.asset_condition) },
                      { label: 'Status', value: labelFor(options?.statuses, asset.status) },
                      { label: 'Location', value: asset.location },
                      { label: 'Registered', value: `${formatDateTime(asset.created_at)}${asset.created_by ? ` by ${asset.created_by}` : ''}` },
                    ]} />
                  </div>
                </div>

                <div className="crm-panel">
                  <PanelHeader title="Purchase" />
                  {asset.purchase_date || asset.purchase_cost || asset.supplier ? (
                    <div className="crm-panel-body crm-panel-body-flush">
                      <InfoList items={[
                        { label: 'Purchase date', value: asset.purchase_date ? formatDate(asset.purchase_date) : null },
                        { label: asset.tracking === 'bulk' ? 'Purchase cost (batch)' : 'Purchase cost', value: asset.purchase_cost ? formatTZS(asset.purchase_cost) : null },
                        { label: 'Supplier', value: asset.supplier },
                      ]} />
                    </div>
                  ) : <EmptyState>No purchase details recorded.</EmptyState>}
                  {asset.notes && <div className="crm-note"><div className="crm-note-meta">Notes</div><div className="crm-note-body">{asset.notes}</div></div>}
                </div>

                <div className="crm-panel">
                  <PanelHeader title={`Stock-take checks (${data.verifications.length})`}>
                    <button type="button" className="crm-btn crm-btn-ghost crm-btn-sm" onClick={() => open('verify')}>
                      <FiCheckSquare size={13} aria-hidden="true" /> Record check
                    </button>
                  </PanelHeader>
                  {data.verifications.length ? (
                    <ul className="crm-rows">
                      {data.verifications.map(v => (
                        <li key={v.id} className="crm-row">
                          <div className="crm-row-main">
                            <div className="crm-row-title">
                              {v.result === 'found' ? 'Verified on site' : 'Not found'}
                              {v.counted_quantity !== null && ` — counted ${v.counted_quantity}`}
                            </div>
                            <div className="crm-row-sub">
                              {formatDateTime(v.verified_at)} · by {v.verified_by || 'admin'}
                              {v.condition_observed && ` · ${labelFor(options?.conditions, v.condition_observed)}`}
                              {v.location_observed && ` · ${v.location_observed}`}
                            </div>
                            {v.notes && <div className="crm-row-sub stn-check-note">{v.notes}</div>}
                          </div>
                          <div className="crm-row-side">
                            <Badge label={v.result === 'found' ? 'Found' : 'Missing'} tone={v.result === 'found' ? 'green' : 'red'} />
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : <EmptyState sw={SW_ASSET.stocktake}>Not checked in a stock-take yet.</EmptyState>}
                </div>
              </div>

              <div className="crm-stack">
                <div className="crm-panel">
                  <PanelHeader title="QR label">
                    <Link to={labelsUrl([asset.id])} className="crm-btn crm-btn-ghost crm-btn-sm"><FiPrinter size={13} aria-hidden="true" /> Print</Link>
                  </PanelHeader>
                  <div className="crm-panel-body stn-label-preview">
                    <div className="stn-label-preview__frame">
                      <AssetLabel asset={asset} categories={options?.categories} />
                    </div>
                    <p className="stn-help">
                      Printed size 5 × 10 cm. The QR opens this page for signed-in admins and never contains cost or notes.
                    </p>
                  </div>
                </div>

                <div className="crm-panel">
                  <PanelHeader title="Last stock-take" />
                  <div className="crm-panel-body">
                    {asset.last_verified_at ? (
                      <>
                        <div className="crm-row-title">{formatDateTime(asset.last_verified_at)}</div>
                        <div className="crm-row-sub">
                          {asset.last_verification === 'missing' ? 'Not found' : 'Verified on site'} · by {asset.last_verified_by || 'admin'}
                        </div>
                      </>
                    ) : <p className="crm-muted">Never checked.</p>}
                  </div>
                </div>

                <div className="crm-panel">
                  <PanelHeader title="History" />
                  {data.events.length ? (
                    <ul className="crm-timeline">
                      {data.events.map(e => (
                        <li key={e.id}>
                          {e.description}
                          <time dateTime={e.created_at}>{formatDateTime(e.created_at)}{e.actor ? ` · ${e.actor}` : ''}</time>
                        </li>
                      ))}
                    </ul>
                  ) : <EmptyState>No history yet.</EmptyState>}
                </div>
              </div>
            </div>
          </div>
        )}
      </DataView>

      {asset && dialog?.type === 'edit' && <AssetForm asset={asset} options={options} onClose={close} onSaved={done} />}
      {asset && dialog?.type === 'verify' && (
        <VerifyForm asset={asset} options={options} onClose={close} onSaved={() => { done(); if (scanned) dismissScan(); }} />
      )}
      {asset && dialog?.type === 'status' && <StatusForm asset={asset} status={dialog.item} options={options} onClose={close} onSaved={done} />}
      {asset && dialog?.type === 'delete' && (
        <DeleteAssetForm asset={asset} onClose={close} onDeleted={() => { close(); navigate('/admin/stationery', { replace: true }); }} />
      )}
    </AdminLayout>
  );
}
