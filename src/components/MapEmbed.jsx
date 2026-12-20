import { useState } from 'react';
import { FiMapPin, FiExternalLink } from 'react-icons/fi';
import COMPANY from '../config/company';

/**
 * Map of the office location. The Google Maps frame is ~1 MB of third-party
 * script, so it loads only when the visitor asks for it; until then a light
 * placeholder shows the city and a direct link to Google Maps.
 */
export default function MapEmbed() {
  const [show, setShow] = useState(false);
  const q = encodeURIComponent(COMPANY.address.full);

  return (
    <div className="map-embed">
      {show ? (
        <iframe
          title={`Map of ${COMPANY.address.full}`}
          src={`https://maps.google.com/maps?q=${q}&z=12&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="map-embed__placeholder">
          <span className="map-embed__grid" aria-hidden="true" />
          <span className="map-embed__pin" aria-hidden="true"><FiMapPin size={22} /></span>
          <strong>{COMPANY.address.full}</strong>
          <span>{COMPANY.address.region} · {COMPANY.address.continent}</span>
          <div className="map-embed__actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setShow(true)}>Show map</button>
            <a href={COMPANY.address.googleMapsUrl} className="btn btn-outline btn-sm" target="_blank" rel="noopener noreferrer">
              Open in Google Maps <FiExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
