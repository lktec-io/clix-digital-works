import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiShield, FiSmartphone, FiCloud, FiCheck,
  FiBook, FiUsers, FiActivity, FiCreditCard, FiBriefcase, FiGlobe, FiFlag, FiTruck,
} from 'react-icons/fi';
import { useCounter } from '../hooks/useCounter';
import { useQuoteModal } from '../context/QuoteModalContext';
import { SPOTLIGHT } from '../data/projects';
import { EASE } from '../utils/motion';
import '../styles/hero.css';

const TYPING_WORDS = ['business software', 'web platforms', 'mobile apps', 'accounting systems', 'smart automation'];

/**
 * The capability ticker. Deliberately kept OUT of the <h1>: the headline is
 * the LCP element and must render once, immediately, with stable text.
 */
function TypingEffect() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const currentWord = TYPING_WORDS[wordIndex];
    if (!deleting) {
      if (displayed.length < currentWord.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length + 1));
        }, 70);
      } else {
        timeoutRef.current = setTimeout(() => setDeleting(true), 2000);
      }
    } else if (displayed.length > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(displayed.slice(0, -1));
      }, 35);
    } else {
      timeoutRef.current = setTimeout(() => {
        setDeleting(false);
        setWordIndex(i => (i + 1) % TYPING_WORDS.length);
      }, 320);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [displayed, deleting, wordIndex]);

  return (
    <span className="typing-text">
      {displayed}
      <span className="typing-cursor" aria-hidden="true" />
    </span>
  );
}

const STATS = [
  { value: 50, suffix: '+', label: 'Projects delivered' },
  { value: 10, suffix: '+', label: 'Technologies' },
  { value: 24, suffix: '/7', label: 'Support' },
  { value: 100, suffix: '%', label: 'Client focus' },
];

function StatItem({ value, suffix, label, inView }) {
  const count = useCounter(value, 1600, inView);
  return (
    <div className="stat-item">
      <div className="stat-value">
        <span className="stat-number">{count}</span>
        <span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* Sectors served — the same list as the Solutions section. */
const SECTORS = [
  { label: 'Schools', Icon: FiBook },
  { label: 'Churches', Icon: FiUsers },
  { label: 'Hospitals & clinics', Icon: FiActivity },
  { label: 'SACCOs', Icon: FiCreditCard },
  { label: 'Businesses', Icon: FiBriefcase },
  { label: 'NGOs', Icon: FiGlobe },
  { label: 'Government', Icon: FiFlag },
  { label: 'Logistics', Icon: FiTruck },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export default function Hero() {
  const { openModal } = useQuoteModal();
  const reduce = useReducedMotion();
  const [statsInView, setStatsInView] = useState(false);
  const statsRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsInView(true); }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* Subtle depth on scroll: the screenshot drifts slower than the floating
     cards. Transform-only, so it never triggers layout. Off for reduced
     motion; on phones the stage is static (see hero.css). */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const frameY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -110]);

  return (
    <section className="hero" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg__grid" />
        <div className="hero-bg__glow hero-bg__glow--a" />
        <div className="hero-bg__glow hero-bg__glow--b" />
        <div className="hero-bg__fade" />
      </div>

      <div className="container">
        <div className="hero-inner">
          {/* ---- Left: the proposition ---- */}
          <motion.div className="hero-content" variants={stagger} initial="hidden" animate="visible">
            <motion.span className="eyebrow hero-eyebrow" variants={rise}>
              <span className="hero-eyebrow__dot" aria-hidden="true" />
              Software company · Mbeya, Tanzania
            </motion.span>

            <motion.h1 id="hero-title" className="hero-headline" variants={rise}>
              We build the software businesses <span className="gradient-text">actually run on.</span>
            </motion.h1>

            <motion.p className="hero-subheadline" variants={rise}>
              Custom business systems, websites and mobile apps — designed around how your
              organisation already works, built to last, and supported long after launch.
            </motion.p>

            <motion.div className="hero-ticker" variants={rise}>
              <span className="hero-ticker__key">building</span>
              <span className="hero-ticker__sep" aria-hidden="true">›</span>
              <TypingEffect />
            </motion.div>

            <motion.div className="hero-actions" variants={rise}>
              <Link to="/contact" className="btn btn-primary btn-lg">
                Start a Project <FiArrowRight size={18} />
              </Link>
              <Link to="/portfolio" className="btn btn-outline btn-lg">
                Explore Our Work
              </Link>
            </motion.div>

            <motion.button type="button" className="hero-quote" onClick={openModal} variants={rise}>
              Prefer a written estimate? <span>Get a free quote <FiArrowRight size={14} /></span>
            </motion.button>

            <motion.div ref={statsRef} className="hero-stats" variants={rise}>
              {STATS.map(s => (
                <StatItem key={s.label} {...s} inView={statsInView} />
              ))}
            </motion.div>
          </motion.div>

          {/* ---- Right: a real Clix product, framed ---- */}
          <div className="hero-stage">
            <motion.div className="hero-shot-wrap" style={{ y: frameY }}>
            <motion.figure
              className="hero-shot"
              initial={{ opacity: 0, y: 40, rotateX: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
            >
              <div className="media-frame hero-shot__frame">
                <div className="media-frame__bar" aria-hidden="true">
                  <span className="media-frame__dots"><i /><i /><i /></span>
                  <span className="media-frame__url">lending platform · dashboard</span>
                </div>
                <img
                  src={SPOTLIGHT.image}
                  srcSet={SPOTLIGHT.imageSrcSet}
                  sizes="(max-width: 1024px) 92vw, 640px"
                  width={SPOTLIGHT.imageWidth}
                  height={SPOTLIGHT.imageHeight}
                  alt={SPOTLIGHT.imageAlt}
                  fetchPriority="high"
                  decoding="async"
                />
                <span className="hero-shot__sheen" aria-hidden="true" />
              </div>
              <figcaption className="hero-shot__caption">
                <span className="meta-mono">Real project</span>
                {SPOTLIGHT.client} · lending platform
              </figcaption>
            </motion.figure>
            </motion.div>

            {/* Floating capability cards: features every Clix system ships
                with — no invented figures. Decorative; the same facts are in
                the services content. */}
            <motion.div className="hero-floats" style={{ y: cardsY }} aria-hidden="true">
              <motion.div
                className="hero-float hero-float--access"
                initial={{ opacity: 0, x: -24, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.85, ease: EASE }}
              >
                <span className="icon-tile"><FiShield size={18} /></span>
                <span className="hero-float__text">
                  <strong>Secure staff access</strong>
                  <small>Roles &amp; permissions</small>
                </span>
              </motion.div>

              <motion.div
                className="hero-float hero-float--mobile"
                initial={{ opacity: 0, x: 24, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 1.0, ease: EASE }}
              >
                <span className="icon-tile icon-tile--teal"><FiSmartphone size={18} /></span>
                <span className="hero-float__text">
                  <strong>Phone &amp; computer</strong>
                  <small>M-Pesa ready</small>
                </span>
              </motion.div>

              <motion.div
                className="hero-float hero-float--status"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.15, ease: EASE }}
              >
                <span className="hero-float__live" />
                <span className="hero-float__text">
                  <strong>Backed up daily</strong>
                  <small><FiCloud size={11} /> Monitored &amp; supported</small>
                </span>
                <FiCheck className="hero-float__check" size={16} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Sectors strip */}
      <div className="hero-sectors">
        <div className="container">
          <motion.div
            className="hero-sectors__inner"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            <span className="hero-sectors__label meta-mono">Systems for</span>
            <ul className="hero-sectors__list">
              {SECTORS.map(({ label, Icon }) => (
                <li key={label}><Icon size={14} aria-hidden="true" /> {label}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
