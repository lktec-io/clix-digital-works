import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiArrowLeft, FiPrinter, FiAlertCircle } from 'react-icons/fi';
import { API, apiFetch } from '../../../config/api';
import { useApi, useSessionGuard } from '../../../hooks/useCrm';
import { useAdminTheme } from '../../../hooks/useAdminTheme';
import AssetLabel, { LOGO_SRC } from '../../../components/admin/stationery/AssetLabel';
import '../../../styles/admin.css';
import '../../../styles/stationery.css';

/**
 * Dedicated print page for QR labels: /admin/stationery/labels?ids=1,2,3
 *
 * Rendered WITHOUT the admin layout, so no sidebar, top bar, table or button
 * can reach the printout. Every label is exactly 5 cm × 10 cm, one label per
 * physical page: the @page rule below is injected only while this page is
 * mounted (a global stylesheet would change the paper size of every other
 * admin page's print too).
 *
 * Printing waits until the logo image and the fonts have loaded, so no label
 * prints without its logo.
 */
const PRINT_CSS = `
@page { size: 50mm 100mm; margin: 0; }
@media print {
  html, body, #root { margin: 0 !important; padding: 0 !important; background: #fff !important; min-height: 0 !important; height: auto !important; }
}`;

function parseIds(raw) {
  return [...new Set(String(raw || '').split(',').map(s => parseInt(s, 10)).filter(n => Number.isInteger(n) && n > 0))];
}

function useLogoReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.src = LOGO_SRC;
    Promise.all([
      img.decode().catch(() => undefined),
      document.fonts?.ready ?? Promise.resolve(),
    ]).then(() => { if (alive) setReady(true); });
    return () => { alive = false; };
  }, []);
  return ready;
}

export default function AdminStationeryLabels() {
  useAdminTheme();
  const guard = useSessionGuard();
  const [params] = useSearchParams();
  const idsKey = params.get('ids') || '';
  const ids = useMemo(() => parseIds(idsKey), [idsKey]);
  const options = useApi(API.stationeryOptions).data;
  const [state, setState] = useState({ labels: null, error: null });
  const logoReady = useLogoReady();
  const printed = useRef(false);

  useEffect(() => {
    if (!ids.length) return undefined;
    let alive = true;
    apiFetch(API.stationeryLabels, { method: 'POST', body: JSON.stringify({ ids }) })
      .then(res => { if (alive) setState({ labels: res.data, error: null }); })
      .catch(err => { if (alive && !guard(err)) setState({ labels: null, error: err }); });
    return () => { alive = false; };
  }, [ids, guard]);

  const labels = state.labels;
  const ready = Boolean(labels?.length && options && logoReady);

  // ?print=1 opens the print dialog once everything is ready.
  useEffect(() => {
    if (ready && params.get('print') === '1' && !printed.current) {
      printed.current = true;
      const t = setTimeout(() => window.print(), 300);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [ready, params]);

  const count = labels?.length || 0;
  const missing = labels ? ids.length - labels.length : 0;

  return (
    <div className="admin-app stn-print-page">
      <style>{PRINT_CSS}</style>

      <header className="stn-print-bar">
        <Link to="/admin/stationery" className="crm-btn crm-btn-ghost"><FiArrowLeft size={14} aria-hidden="true" /> Back</Link>
        <div className="stn-print-bar__info">
          <h1>QR labels</h1>
          <p>
            {labels ? `${count} label${count === 1 ? '' : 's'} · 5 cm × 10 cm each · one label per page` : 'Preparing labels…'}
          </p>
        </div>
        <button type="button" className="crm-btn crm-btn-primary" onClick={() => window.print()} disabled={!ready}>
          <FiPrinter size={15} aria-hidden="true" /> {ready ? `Print ${count} label${count === 1 ? '' : 's'}` : 'Preparing…'}
        </button>
      </header>

      <div className="stn-print-help">
        <strong>Printer settings:</strong> paper size 50 × 100 mm (or your label roll), margins <em>None</em>,
        scale <em>100%</em> / <em>Actual size</em> — not “Fit to page”. Turn off headers and footers.
        {' '}Mipangilio ya printa: ukubwa wa karatasi 50 × 100 mm, bila margins, scale 100%.
      </div>

      {!ids.length && (
        <div className="crm-state crm-state-error" role="alert"><FiAlertCircle size={18} /><p>No assets selected for printing.</p></div>
      )}
      {state.error && (
        <div className="crm-state crm-state-error" role="alert">
          <FiAlertCircle size={18} /><p>{state.error.status === 422 ? state.error.details?.[0]?.message || state.error.message : 'Could not load the labels. Please try again.'}</p>
        </div>
      )}
      {missing > 0 && (
        <div className="crm-state" role="status"><p>{missing} selected asset{missing === 1 ? ' was' : 's were'} not found (deleted) and will not print.</p></div>
      )}

      {labels && (
        <main className="stn-print-sheet" aria-label="Labels to print">
          {labels.map(a => <AssetLabel key={a.id} asset={a} categories={options?.categories} />)}
        </main>
      )}
    </div>
  );
}
