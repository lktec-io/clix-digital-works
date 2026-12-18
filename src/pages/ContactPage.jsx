import { motion } from 'framer-motion';
import { FiMessageSquare, FiClock, FiCheckCircle } from 'react-icons/fi';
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
        crumb="Contact"
        eyebrow="Get in touch"
        title={<>Let's build something <span className="gradient-text">great together</span></>}
        subtitle="Ready to start your digital transformation? Reach out and we'll provide a free consultation within 24 hours."
        aside={(
          <div className="facts-panel">
            <div className="facts-panel__head"><span>What happens next</span><span>3 steps</span></div>
            <ol className="facts-panel__list">
              {NEXT_STEPS.map(({ Icon, title, text }) => (
                <li key={title} className="facts-panel__item">
                  <span className="icon-tile"><Icon size={17} aria-hidden="true" /></span>
                  <div><strong>{title}</strong><span>{text}</span></div>
                </li>
              ))}
            </ol>
          </div>
        )}
      />

      <Contact />
    </motion.div>
  );
}
