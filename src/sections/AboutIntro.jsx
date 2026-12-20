import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiMapPin, FiCalendar, FiMessageCircle } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import { useCounter } from '../hooks/useCounter';
import COMPANY from '../config/company';
import { STORY, STATS, PILLARS } from '../data/company-profile';
import '../styles/aboutintro.css';

function Stat({ value, suffix, label, run }) {
  const n = useCounter(value, 1500, run);
  return (
    <div className="aintro-stat">
      <span className="aintro-stat__value">{n}<em>{suffix}</em></span>
      <span className="aintro-stat__label">{label}</span>
    </div>
  );
}

/**
 * About Clix — a text-led company introduction with no photography:
 * story, key facts and figures, then Vision / Mission / Motto cards.
 */
export default function AboutIntro() {
  const statsRef = useRef(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="section section--light aintro" aria-labelledby="aintro-title">
      <div className="bg-grid" aria-hidden="true" />
      <div className="container">
        <div className="aintro-grid">
          <Reveal className="aintro-copy">
            <span className="section-label">About Clix</span>
            <h2 id="aintro-title" className="section-title">
              A software company <span>built in Mbeya, for Tanzania</span>
            </h2>
            {STORY.map(p => <p key={p.slice(0, 24)} className="aintro-text">{p}</p>)}
            <ul className="aintro-facts" role="list">
              <li><FiCalendar size={15} aria-hidden="true" /> Founded {COMPANY.founded}</li>
              <li><FiMapPin size={15} aria-hidden="true" /> {COMPANY.address.full}</li>
              <li><FiMessageCircle size={15} aria-hidden="true" /> English &amp; Swahili</li>
            </ul>
            <Link to="/about" className="btn-arrow btn-arrow--sm">
              <span className="btn-arrow__label">More about us</span>
              <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={16} /></span>
            </Link>
          </Reveal>

          <Reveal className="aintro-panel" delay={0.1}>
            <div className="aintro-panel__lines" aria-hidden="true" />
            <div className="aintro-stats" ref={statsRef}>
              {STATS.map(s => <Stat key={s.label} {...s} run={run} />)}
            </div>
            <p className="aintro-panel__note">
              From the first conversation to years of support — you work directly with the people who
              design, build and look after your system.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="pillars" stagger={0.1}>
          {PILLARS.map(p => (
            <RevealItem key={p.title} as="article" className="pillar" whileHover={{ y: -4 }}>
              <span className="pillar__icon" aria-hidden="true"><p.Icon size={22} /></span>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__text">{p.text}</p>
              <span className="pillar__corner" aria-hidden="true" />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
