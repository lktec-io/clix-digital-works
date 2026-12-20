import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import ProjectVisual from '../components/ProjectVisual';
import { Reveal } from '../components/Reveal';
import { SPOTLIGHT, PROJECTS } from '../data/projects';
import { EASE } from '../utils/motion';
import '../styles/workdeck.css';

/* The real case study first, then the rest of the portfolio. */
const DECK = [
  {
    id: SPOTLIGHT.id,
    title: SPOTLIGHT.title,
    category: 'Case study',
    client: SPOTLIGHT.client,
    image: SPOTLIGHT.image,
    imageSrcSet: SPOTLIGHT.imageSrcSet,
    imageAlt: SPOTLIGHT.imageAlt,
    imageWidth: SPOTLIGHT.imageWidth,
    imageHeight: SPOTLIGHT.imageHeight,
    summary: SPOTLIGHT.summary,
  },
  ...PROJECTS.map(p => ({ ...p, summary: p.problem || p.description })),
];

const AUTOPLAY_MS = 5000;

/**
 * "Selected work" — a panel with copy on the left and a stacked deck of
 * project cards on the right that deals forward on a timer or on demand.
 */
export default function WorkDeck() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = DECK.length;
  const go = d => setI(v => (v + d + n) % n);

  useEffect(() => {
    if (paused || reduce) return undefined;
    const t = window.setTimeout(() => setI(v => (v + 1) % n), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [i, paused, reduce, n]);

  const current = DECK[i];
  const behind = [1, 2].map(k => DECK[(i + k) % n]);

  return (
    <section className="section section--light section--white wdeck" aria-labelledby="wdeck-title">
      <div className="container">
        <Reveal className="wdeck-panel">
          <div className="wdeck-copy">
            <span className="section-label">Selected work</span>
            <h2 id="wdeck-title" className="section-title">Systems we have <span>designed and shipped</span></h2>
            <p className="wdeck-text">
              Lending platforms, school and church systems, accounting, online stores and more —
              each one built around how the organisation already works, and supported after launch.
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="wdeck-now"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.18 } }}
                aria-live="polite"
              >
                <span className="wdeck-now__cat meta-mono">{current.category}{current.client ? ` · ${current.client}` : ''}</span>
                <p className="wdeck-now__title">{current.title}</p>
                <p className="wdeck-now__text">{current.summary}</p>
              </motion.div>
            </AnimatePresence>

            <div className="wdeck-actions">
              <Link to="/portfolio" className="btn-arrow">
                <span className="btn-arrow__label">View our portfolio</span>
                <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={18} /></span>
              </Link>
              <div className="wdeck-nav">
                <button type="button" className="wdeck-btn" onClick={() => go(-1)} aria-label="Previous project"><FiChevronLeft size={18} aria-hidden="true" /></button>
                <span className="wdeck-count meta-mono" aria-hidden="true">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
                <button type="button" className="wdeck-btn" onClick={() => go(1)} aria-label="Next project"><FiChevronRight size={18} aria-hidden="true" /></button>
              </div>
            </div>
          </div>

          <div
            className="wdeck-stack"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-hidden="true"
          >
            {/* Cards behind: static depth. */}
            {behind.slice().reverse().map((p, k) => (
              <div key={`b-${p.id}-${k}`} className={`wdeck-card wdeck-card--behind wdeck-card--b${2 - k}`}>
                <ProjectVisual project={p} />
              </div>
            ))}
            <AnimatePresence initial={false}>
              <motion.button
                type="button"
                tabIndex={-1}
                key={current.id}
                className="wdeck-card wdeck-card--front"
                onClick={() => go(1)}
                initial={{ opacity: 0, y: reduce ? 0 : 26, rotate: reduce ? 0 : 3, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, rotate: 0, scale: 1, transition: { duration: 0.55, ease: EASE } }}
                exit={{ opacity: 0, x: reduce ? 0 : -70, rotate: reduce ? 0 : -6, transition: { duration: 0.35, ease: EASE } }}
              >
                <ProjectVisual project={current} />
                <span className="wdeck-card__foot">
                  <span className="wdeck-card__cat">{current.category}</span>
                  <span className="wdeck-card__title">{current.title}</span>
                </span>
              </motion.button>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
