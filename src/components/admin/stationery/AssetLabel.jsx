import QrCode from './QrCode';
import { labelFor } from '../../../utils/crm';
import { brandModel } from '../../../utils/stationery';

/**
 * The Clix brand logo, reused exactly as shipped: public/favicon.svg (the same
 * file the site's Organization schema publishes as its logo; the copies in
 * src/assets/images/logo-*.svg are byte-identical). The file declares a fixed
 * 1280x853 canvas without a viewBox, so it cannot scale as a plain <img>;
 * it is drawn through an SVG <image> instead, and the outer viewBox trims the
 * empty white margin around the artwork. The artwork itself is untouched.
 */
export const LOGO_SRC = '/favicon.svg';
const LOGO_VIEWBOX = '96 150 1088 548';

export function ClixLogo({ className }) {
  return (
    <svg className={className} viewBox={LOGO_VIEWBOX} role="img" aria-label="Clix Digital Works" xmlns="http://www.w3.org/2000/svg">
      <image href={LOGO_SRC} x="0" y="0" width="1280" height="853" />
    </svg>
  );
}

/**
 * One physical asset label, 5 cm wide × 10 cm high (sizes are set in
 * stationery.css in mm/pt, never in screen pixels). Shows only what belongs on
 * a sticker: logo, QR, name, asset ID, category and a short brand/model —
 * never cost, supplier or notes.
 */
export default function AssetLabel({ asset, categories }) {
  const bm = brandModel(asset);
  const len = (asset.name || '').length;
  const size = len > 140 ? ' is-xxlong' : len > 70 ? ' is-xlong' : len > 34 ? ' is-long' : '';
  return (
    <article className={`stn-label${len > 70 ? ' stn-label--dense' : ''}`} aria-label={`Label ${asset.asset_code}`}>
      <ClixLogo className="stn-label__logo" />
      <QrCode className="stn-label__qr" value={asset.qr_payload} title={`QR code for ${asset.asset_code}`} />
      <div className={`stn-label__name${size}`}>{asset.name}</div>
      <div className="stn-label__idcap">Asset ID</div>
      <div className="stn-label__id">{asset.asset_code}</div>
      <dl className="stn-label__meta">
        <div><dt>Category</dt><dd>{labelFor(categories, asset.category)}</dd></div>
        {bm && <div><dt>Brand</dt><dd>{bm}</dd></div>}
      </dl>
    </article>
  );
}
