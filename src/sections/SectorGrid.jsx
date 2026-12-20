import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import { SOLUTIONS } from '../data/solutions';
import '../styles/sectorgrid.css';

/** Home: the eight sectors as tiles, each opening its tab on /solutions. */
export default function SectorGrid() {
  return (
    <section className="section section--ink sectors" aria-labelledby="sectors-title">
      <div className="sectors__bg" aria-hidden="true" />
      <div className="container">
        <div className="section-head-split">
          <Reveal>
            <span className="section-label">Solutions by sector</span>
            <h2 id="sectors-title" className="section-title">
              Systems shaped for <span className="gradient-text">the way your sector works</span>
            </h2>
          </Reveal>
          <Reveal className="section-head-split__aside" delay={0.1}>
            <p className="section-subtitle">
              Every sector has its own paperwork, rules and customers. We start from the problems
              you already have and build the system that removes them.
            </p>
            <Link to="/solutions" className="btn-text">Explore all solutions <FiArrowRight size={15} /></Link>
          </Reveal>
        </div>

        <RevealGroup as="ul" className="sector-tiles" stagger={0.05}>
          {SOLUTIONS.map((s, i) => (
            <RevealItem as="li" key={s.id}>
              <Link to={`/solutions#${s.id}`} className="sector-tile">
                <span className="sector-tile__num meta-mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="sector-tile__icon" aria-hidden="true"><s.Icon size={22} /></span>
                <span className="sector-tile__title">{s.title}</span>
                <span className="sector-tile__tag">{s.tagline}</span>
                <span className="sector-tile__go" aria-hidden="true"><FiArrowUpRight size={16} /></span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
