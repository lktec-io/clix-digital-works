import { Link } from 'react-router-dom';
import {
  FiCode, FiSmartphone, FiCpu, FiBriefcase,
  FiShield, FiDollarSign, FiCloud, FiTool,
  FiBookOpen, FiGitMerge, FiTrendingUp, FiMonitor, FiArrowRight, FiCheck,
} from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import '../styles/services.css';

/* Service content is unchanged from the previous site; only the order and
   the grouping (by what the customer needs) are new. */
const SERVICES = [
  {
    group: 'build',
    icon: FiCode,
    title: 'Custom Software',
    description: 'Bespoke management systems engineered from scratch — church, school, SACCO, clinic, NGO. We map your exact workflow and build software that fits, not the other way around.',
    highlight: 'Delivered in 4–8 weeks · the finished system is yours to keep',
    tags: ['Built around you', 'Web & mobile', 'You own it'],
  },
  {
    group: 'build',
    icon: FiDollarSign,
    title: 'Accounting Systems',
    description: 'Proper books without the manual work: invoices raised automatically, payroll in more than one currency, tax worked out to TRA rules, and statements ready for your auditor in one click.',
    highlight: 'TRA-compliant · M-Pesa payment integration',
    tags: ['Invoicing', 'Payroll', 'Tax records'],
  },
  {
    group: 'build',
    icon: FiBriefcase,
    title: 'Complete Business Platforms',
    description: 'End-to-end ERP platforms that unify procurement, inventory, HR, payroll, accounting, and CRM into a single system — eliminating silos and manual reconciliation.',
    highlight: 'Fully integrated · Role-based access control',
    tags: ['One connected system', 'Every department', 'Secure access'],
  },
  {
    group: 'build',
    icon: FiMonitor,
    title: 'Website Development',
    description: 'Fast, search-friendly websites built to turn visitors into enquiries — with a polished design, pages your team can update, and WhatsApp chat for customers who prefer it.',
    highlight: 'Opens quickly, even on a slow connection',
    tags: ['Websites', 'Found on Google', 'Mobile-ready'],
  },
  {
    group: 'build',
    icon: FiSmartphone,
    title: 'Mobile App Development',
    description: 'One app that runs on both Android and iPhone — keeps working without network, accepts M-Pesa, and is built for the connections your customers actually have.',
    highlight: 'One app for Android and iPhone · keeps working offline',
    tags: ['Android', 'iPhone', 'Works offline'],
  },
  {
    group: 'automate',
    icon: FiCpu,
    title: 'AI Solutions',
    description: 'Tools that take repetitive work off your staff: reading and filing documents, answering common customer questions, flagging what needs attention, and surfacing the numbers that matter.',
    highlight: 'Automate 80%+ of repetitive data tasks',
    tags: ['Document reading', 'Chat assistants', 'Smart automation'],
  },
  {
    group: 'automate',
    icon: FiTrendingUp,
    title: 'Business Insights & Reports',
    description: 'Predictive models and interactive dashboards that surface the insights hidden in your operational data — sales forecasts, stock optimization, customer behaviour, and more.',
    highlight: 'Real-time dashboards · Predictive models',
    tags: ['Business reports', 'Forecasting', 'Live overview'],
  },
  {
    group: 'automate',
    icon: FiGitMerge,
    title: 'Connected Devices & Automation',
    description: 'Smart IoT solutions that connect sensors, devices, and cloud dashboards — for energy monitoring, access control, asset tracking, and industrial automation.',
    highlight: 'Real-time device monitoring dashboards',
    tags: ['Sensors', 'Remote monitoring', 'Process automation'],
  },
  {
    group: 'run',
    icon: FiShield,
    title: 'Cybersecurity',
    description: 'Protecting your systems and customer information: controlled staff access, secure connections, tested defences, staff awareness training, and a monthly check that everything is still sound.',
    highlight: 'Includes monthly vulnerability scan reports',
    tags: ['Security checks', 'Safe access', 'Monitoring'],
  },
  {
    group: 'run',
    icon: FiCloud,
    title: 'Hosting & Uptime',
    description: 'We keep your website or system online and look after it for you — automatic daily backups, a secure connection for visitors, performance watched around the clock, and a 99.9% uptime commitment.',
    highlight: '99.9% uptime SLA · Daily automated backups',
    tags: ['Always online', 'Daily backups', 'Secure connection'],
  },
  {
    group: 'run',
    icon: FiTool,
    title: 'Maintenance & Support',
    description: '24/7 technical support with defined SLA response times, proactive monitoring, security patching, feature updates, and a dedicated WhatsApp support channel.',
    highlight: '< 2hr critical response · WhatsApp support line',
    tags: ['24/7 Support', 'Updates', 'Monitoring'],
  },
  {
    group: 'run',
    icon: FiBookOpen,
    title: 'Training & Consultation',
    description: 'Hands-on IT workshops for your staff, digital transformation roadmapping, technology stack advisory, and executive-level technology strategy consultation.',
    highlight: 'On-site or remote · Certificate of completion',
    tags: ['Workshops', 'IT Strategy', 'Consulting'],
  },
];

const GROUPS = [
  { id: 'build', label: 'Build', title: 'Systems, websites and apps', text: 'The software your team and customers use every day — designed around how you already work.' },
  { id: 'automate', label: 'Automate', title: 'Smarter with your own data', text: 'Take repetitive work off your staff and see clearly what is happening in the business.' },
  { id: 'run', label: 'Run & protect', title: 'Kept online, safe and supported', text: 'Hosting, security and support after launch, so the system keeps working as you grow.' },
];

const pad = n => String(n).padStart(2, '0');

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  return (
    <RevealItem
      as="article"
      className="svc-card"
      whileHover={{ y: -4, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div className="svc-card__top">
        <span className="icon-tile svc-card__icon"><Icon size={20} aria-hidden="true" /></span>
        <span className="svc-card__index meta-mono" aria-hidden="true">{pad(index + 1)}</span>
      </div>
      <h3 className="svc-card__title">{service.title}</h3>
      <p className="svc-card__desc">{service.description}</p>
      <p className="svc-card__highlight">
        <FiCheck size={14} aria-hidden="true" />
        <span>{service.highlight}</span>
      </p>
      <ul className="svc-card__tags" aria-label={`${service.title} includes`}>
        {service.tags.map(tag => <li key={tag} className="chip">{tag}</li>)}
      </ul>
    </RevealItem>
  );
}

/**
 * Services.
 *   compact  — home page: the six core services and a link to the rest.
 *   default  — /services: all twelve, grouped by what the customer needs.
 */
export default function Services({ compact = false }) {
  const header = (
    <div className="section-head-split">
      <Reveal>
        <span className="section-label">What we do</span>
        <h2 className="section-title">
          Software that fits <span>how your business works</span>
        </h2>
      </Reveal>
      <Reveal className="section-head-split__aside" delay={0.1}>
        <p className="section-subtitle">
          From the first conversation to years of support — we design, build and look after the
          systems organisations across Tanzania run on. No technical knowledge needed on your side.
        </p>
        {compact && (
          <Link to="/services" className="btn-text">
            See all {SERVICES.length} services <FiArrowRight size={15} />
          </Link>
        )}
      </Reveal>
    </div>
  );

  return (
    <section className="section section--light services-section" id="services">
      <div className="bg-grid" aria-hidden="true" />
      <div className="container">
        {header}

        {compact ? (
          <RevealGroup className="svc-grid">
            {SERVICES.slice(0, 6).map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
          </RevealGroup>
        ) : (
          GROUPS.map(group => {
            const items = SERVICES.filter(s => s.group === group.id);
            return (
              <div className="svc-group" key={group.id}>
                <Reveal className="svc-group__head">
                  <span className="svc-group__label meta-mono">{group.label}</span>
                  <h3 className="svc-group__title">{group.title}</h3>
                  <p className="svc-group__text">{group.text}</p>
                </Reveal>
                <RevealGroup className="svc-grid">
                  {items.map(s => (
                    <ServiceCard key={s.title} service={s} index={SERVICES.indexOf(s)} />
                  ))}
                </RevealGroup>
              </div>
            );
          })
        )}

        {compact && (
          <Reveal className="svc-cta">
            <Link to="/services" className="btn btn-outline">All services</Link>
            <Link to="/contact" className="btn btn-primary">
              Discuss your project <FiArrowRight size={16} />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
