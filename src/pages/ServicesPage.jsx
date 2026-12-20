import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiMessageSquare, FiCode, FiShield, FiLifeBuoy } from 'react-icons/fi';
import Services from '../sections/Services';
import Process from '../sections/Process';
import Contact from '../sections/Contact';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import Faq from '../components/Faq';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import SEO from '../components/SEO';
import { useQuoteModal } from '../context/QuoteModalContext';
import { buildBreadcrumbs, buildFAQ } from '../utils/seo';

const BREADCRUMB_SCHEMA = buildBreadcrumbs([
  { name: 'Home',     path: '/' },
  { name: 'Services', path: '/services' },
]);

const FAQS = [
  {
    q: 'How much does it cost to build a website in Tanzania?',
    a: 'Website costs depend on complexity. A professional business site starts from TZS 500,000, while custom web applications range from TZS 1,500,000 upward. We provide a free, detailed quote within 24 hours — contact us to get started.',
  },
  {
    q: 'How long does it take to build a mobile app?',
    a: 'A standard mobile app typically takes 6–12 weeks. We build one app that runs on both Android and iPhone, which keeps the cost and the timeline well below commissioning two separate apps.',
  },
  {
    q: 'Do you integrate M-Pesa and other local payment methods?',
    a: 'Yes. We integrate M-Pesa, Airtel Money, and other Tanzanian mobile payment gateways into websites, mobile apps, and business management systems.',
  },
  {
    q: 'Do you provide technical support after the project is delivered?',
    a: 'Yes. We offer 24/7 emergency support, monthly maintenance retainers, proactive monitoring, and a dedicated WhatsApp support channel with under-2-hour response times for critical issues.',
  },
  {
    q: 'What industries do you build software for?',
    a: 'We build for schools, hospitals, churches, SACCOs, NGOs, government institutions, logistics companies, and businesses of all sizes across Tanzania and East Africa.',
  },
  {
    q: 'Do you offer cloud hosting and server management?',
    a: 'Yes. We host and look after your system for you — daily automatic backups, a secure connection for your visitors, performance monitored around the clock, and a 99.9% uptime commitment.',
  },
];

const FAQ_SCHEMA = buildFAQ(FAQS);

const PAGE_SCHEMA = [BREADCRUMB_SCHEMA, FAQ_SCHEMA];

/* Facts restated from the services content — no new claims. */
const FACTS = [
  { Icon: FiMessageSquare, title: 'Free consultation', text: 'Tell us how you work today; we reply within 24 hours.' },
  { Icon: FiCode, title: 'The system is yours', text: 'Full source code handover at the end of the project.' },
  { Icon: FiShield, title: 'Secure by default', text: 'Staff sign-in, roles and permissions, daily backups.' },
  { Icon: FiLifeBuoy, title: 'Supported after launch', text: '24/7 emergency support and a WhatsApp line.' },
];

export default function ServicesPage() {
  const { openModal } = useQuoteModal();

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <SEO
        title="Web, Mobile, AI &amp; Digital Services"
        description="Explore 12 professional digital services: website development, mobile apps, AI solutions, ERP systems, cybersecurity, cloud hosting, accounting software, and more — built for Tanzania."
        canonical="/services"
        schema={PAGE_SCHEMA}
      />

      <PageHero
        crumbs={[{ label: 'Services' }]}
        eyebrow="What we offer"
        title={<>Complete digital services, <span className="gradient-text">built around your business</span></>}
        subtitle="From your first website to a complete business platform — we design, build, host and support the software your organisation runs on."
        actions={(
          <>
            <Link to="/contact" className="btn-arrow">
              <span className="btn-arrow__label">Start a Project</span>
              <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={18} /></span>
            </Link>
            <button type="button" className="btn btn-outline btn-lg" onClick={openModal}>
              Get a Free Quote
            </button>
          </>
        )}
      />

      {/* Every engagement — restated from the services content. */}
      <section className="section section--light section--white engage" aria-labelledby="engage-title">
        <div className="container">
          <Reveal className="page-intro">
            <span className="section-label">Every engagement</span>
            <h2 id="engage-title" className="section-title">What you can expect <span>from every project</span></h2>
            <p>
              Whichever service you choose, the way we work stays the same: we listen first, build what
              fits, hand the finished system over to you, and stay on to support it.
            </p>
          </Reveal>
          <RevealGroup className="steps engage__grid" style={{ '--steps': 4 }} stagger={0.08}>
            {FACTS.map(({ Icon, title, text }) => (
              <RevealItem key={title} className="step">
                <span className="step__num" aria-hidden="true"><Icon size={18} /></span>
                <h3 className="step__title">{title}</h3>
                <p className="step__text">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Services />
      <Process />
      <Faq items={FAQS} title={<>Questions <span>clients often ask</span></>} />
      <CtaBand />
      <Contact />
    </motion.div>
  );
}
