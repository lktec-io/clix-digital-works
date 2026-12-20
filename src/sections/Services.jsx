import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiUsers } from 'react-icons/fi';
import { SERVICES, SERVICE_GROUPS as GROUPS } from '../data/services';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import '../styles/services.css';

const pad = n => String(n).padStart(2, '0');

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  return (
    <RevealItem
      as="article"
      id={service.slug}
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
      <p className="svc-card__for"><FiUsers size={14} aria-hidden="true" /> <span><strong>Ideal for:</strong> {service.forWho}</span></p>
      <Link to="/contact" className="svc-card__cta">
        Discuss this service <FiArrowRight size={14} aria-hidden="true" />
      </Link>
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
