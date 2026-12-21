import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiArrowLeft, FiPrinter, FiAlertCircle, FiFileText, FiTag } from 'react-icons/fi';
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
 * can reach the printout. Every label is exactly 5 cm × 10 cm in both layouts:
 *
 *  - sheet (default): ordinary A4 paper, 8 labels per sheet (4 across × 2
 *    down) at actual size with dashed cut lines. A4 is a paper size every
 *    office printer has, so the browser prints the page 1:1 — no "fit to
 *    page" enlargement and no sheet per label.
 *  - roll: a 50 × 100 mm label printer, one label per label-sized page.
 *
 * The @page rule is injected only while this page is mounted (a global
 * stylesheet would change the paper size of every other admin page's print).
 * The screen preview renders the very same sheets/labels as the printout.
 *
 * Printing waits until the logo image and the fonts have loaded, so no label
 * prints without its logo.
 */
const PER_SHEET = 8;
const LAYOUT_KEY = 'clix_stn_label_layout';
const LAYOUTS = ['sheet', 'roll'];

const PAGE_RULE = {
  sheet: '@page { size: 210mm 297mm; margin: 0; }',
  roll: '@page { size: 50mm 100mm; margin: 0; }',
};
const printCss = layout => `
${PAGE_RULE[layout]}
@media print {
  html, body, #root { margin: 0 !important; padding: 0 !important; background: #fff !important; min-height: 0 !important; height: auto !important; width: auto !important; overflow: visible !important; }
}`;

function parseIds(raw) {
  return [...new Set(String(raw || '').split(',').map(s => parseInt(s, 10)).filter(n => Number.isInteger(n) && n > 0))];
}

function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

/** Layout from ?layout=, else the one this browser used last, else A4 sheet. */
function useLabelLayout(fromUrl) {
  const [layout, setLayout] = useState(() => {
    if (LAYOUTS.includes(fromUrl)) return fromUrl;
    try {
      const saved = window.localStorage.getItem(LAYOUT_KEY);
      if (LAYOUTS.includes(saved)) return saved;
    } catch { /* storage unavailable: use the default */ }
    return 'sheet';
  });
  const choose = next => {
    setLayout(next);
    try { window.localStorage.setItem(LAYOUT_KEY, next); } catch { /* not persisted */ }
  };
  return [layout, choose];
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
  const [layout, setLayout] = useLabelLayout(params.get('layout'));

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
  const sheets = useMemo(() => (labels ? chunk(labels, PER_SHEET) : []), [labels]);
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const summary = !labels
    ? 'Preparing labels…'
    : layout === 'sheet'
      ? `${plural(count, 'label')} · 5 cm × 10 cm each · ${plural(sheets.length, 'A4 sheet')} (${PER_SHEET} per sheet)`
      : `${plural(count, 'label')} · 5 cm × 10 cm each · label printer, one per label`;

  return (
    <div className="admin-app stn-print-page">
      <style>{printCss(layout)}</style>

      <header className="stn-print-bar">
        <Link to="/admin/stationery" className="crm-btn crm-btn-ghost"><FiArrowLeft size={14} aria-hidden="true" /> Back</Link>
        <div className="stn-print-bar__info">
          <h1>QR labels</h1>
          <p>{summary}</p>
        </div>
        <div className="stn-layout-toggle" role="radiogroup" aria-label="Print on">
          <button type="button" role="radio" aria-checked={layout === 'sheet'} className={layout === 'sheet' ? 'is-on' : ''} onClick={() => setLayout('sheet')}>
            <FiFileText size={14} aria-hidden="true" /> A4 paper
          </button>
          <button type="button" role="radio" aria-checked={layout === 'roll'} className={layout === 'roll' ? 'is-on' : ''} onClick={() => setLayout('roll')}>
            <FiTag size={14} aria-hidden="true" /> Label printer
          </button>
        </div>
        <button type="button" className="crm-btn crm-btn-primary" onClick={() => window.print()} disabled={!ready}>
          <FiPrinter size={15} aria-hidden="true" /> {ready ? `Print ${plural(count, 'label')}` : 'Preparing…'}
        </button>
      </header>

      <div className="stn-print-help">
        {layout === 'sheet' ? (
          <>
            <strong>Ready to print:</strong> paper size A4, no margins and actual size are set by this page — just press Print.
            Labels print at exactly 5 × 10 cm, {PER_SHEET} per sheet; cut along the dashed lines.
            {' '}Bonyeza Print tu — kila lebo ni 5 × 10 cm, lebo {PER_SHEET} kwa karatasi moja ya A4.
          </>
        ) : (
          <>
            <strong>Ready to print:</strong> for a 50 × 100 mm label printer. The page sets the label size, no margins and
            actual size — just press Print; each label is one label on the roll.
            {' '}Kwa printa ya lebo za 50 × 100 mm — bonyeza Print tu.
          </>
        )}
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

      {labels && layout === 'sheet' && (
        <main className="stn-print-sheets" aria-label="Labels to print">
          {sheets.map((page, i) => (
            <section className="stn-sheet" key={page[0].id} aria-label={`Sheet ${i + 1} of ${sheets.length}`}>
              <div className="stn-sheet__grid">
                {page.map(a => <AssetLabel key={a.id} asset={a} categories={options?.categories} />)}
              </div>
              <p className="stn-sheet__foot">
                Clix Digital Works · asset labels · sheet {i + 1} of {sheets.length} · {page[0].asset_code}
                {page.length > 1 ? ` – ${page[page.length - 1].asset_code}` : ''} · cut along the dashed lines
              </p>
            </section>
          ))}
        </main>
      )}
      {labels && layout === 'roll' && (
        <main className="stn-print-sheet" aria-label="Labels to print">
          {labels.map(a => <AssetLabel key={a.id} asset={a} categories={options?.categories} />)}
        </main>
      )}
    </div>
  );
}
