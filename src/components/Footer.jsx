import { Link } from 'react-router-dom';
import {
  FiTwitter, FiLinkedin, FiFacebook, FiInstagram, FiYoutube,
  FiMapPin, FiPhone, FiMail, FiMessageCircle, FiClock, FiHeadphones, FiArrowUpRight,
} from 'react-icons/fi';
import COMPANY from '../config/company';
import Logo from './Logo';
import { NAV } from '../data/navigation';
import { SERVICES } from '../data/services';
import { SOLUTIONS } from '../data/solutions';
import '../styles/footer.css';

/* Every link resolves to an existing route or an anchor on one. */
const COMPANY_LINKS = [
  ...NAV.map(n => ({ label: n.label, path: n.path })),
  { label: 'Our Team', path: '/team' },
];

const SERVICE_LINKS = SERVICES.slice(0, 8).map(s => ({ label: s.title, path: `/services#${s.slug}` }));
const SECTOR_LINKS = SOLUTIONS.map(s => ({ label: s.title, path: `/solutions#${s.id}` }));

const SOCIAL_ITEMS = [
  { Icon: FiFacebook,  label: 'Facebook',  href: COMPANY.social.facebook },
  { Icon: FiTwitter,   label: 'Twitter/X', href: COMPANY.social.twitter },
  { Icon: FiLinkedin,  label: 'LinkedIn',  href: COMPANY.social.linkedin },
  { Icon: FiInstagram, label: 'Instagram', href: COMPANY.social.instagram },
  { Icon: FiYoutube,   label: 'YouTube',   href: COMPANY.social.youtube },
];

const BOTTOM_LINKS = [
  { label: 'Contact Us', path: '/contact' },
  { label: 'Sitemap', path: '/sitemap' },
  { label: 'FAQs', path: '/services#faq' },
  { label: 'Privacy Policy', path: '/privacy' },
  { label: 'Terms of Service', path: '/terms' },
];

const tel = n => `tel:${n.replace(/\s/g, '')}`;

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      {/* Wave divider */}
      <svg className="footer-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path className="footer-wave__back" d="M0 60 C 240 10, 520 10, 760 42 S 1200 86, 1440 30 L1440 90 L0 90 Z" />
        <path className="footer-wave__line" d="M0 62 C 240 14, 520 14, 760 46 S 1200 88, 1440 34" />
        <path className="footer-wave__front" d="M0 74 C 300 40, 600 44, 860 64 S 1260 92, 1440 56 L1440 90 L0 90 Z" />
      </svg>

      <div className="footer-body">
        <div className="footer-grid-bg" aria-hidden="true" />
        <div className="container">
          {/* Brand row */}
          <div className="footer-brandrow">
            <Link to="/" className="footer-logo" aria-label={`${COMPANY.name} — Home`}>
              <Logo variant="footer" />
              <span>
                <span className="footer-logo-name">{COMPANY.name}</span>
                <span className="footer-logo-tag">{COMPANY.tagline}</span>
              </span>
            </Link>
            <p className="footer-desc">{COMPANY.description}</p>
            <Link to="/contact" className="btn-arrow btn-arrow--sm">
              <span className="btn-arrow__label">Start a Project</span>
              <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={16} /></span>
            </Link>
          </div>

          <div className="footer-grid">
            <div className="footer-col">
              <h2 className="footer-col-title">Contact us</h2>
              <address className="footer-address">
                <a href={COMPANY.address.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="footer-contact-item">
                  <FiMapPin size={14} aria-hidden="true" /> <span>{COMPANY.address.full}<br />{COMPANY.address.continent}</span>
                </a>
                <a href={tel(COMPANY.phone)} className="footer-contact-item">
                  <FiPhone size={14} aria-hidden="true" /> <span>{COMPANY.phone}</span>
                </a>
                <a href={`mailto:${COMPANY.email}`} className="footer-contact-item">
                  <FiMail size={14} aria-hidden="true" /> <span>{COMPANY.email}</span>
                </a>
                <a href={COMPANY.social.whatsapp} target="_blank" rel="noopener noreferrer" className="footer-contact-item">
                  <FiMessageCircle size={14} aria-hidden="true" /> <span>WhatsApp chat</span>
                </a>
              </address>
              <p className="footer-hours">
                <FiClock size={13} aria-hidden="true" />
                <span>{COMPANY.hours.weekdays}<br />{COMPANY.hours.sunday}<br />{COMPANY.hours.saturday}</span>
              </p>
            </div>

            <nav className="footer-col" aria-label="Company">
              <h2 className="footer-col-title">Company</h2>
              <ul className="footer-links-list">
                {COMPANY_LINKS.map(l => <li key={l.path}><Link to={l.path} className="footer-link">{l.label}</Link></li>)}
              </ul>
            </nav>

            <nav className="footer-col" aria-label="Services">
              <h2 className="footer-col-title">Services</h2>
              <ul className="footer-links-list">
                {SERVICE_LINKS.map(l => <li key={l.path}><Link to={l.path} className="footer-link">{l.label}</Link></li>)}
              </ul>
            </nav>

            <nav className="footer-col" aria-label="Industries">
              <h2 className="footer-col-title">Industries</h2>
              <ul className="footer-links-list">
                {SECTOR_LINKS.map(l => <li key={l.path}><Link to={l.path} className="footer-link">{l.label}</Link></li>)}
              </ul>
            </nav>
          </div>

          {/* Reach the team + social */}
          <div className="footer-reach">
            <div className="footer-reach__text">
              <span className="footer-reach__icon" aria-hidden="true"><FiHeadphones size={20} /></span>
              <div>
                <h2 className="footer-col-title">Reach our team</h2>
                <p>Emergency technical support is available {COMPANY.hours.support.replace(/\s*\(.*\)/, '')} — we are a call or a message away.</p>
              </div>
            </div>
            <div className="footer-reach__phones">
              <a href={tel(COMPANY.phone)}><FiPhone size={14} aria-hidden="true" /> {COMPANY.phone}</a>
              <a href={tel(COMPANY.phone2)}><FiPhone size={14} aria-hidden="true" /> {COMPANY.phone2}</a>
            </div>
            <div className="footer-reach__social">
              <span className="footer-col-title">Follow us</span>
              <ul className="footer-social" aria-label="Social media links">
                {SOCIAL_ITEMS.map(({ Icon, label, href }) => (
                  <li key={label}>
                    <a href={href} className="social-link" aria-label={label} target="_blank" rel="noopener noreferrer">
                      <Icon size={17} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <nav aria-label="Legal and site links">
            <ul className="footer-bottom-links">
              {BOTTOM_LINKS.map(l => <li key={l.path}><Link to={l.path} className="footer-bottom-link">{l.label}</Link></li>)}
            </ul>
          </nav>
          <p className="footer-copy">{COMPANY.copyright()} · Made in {COMPANY.address.city}, Tanzania</p>
        </div>
      </div>
    </footer>
  );
}
