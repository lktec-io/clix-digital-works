import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { SOLUTIONS } from '../data/solutions';
import { FiArrowRight, FiCheck, FiAlertCircle, FiTool } from 'react-icons/fi';
import { Reveal } from '../components/Reveal';
import { EASE } from '../utils/motion';
import '../styles/solutions.css';

export default function Solutions() {
  /* /solutions#saccos (from the menus) opens that sector. Derived during
     render so a hash change on the same page re-selects without an effect. */
  const { hash } = useLocation();
  const hashIndex = SOLUTIONS.findIndex(s => '#' + s.id === hash);
  const [activeIndex, setActiveIndex] = useState(hashIndex >= 0 ? hashIndex : 0);
  const [lastHash, setLastHash] = useState(hash);
  if (hash !== lastHash) {
    setLastHash(hash);
    if (hashIndex >= 0) setActiveIndex(hashIndex);
  }
  const tabRefs = useRef([]);
  const active = SOLUTIONS[activeIndex];

  /* WAI-ARIA tabs pattern: arrows move between tabs, Home/End jump. */
  const onKeyDown = (e) => {
    const last = SOLUTIONS.length - 1;
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section section--light section--white solutions-section" id="solutions">
      <div className="container">
        <div className="section-head-split">
          <Reveal>
            <span className="section-label">Industry solutions</span>
            <h2 className="section-title">
              Built for <span>the way your sector works</span>
            </h2>
          </Reveal>
          <Reveal className="section-head-split__aside" delay={0.1}>
            <p className="section-subtitle">
              Every sector has its own paperwork, rules and customers. We start from the
              problems you already have and build the system that removes them.
            </p>
          </Reveal>
        </div>

        <Reveal className="sol-layout">
          <div className="sol-tabs" role="tablist" aria-label="Industry solutions" aria-orientation="vertical">
            {SOLUTIONS.map((sol, i) => {
              const selected = i === activeIndex;
              return (
                <button
                  key={sol.id}
                  ref={el => { tabRefs.current[i] = el; }}
                  type="button"
                  id={`tab-${sol.id}`}
                  className={`sol-tab${selected ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(i)}
                  onKeyDown={onKeyDown}
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${sol.id}`}
                  tabIndex={selected ? 0 : -1}
                >
                  {selected && (
                    <motion.span className="sol-tab__bg" layoutId="solTabBg" transition={{ duration: 0.4, ease: EASE }} />
                  )}
                  <span className="sol-tab__icon" aria-hidden="true"><sol.Icon size={17} /></span>
                  <span className="sol-tab__title">{sol.title}</span>
                  <FiArrowRight className="sol-tab__arrow" size={15} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="sol-panel-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="sol-panel"
                id={`panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${active.id}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <div className="sol-panel__head">
                  <span className="icon-tile sol-panel__icon"><active.Icon size={22} aria-hidden="true" /></span>
                  <div>
                    <span className="sol-panel__tagline meta-mono">{active.tagline}</span>
                    <h3 className="sol-panel__title">{active.title}</h3>
                  </div>
                </div>

                <div className="sol-panel__story">
                  <div className="sol-story sol-story--problem">
                    <span className="sol-story__label"><FiAlertCircle size={14} aria-hidden="true" /> The challenge</span>
                    <p>{active.problem}</p>
                  </div>
                  <div className="sol-story sol-story--solution">
                    <span className="sol-story__label"><FiTool size={14} aria-hidden="true" /> What we build</span>
                    <p>{active.solution}</p>
                  </div>
                </div>

                <div className="sol-panel__features">
                  <span className="sol-features__label meta-mono">Key features</span>
                  <ul>
                    {active.features.map((f, i) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.12 + i * 0.04 }}
                      >
                        <FiCheck size={14} aria-hidden="true" /> {f}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="sol-panel__foot">
                  <Link to="/contact" className="btn btn-primary">
                    Get This Solution <FiArrowRight size={16} />
                  </Link>
                  <Link to="/portfolio" className="btn btn-outline">
                    See our work
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
