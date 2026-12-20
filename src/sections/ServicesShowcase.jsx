import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { Reveal } from '../components/Reveal';
import { SERVICES } from '../data/services';
import '../styles/servicesshowcase.css';

/**
 * "Our services" — a scroll-snap carousel on a raised panel that overlaps
 * the bottom of the hero. Native horizontal scrolling (swipe, trackpad,
 * keyboard) with arrow buttons and position dots on top; no carousel engine.
 */
export default function ServicesShowcase() {
  const trackRef = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  // Track which "page" of cards is in view to drive the dots.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    const measure = () => {
      const p = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
      setPages(p);
      setPage(Math.min(p - 1, Math.round(el.scrollLeft / el.clientWidth)));
    };
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const scrollToPage = (p) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: p * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <section className="svx" aria-labelledby="svx-title">
      <div className="container">
        <Reveal className="svx-panel">
          <div className="svx-panel__circuit" aria-hidden="true" />
          <div className="svx-head">
            <div>
              <span className="section-label">What we do</span>
              <h2 id="svx-title" className="svx-title">Our <span>services</span></h2>
            </div>
            <div className="svx-head__actions">
              <Link to="/services" className="btn-text">All {SERVICES.length} services <FiArrowRight size={15} /></Link>
              <div className="svx-arrows">
                <button type="button" className="hero-arrow" onClick={() => scrollToPage(page - 1)} disabled={page === 0} aria-label="Previous services">
                  <FiChevronLeft size={18} aria-hidden="true" />
                </button>
                <button type="button" className="hero-arrow" onClick={() => scrollToPage(page + 1)} disabled={page >= pages - 1} aria-label="Next services">
                  <FiChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <ul className="svx-track" ref={trackRef} role="list" tabIndex={0} aria-label="Services — scroll sideways for more">
            {SERVICES.map(s => (
              <li key={s.slug} className="svx-card">
                <Link to={`/services#${s.slug}`} className="svx-card__link">
                  <span className="svx-card__art" aria-hidden="true">
                    <span className="svx-card__icon"><s.icon size={30} /></span>
                  </span>
                  <span className="svx-card__body">
                    <span className="svx-card__title">{s.title}</span>
                    <span className="svx-card__text">{s.short}</span>
                    <span className="svx-card__more">Learn more <FiArrowRight size={14} /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {pages > 1 && (
            <div className="svx-dots" role="group" aria-label="Service pages">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`svx-dot${i === page ? ' is-active' : ''}`}
                  onClick={() => scrollToPage(i)}
                  aria-label={`Show services page ${i + 1} of ${pages}`}
                  aria-current={i === page ? 'true' : undefined}
                />
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
