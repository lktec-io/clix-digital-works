import { motion } from 'framer-motion';
import { FiMessageSquare, FiClock, FiCheckCircle, FiMapPin, FiPhone, FiMail, FiMessageCircle, FiLifeBuoy, FiHome } from 'react-icons/fi';
import COMPANY from '../config/company';
import MapEmbed from '../components/MapEmbed';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import Contact from '../sections/Contact';
import PageHero from '../components/PageHero';
import SEO from '../components/SEO';
import { buildBreadcrumbs } from '../utils/seo';

const PAGE_SCHEMA = [
  buildBreadcrumbs([
    { name: 'Home',    path: '/' },
    { name: 'Contact', path: '/contact' },
  ]),
  {
    '@context': 'https://schema.org',
    '@type':    'ContactPage',
    name:       'Contact Clix Digital Works',
    description: 'Get in touch with Clix Digital Works for a free consultation on your software or digital transformation project.',
    url:        'https://clixworks.co.tz/contact',
    mainEntity: {
      '@type':    'LocalBusiness',
      '@id':      'https://clixworks.co.tz/#localbusiness',
      name:       'Clix Digital Works',
      telephone:  '+255674022265',
      email:      'info@clixworks.co.tz',
      address: {
        '@type':           'PostalAddress',
        addressLocality:   'Mbeya',
        addressRegion:     'Mbeya Region',
        addressCountry:    'TZ',
      },
    },
  },
];

const NEXT_STEPS = [
  { Icon: FiMessageSquare, title: 'You tell us', text: 'What you do today and what needs to change.' },
  { Icon: FiClock, title: 'We reply within 24 hours', text: 'With questions, or a time for a free consultation.' },
  { Icon: FiCheckCircle, title: 'You get a clear plan', text: 'Scope, timeline and price — before any work starts.' },
];

const tel = n => `tel:${n.replace(/\s/g, '')}`;

/* Contact facts, all from config/company.js. */
const OFFICE = [
  { Icon: FiMapPin, label: 'Location', value: `${COMPANY.address.full} · ${COMPANY.address.continent}`, href: COMPANY.address.googleMapsUrl, external: true },
  { Icon: FiPhone, label: 'Phone', value: `${COMPANY.phone} / ${COMPANY.phone2}`, href: tel(COMPANY.phone) },
  { Icon: FiMessageCircle, label: 'WhatsApp', value: 'Chat with us — quick response', href: COMPANY.social.whatsapp, external: true },
  { Icon: FiMail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
  { Icon: FiLifeBuoy, label: 'Support', value: COMPANY.emailSupport, href: `mailto:${COMPANY.emailSupport}` },
  { Icon: FiClock, label: 'Business hours', value: `${COMPANY.hours.weekdays} · ${COMPANY.hours.sunday} · ${COMPANY.hours.saturday}` },
];

export default function ContactPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <SEO
        title="Contact Us — Free Consultation"
        description="Ready to start your digital transformation? Contact Clix Digital Works for a free consultation and we'll respond within 24 hours to discuss your software, website, or app project."
        canonical="/contact"
        schema={PAGE_SCHEMA}
      />

      <PageHero
        crumbs={[{ label: 'Contact Us' }]}
        eyebrow="Get in touch"
        title={<>Let's build something <span className="gradient-text">great together</span></>}
        subtitle="Ready to start your digital transformation? Reach out and we'll provide a free consultation within 24 hours."
      />

      {/* Head office + map */}
      <section className="section section--light section--white office" aria-labelledby="office-title">
        <div className="container office__grid">
          <Reveal>
            <h2 id="office-title" className="ruled-title"><FiHome size={18} aria-hidden="true" /> Head office</h2>
            <p className="office__org"><strong>{COMPANY.name}</strong><br />Software engineering &amp; digital solutions</p>
            <div className="info-list">
              {OFFICE.map(({ Icon, label, value, href, external }) => (
                <div key={label} className="info-row">
                  <span className="info-row__icon" aria-hidden="true"><Icon size={17} /></span>
                  <span>
                    <span className="info-row__label">{label}</span>
                    {href
                      ? <a className="info-row__value" href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{value}</a>
                      : <span className="info-row__value">{value}</span>}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="ruled-title"><FiMapPin size={18} aria-hidden="true" /> Location</h2>
            <MapEmbed />
          </Reveal>
        </div>
      </section>

      {/* What happens next */}
      <section className="section section--light next-steps" aria-labelledby="next-title">
        <div className="container">
          <Reveal className="page-intro next-steps__intro">
            <span className="section-label">What happens next</span>
            <h2 id="next-title" className="section-title">Three steps to <span>a clear plan</span></h2>
          </Reveal>
          <RevealGroup as="ol" className="steps" stagger={0.1}>
            {NEXT_STEPS.map(({ Icon, title, text }, i) => (
              <RevealItem as="li" key={title} className="step">
                <span className="step__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="step__title"><Icon size={16} aria-hidden="true" className="step__icon" /> {title}</h3>
                <p className="step__text">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Contact />
    </motion.div>
  );
}
