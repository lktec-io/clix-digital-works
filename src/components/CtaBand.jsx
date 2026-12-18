import { Link } from 'react-router-dom';
import { FiArrowRight, FiMessageCircle } from 'react-icons/fi';
import COMPANY from '../config/company';
import { Reveal } from './Reveal';
import '../styles/ctaband.css';

/**
 * CtaBand — the closing call to action used before the contact section.
 * Two routes only: start a project (the form) or talk now (WhatsApp).
 */
export default function CtaBand({
  title = 'Have a process that still runs on paper or spreadsheets?',
  text = 'Tell us how your business works today. We will map it, propose a system that fits, and give you a clear plan, timeline and price — free, with no commitment.',
}) {
  return (
    <section className="cta-band" aria-labelledby="cta-band-title">
      <div className="container">
        <Reveal className="cta-band__panel">
          <div className="cta-band__lines" aria-hidden="true" />
          <div className="cta-band__copy">
            <span className="section-label">Start a project</span>
            <h2 id="cta-band-title" className="cta-band__title">{title}</h2>
            <p className="cta-band__text">{text}</p>
          </div>
          <div className="cta-band__actions">
            <Link to="/contact" className="btn btn-light btn-lg">
              Start a Project <FiArrowRight size={18} />
            </Link>
            <a
              href={COMPANY.social.whatsapp}
              className="btn btn-outline btn-lg cta-band__wa"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiMessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
