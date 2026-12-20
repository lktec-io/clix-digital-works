import { memo, useMemo } from 'react';
import qrcode from 'qrcode-generator';

/**
 * Vector QR code for an asset's stored `qr_payload`.
 *
 * The matrix is a pure function of the payload, and the payload is written
 * once by the server when the asset is registered, so the same asset always
 * renders exactly the same code — on screen, on every print and after any
 * edit. Drawn as a single SVG path (no canvas, no image), so it stays sharp
 * at any print size. Error correction "M" (~15%) tolerates scuffed labels
 * while keeping the modules large; a 4-module quiet zone is built in, which
 * scanners need to find the code.
 */
const QUIET_ZONE = 4;

function buildPath(text) {
  const qr = qrcode(0, 'M'); // 0 = smallest version that fits
  qr.addData(text, 'Byte');
  qr.make();
  const count = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < count; r += 1) {
    for (let c = 0; c < count; c += 1) {
      if (qr.isDark(r, c)) d += `M${c + QUIET_ZONE} ${r + QUIET_ZONE}h1v1h-1z`;
    }
  }
  return { d, size: count + QUIET_ZONE * 2 };
}

function QrCode({ value, title, className }) {
  const { d, size } = useMemo(() => buildPath(value || ''), [value]);
  if (!value) return null;
  return (
    <svg
      className={className}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={title || 'QR code'}
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width={size} height={size} fill="#fff" />
      <path d={d} fill="#000" />
    </svg>
  );
}

export default memo(QrCode);
