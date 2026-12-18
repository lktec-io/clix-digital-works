import { motion } from 'framer-motion';
import {
  FiMonitor, FiZap, FiLayers, FiGlobe, FiLink, FiSave,
  FiActivity, FiUsers, FiBarChart2, FiDollarSign, FiFileText,
  FiShoppingCart, FiCalendar, FiSmartphone, FiCpu, FiRadio,
  FiServer, FiDatabase, FiCheck,
} from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import { EASE } from '../utils/motion';
import '../styles/techstack.css';

/**
 * What we build, described by the work it does rather than the tools used to
 * do it. Every entry corresponds to something already offered in the services
 * list or shipped in the portfolio — nothing new is promised.
 */
const CAPABILITY_GROUPS = [
  {
    label: 'Running the business',
    icon: FiLayers,
    items: [
      { name: 'Business management systems', detail: 'Daily operations in one place', Icon: FiMonitor },
      { name: 'Sales & stock', detail: 'Products, purchases, stock levels', Icon: FiActivity },
      { name: 'Customer management', detail: 'Contacts, follow-ups, service history', Icon: FiUsers },
      { name: 'Business reports', detail: 'Clear numbers owners can act on', Icon: FiBarChart2 },
    ],
  },
  {
    label: 'Money & records',
    icon: FiDollarSign,
    items: [
      { name: 'Accounting & finance', detail: 'Income, expenses and balances', Icon: FiDollarSign },
      { name: 'Invoicing & payments', detail: 'Bills issued, payments recorded', Icon: FiFileText },
      { name: 'Payroll', detail: 'Staff pay and records', Icon: FiUsers },
      { name: 'Business information', detail: 'Organised, secure and backed up', Icon: FiSave },
    ],
  },
  {
    label: 'Reaching customers',
    icon: FiGlobe,
    items: [
      { name: 'Websites & online platforms', detail: 'Present your services and get found', Icon: FiGlobe },
      { name: 'Online stores', detail: 'Sell, take payment, track orders', Icon: FiShoppingCart },
      { name: 'Booking & appointments', detail: 'Schedules, reminders, prepayment', Icon: FiCalendar },
      { name: 'Mobile applications', detail: 'For customers, staff or field teams', Icon: FiSmartphone },
    ],
  },
  {
    label: 'Working smarter',
    icon: FiZap,
    items: [
      { name: 'Process automation', detail: 'Less repetitive manual work', Icon: FiZap },
      { name: 'Connected business systems', detail: 'Your tools sharing the same information', Icon: FiLink },
      { name: 'Intelligent data solutions', detail: 'Patterns and forecasts from your records', Icon: FiCpu },
      { name: 'Connected devices', detail: 'Monitor equipment and activity remotely', Icon: FiRadio },
    ],
  },
];

/* How a Clix system is put together — the people using it, controlled
   access, the daily work, the records. No invented numbers. */
const STACK_LAYERS = [
  { tier: 'Your team & customers', nodes: [{ label: 'Computer', Icon: FiGlobe }, { label: 'Phone', Icon: FiSmartphone }] },
  { tier: 'Secure access', nodes: [{ label: 'Sign-in · roles · permissions', Icon: FiServer, wide: true }] },
  { tier: 'Daily operations', nodes: [{ label: 'Sales & customers', Icon: FiLayers }, { label: 'Automation', Icon: FiCpu }] },
  { tier: 'Business records', nodes: [{ label: 'Stored safely · backed up daily', Icon: FiDatabase, wide: true }] },
];

const TRUST = ['Secure staff access', 'Works on phone and computer', 'Daily backups', 'Fast on slow connections', 'Room to grow', 'Supported after launch'];

function ArchitectureDiagram() {
  return (
    <div className="arch-panel" aria-hidden="true">
      <div className="arch-panel__bar">
        <span className="media-frame__dots"><i /><i /><i /></span>
        <span className="arch-panel__title">how a clix system fits together</span>
      </div>

      <div className="arch-panel__body">
        {STACK_LAYERS.map((layer, li) => (
          <motion.div
            className="arch-tier"
            key={layer.tier}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: li * 0.16, ease: EASE }}
          >
            <span className="arch-tier__label">{layer.tier}</span>
            <div className="arch-tier__nodes">
              {layer.nodes.map(({ label, Icon, wide }) => (
                <div key={label} className={`arch-node${wide ? ' arch-node--wide' : ''}`}>
                  <Icon size={14} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
            {li < STACK_LAYERS.length - 1 && (
              <motion.span
                className="arch-connector"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: li * 0.16 + 0.35, ease: EASE }}
              >
                <span className="arch-connector__pulse" style={{ animationDelay: `${li * 0.7}s` }} />
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>

      <div className="arch-panel__foot">
        {['build', 'test', 'deploy'].map(s => <span key={s} className="arch-chip">{s}</span>)}
        <span className="arch-chip arch-chip--ok">maintain</span>
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="section techstack-section" id="tech">
      <div className="container">
        <div className="tech-layout">
          <div className="tech-intro">
            <Reveal>
              <span className="section-label">What we build</span>
              <h2 className="section-title">
                Software for the <span>work you do every day</span>
              </h2>
              <p className="section-subtitle">
                Whatever your organisation runs on today — paperwork, spreadsheets or a system
                that has outgrown you — these are the kinds of solutions we build to replace it.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ArchitectureDiagram />
            </Reveal>
          </div>

          <RevealGroup className="tech-groups" stagger={0.1}>
            {CAPABILITY_GROUPS.map(cat => (
              <RevealItem key={cat.label} className="tech-group">
                <div className="tech-group__head">
                  <span className="icon-tile"><cat.icon size={18} aria-hidden="true" /></span>
                  <h3 className="tech-group__label">{cat.label}</h3>
                </div>
                <ul className="tech-items">
                  {cat.items.map(item => (
                    <li key={item.name} className="tech-item">
                      <span className="tech-item__icon" aria-hidden="true"><item.Icon size={14} /></span>
                      <span className="tech-item__name">{item.name}</span>
                      <span className="tech-item__detail">{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <Reveal className="tech-trust">
          <span className="tech-trust__label meta-mono">Included in every system</span>
          <ul className="tech-trust__list">
            {TRUST.map(item => (
              <li key={item}><FiCheck size={14} aria-hidden="true" /> {item}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
