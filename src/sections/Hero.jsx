import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiArrowUpRight, FiChevronLeft, FiChevronRight,
  FiMonitor, FiSmartphone, FiLayers, FiBriefcase, FiMapPin, FiCheckCircle,
} from 'react-icons/fi';
import ProjectVisual from '../components/ProjectVisual';
import { SPOTLIGHT } from '../data/projects';
import { EASE } from '../utils/motion';
import '../styles/portfolio.css';
import '../styles/hero.css';

/**
 * Home hero — a slider, one slide per thing Clix builds.
 *
 * Each slide: a two-tone headline, one line of plain-language description, a
 * meta row of facts, a primary action with an arrow tile, and a visual on the
 * right. Slide 1 shows a real Clix project (the Baraka lending platform);
 * the others show schematic illustrations, labelled as such, until real
 * screenshots exist (see data/projects.js).
 *
 * The <h1> is constant ("who we are"), so the page heading never changes as
 * slides rotate; slide headlines are <h2>.
 */
const SLIDES = [
  {
    id: 'business-software',
    Icon: FiBriefcase,
    label: 'Business software',
    title: ['Business systems that run', 'the way you work.'],
    text: 'Loans, members, stock, accounts and reports in one secure system — designed around how your organisation already operates, and supported long after launch.',
    meta: [
      { Icon: FiCheckCircle, text: 'Real project: Baraka Microcredit' },
      { Icon: FiMapPin, text: 'Built in Mbeya, Tanzania' },
    ],
    cta: { label: 'Start a Project', to: '/contact' },
    secondary: { label: 'Explore Our Work', to: '/portfolio' },
    visual: { real: true },
  },
  {
    id: 'websites',
    Icon: FiMonitor,
    label: 'Websites & online platforms',
    title: ['Websites that turn visitors', 'into enquiries.'],
    text: 'Fast, search-friendly websites your team can update — with WhatsApp chat for customers who prefer it, and pages that open quickly on any connection.',
    meta: [
      { Icon: FiCheckCircle, text: 'Found on Google' },
      { Icon: FiCheckCircle, text: 'Mobile-ready' },
    ],
    cta: { label: 'Plan your website', to: '/services#website-development' },
    secondary: { label: 'All services', to: '/services' },
    visual: { kind: 'website', accent: '#22C55E', title: 'Website' },
  },
  {
    id: 'mobile-apps',
    Icon: FiSmartphone,
    label: 'Mobile applications',
    title: ['Mobile apps built for the', 'connections people have.'],
    text: 'One app for Android and iPhone that keeps working without network and accepts M-Pesa — made for your customers, members or field staff.',
    meta: [
      { Icon: FiCheckCircle, text: 'Android & iPhone' },
      { Icon: FiCheckCircle, text: 'Works offline' },
    ],
    cta: { label: 'Discuss your app', to: '/services#mobile-apps' },
    secondary: { label: 'See our work', to: '/portfolio' },
    visual: { kind: 'store', accent: '#86EFAC', title: 'Mobile app' },
  },
  {
    id: 'sector-solutions',
    Icon: FiLayers,
    label: 'Solutions by sector',
    title: ['Ready foundations for schools,', 'SACCOs, churches and clinics.'],
    text: 'Systems we have shaped for the sectors we know best — started from your paperwork and rules, then fitted to how your team runs.',
    meta: [
      { Icon: FiCheckCircle, text: '8 sectors served' },
      { Icon: FiCheckCircle, text: 'English & Swahili' },
    ],
    cta: { label: 'Find your sector', to: '/solutions' },
    secondary: { label: 'Talk to us', to: '/contact' },
    visual: { kind: 'members', accent: '#22C55E', title: 'Sector system' },
  },
];

const AUTOPLAY_MS = 7000;

function SlideVisual({ slide }) {
  if (slide.visual.real) {
    return (
      <figure className="hero-visual hero-visual--real">
        <div className="media-frame hero-visual__frame">
          <div className="media-frame__bar" aria-hidden="true">
            <span className="media-frame__dots"><i /><i /><i /></span>
            <span className="media-frame__url">lending platform · dashboard</span>
          </div>
          <img
            src={SPOTLIGHT.image}
            srcSet={SPOTLIGHT.imageSrcSet}
            sizes="(max-width: 1024px) 92vw, 620px"
            width={SPOTLIGHT.imageWidth}
            height={SPOTLIGHT.imageHeight}
            alt={SPOTLIGHT.imageAlt}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <figcaption className="hero-visual__caption">
          <span className="meta-mono">Real project</span> {SPOTLIGHT.client} · lending platform
        </figcaption>
      </figure>
    );
  }
  return (
    <div className="hero-visual">
      <div className="media-frame hero-visual__frame">
        <div className="media-frame__bar" aria-hidden="true">
          <span className="media-frame__dots"><i /><i /><i /></span>
          <span className="media-frame__url">{slide.visual.title.toLowerCase()} · illustration</span>
        </div>
        <ProjectVisual project={slide.visual} />
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const slide = SLIDES[index];

  const go = useCallback((next) => {
    setState(([cur]) => {
      const n = (next + SLIDES.length) % SLIDES.length;
      return [n, n > cur || (cur === SLIDES.length - 1 && n === 0) ? 1 : -1];
    });
  }, []);

  // Auto-advance, paused on hover/focus and off entirely for reduced motion.
  useEffect(() => {
    if (paused || reduce) return undefined;
    const t = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, reduce, go]);

  const onBlur = (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); };

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="What Clix Digital Works builds"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={onBlur}
    >
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg__grid" />
        <div className="hero-bg__circuit" />
        <div className="hero-bg__glow" />
      </div>

      <div className="container hero-container">
        <motion.h1
          className="hero-kicker"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="hero-kicker__dot" aria-hidden="true" />
          Clix Digital Works — software &amp; digital solutions company in Mbeya, Tanzania
        </motion.h1>

        <div className="hero-stage" aria-live={paused ? 'polite' : 'off'}>
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={slide.id}
              className="hero-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${SLIDES.length}: ${slide.label}`}
              custom={dir}
              initial="enter"
              animate="center"
              exit="exit"
              variants={{
                enter: d => ({ opacity: 0, x: reduce ? 0 : d * 36 }),
                center: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE, staggerChildren: 0.06 } },
                exit: d => ({ opacity: 0, x: reduce ? 0 : d * -28, transition: { duration: 0.28 } }),
              }}
            >
              <div className="hero-copy">
                <span className="hero-slide__label section-label">
                  <slide.Icon size={14} aria-hidden="true" /> {slide.label}
                </span>
                <h2 className="hero-title">
                  {slide.title[0]} <span className="hero-title__accent">{slide.title[1]}</span>
                </h2>
                <p className="hero-text">{slide.text}</p>

                <ul className="hero-meta" role="list">
                  {slide.meta.map(m => (
                    <li key={m.text}><m.Icon size={15} aria-hidden="true" /> {m.text}</li>
                  ))}
                </ul>

                <div className="hero-actions">
                  <Link to={slide.cta.to} className="btn-arrow">
                    <span className="btn-arrow__label">{slide.cta.label}</span>
                    <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={18} /></span>
                  </Link>
                  <Link to={slide.secondary.to} className="btn btn-outline btn-lg">
                    {slide.secondary.label} <FiArrowRight size={16} />
                  </Link>
                </div>
              </div>

              <motion.div
                className="hero-media"
                initial={{ opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, delay: 0.1, ease: EASE } }}
              >
                <SlideVisual slide={slide} />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls: previous / next, one tab per slide with a progress bar. */}
        <div className="hero-controls">
          <div className="hero-controls__arrows">
            <button type="button" className="hero-arrow" onClick={() => go(index - 1)} aria-label="Previous slide">
              <FiChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="hero-arrow" onClick={() => go(index + 1)} aria-label="Next slide">
              <FiChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
          <ol className="hero-tabs" role="list">
            {SLIDES.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={`hero-tab${i === index ? ' is-active' : ''}`}
                  onClick={() => go(i)}
                  aria-current={i === index ? 'true' : undefined}
                  aria-label={`Show slide ${i + 1}: ${s.label}`}
                >
                  <span className="hero-tab__num meta-mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="hero-tab__label">{s.label}</span>
                  <span className="hero-tab__bar" aria-hidden="true">
                    {i === index && (
                      <span
                        key={`${index}-${paused}`}
                        className={`hero-tab__fill${paused || reduce ? ' is-static' : ''}`}
                        style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
