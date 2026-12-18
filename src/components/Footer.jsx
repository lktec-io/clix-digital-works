import { Link } from 'react-router-dom';
import {
  FiTwitter, FiLinkedin, FiFacebook, FiInstagram, FiYoutube,
  FiMapPin, FiPhone, FiMail, FiArrowRight, FiHeart, FiMessageCircle, FiClock,
} from 'react-icons/fi';
import COMPANY from '../config/company';
import Logo from './Logo';
import '../styles/footer.css';

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

const SERVICE_LINKS = [
  'Website Development',
  'Mobile App Development',
  'Custom Software',
  'AI & Smart Automation',
  'Cybersecurity',
  'Hosting & Uptime',
  'Complete Business Platforms',
  'Accounting Systems',
  'Connected Devices & Automation',
];

const SOLUTION_LINKS = ['Schools', 'Churches', 'Hospitals', 'SACCOs', 'Businesses', 'NGOs', 'Government', 'Logistics'];

const SOCIAL_ITEMS = [
  { Icon: FiFacebook,  label: 'Facebook',  href: COMPANY.social.facebook },
  { Icon: FiTwitter,   label: 'Twitter/X', href: COMPANY.social.twitter },
  { Icon: FiLinkedin,  label: 'LinkedIn',  href: COMPANY.social.linkedin },
  { Icon: FiInstagram, label: 'Instagram', href: COMPANY.social.instagram },
  { Icon: FiYoutube,   label: 'YouTube',   href: COMPANY.social.youtube },
];

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-grid-bg" aria-hidden="true" />

      {/* Lead-in */}
      <div className="container">
        <div className="footer-lead">
          <div>
            <span className="section-label">Let's talk</span>
            <p className="footer-lead__title">Have a project in mind? Let's build it properly.</p>
          </div>
          <div className="footer-lead__actions">
            <Link to="/contact" className="btn btn-primary btn-lg">
              Start a Project <FiArrowRight size={18} />
            </Link>
            <a
              href={COMPANY.social.whatsapp}
              className="btn btn-outline btn-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiMessageCircle size={18} /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="footer-logo" aria-label={`${COMPANY.name} — Home`}>
                <Logo variant="footer" />
                <div>
                  <div className="footer-logo-name">{COMPANY.name}</div>
                  <div className="footer-logo-tag">{COMPANY.tagline}</div>
                </div>
              </Link>

              <p className="footer-desc">{COMPANY.description}</p>

              <div className="footer-contact-list">
                <a href={COMPANY.address.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="footer-contact-item">
                  <FiMapPin size={14} aria-hidden="true" />
                  <span>{COMPANY.address.full}</span>
                </a>
                <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="footer-contact-item">
                  <FiPhone size={14} aria-hidden="true" />
                  <span>{COMPANY.phone}</span>
                </a>
                <a href={`mailto:${COMPANY.email}`} className="footer-contact-item">
                  <FiMail size={14} aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
              </div>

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

            <nav className="footer-col" aria-label="Quick links">
              <h2 className="footer-col-title">Company</h2>
              <ul className="footer-links-list">
                {QUICK_LINKS.map(link => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="footer-col" aria-label="Services">
              <h2 className="footer-col-title">Services</h2>
              <ul className="footer-links-list">
                {SERVICE_LINKS.map(service => (
                  <li key={service}>
                    <Link to="/services" className="footer-link">{service}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer-col">
              <h2 className="footer-col-title">Industries</h2>
              <ul className="footer-links-list footer-links-list--two">
                {SOLUTION_LINKS.map(sol => (
                  <li key={sol}>
                    <Link to="/solutions" className="footer-link">{sol}</Link>
                  </li>
                ))}
              </ul>

              <h2 className="footer-col-title footer-col-title--spaced">Business hours</h2>
              <p className="footer-hours">
                <FiClock size={13} aria-hidden="true" />
                <span>
                  {COMPANY.hours.weekdays}<br />
                  {COMPANY.hours.saturday}<br />
                  {COMPANY.hours.sunday}<br />
                  <span className="footer-hours__support">Support: {COMPANY.hours.support}</span>
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Oversized wordmark — decorative */}
      <div className="footer-wordmark" aria-hidden="true">
        <div className="container"><span>Clix Digital Works</span></div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copy">{COMPANY.copyright()}</p>
            <div className="footer-bottom-links">
              <Link to="/privacy" className="footer-bottom-link">Privacy Policy</Link>
              <Link to="/terms" className="footer-bottom-link">Terms of Service</Link>
              <Link to="/sitemap" className="footer-bottom-link">Sitemap</Link>
            </div>
            <p className="footer-made">
              Made with <FiHeart size={13} aria-label="love" className="footer-made__heart" /> in {COMPANY.address.city}, Tanzania
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
