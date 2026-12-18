import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar, FiTrendingUp } from 'react-icons/fi';
import { Reveal } from '../components/Reveal';
import { EASE } from '../utils/motion';
import '../styles/testimonials.css';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Amina Rashidi',
    role: 'Executive Director',
    org: 'Mbeya Community Church',
    avatar: 'AR',
    rating: 5,
    metric: '70% admin time saved',
    text: 'Clix Digital Works transformed how we manage our 3,000+ member congregation. The church management system handles tithes, event scheduling, and SMS broadcasts in one place. Our staff were up and running within a week.',
  },
  {
    id: 2,
    name: 'Joseph Mwanga',
    role: 'Finance Manager',
    org: 'Mbeya Highlands SACCO',
    avatar: 'JM',
    rating: 5,
    metric: 'Loan approvals: days → minutes',
    text: 'The SACCO management system is exceptional. Loan processing that used to take three working days now takes under ten minutes. Regulatory reports that once required a full week are generated at the click of a button.',
  },
  {
    id: 3,
    name: 'Dr. Fatuma Kileo',
    role: 'Medical Director',
    org: 'Highlands Medical Centre',
    avatar: 'FK',
    rating: 5,
    metric: '100% paperless records',
    text: 'Before Clix, our patient files were spread across six paper ledgers. Now every record, appointment, and billing entry is digital and searchable instantly. The system paid for itself in the first three months.',
  },
  {
    id: 4,
    name: 'Bernard Njau',
    role: 'CEO',
    org: 'Tanzanite Trading Co.',
    avatar: 'BN',
    rating: 5,
    metric: '40% drop in inventory losses',
    text: 'The custom ERP gave us real-time visibility across procurement, production, and sales for the first time. Inventory losses fell by 40% in Q1 alone. The ROI exceeded our expectations and the team was professional throughout.',
  },
  {
    id: 5,
    name: 'Grace Mhango',
    role: 'Headmistress',
    org: 'Mbeya International School',
    avatar: 'GM',
    rating: 5,
    metric: 'Fee collection up 35%',
    text: 'The school management system changed everything. Parents check results online, fees are collected via M-Pesa and tracked automatically, and our admin team has halved the time they spend on paperwork. We\'ve already referred four other schools.',
  },
  {
    id: 6,
    name: 'Peter Kishimba',
    role: 'Program Director',
    org: 'Tanzania Relief Foundation',
    avatar: 'PK',
    rating: 5,
    metric: 'Donor reporting automated',
    text: 'Clix built us a donor management platform that professionalized our reporting overnight. Our international donors are impressed by the real-time impact dashboards. Securing our last funding round was significantly easier because of this system.',
  },
];

const AUTO_ADVANCE_MS = 7000;

function StarRating({ rating }) {
  return (
    <div className="t-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <FiStar key={i} size={14} className={i < rating ? 'is-filled' : ''} aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [[current, direction], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const goTo = useCallback((index, dir) => {
    setState(([prev]) => [
      (index + TESTIMONIALS.length) % TESTIMONIALS.length,
      dir ?? (index > prev ? 1 : -1),
    ]);
  }, []);

  /* Auto-advance, paused while the visitor hovers or focuses the carousel
     (WCAG 2.2.2) and never for reduced-motion users. */
  useEffect(() => {
    if (paused || reduce) return undefined;
    const t = window.setTimeout(() => goTo(current + 1, 1), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(t);
  }, [current, paused, reduce, goTo]);

  const t = TESTIMONIALS[current];

  return (
    <section className="section section--light testimonials-section" id="testimonials">
      <div className="container">
        <Reveal className="section-header">
          <span className="section-label">Client reviews</span>
          <h2 className="section-title">
            What our <span>clients say</span>
          </h2>
          <p className="section-subtitle">
            Don't take our word for it — hear from the organisations we have worked with.
          </p>
        </Reveal>

        <Reveal
          className="t-carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <div className="t-main" aria-live={paused ? 'polite' : 'off'}>
            <AnimatePresence custom={direction} mode="wait" initial={false}>
              <motion.figure
                key={t.id}
                className="t-card"
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <span className="t-card__mark" aria-hidden="true">&ldquo;</span>
                {t.metric && (
                  <p className="t-card__metric">
                    <FiTrendingUp size={14} aria-hidden="true" /> {t.metric}
                  </p>
                )}
                <blockquote className="t-card__text">{t.text}</blockquote>
                <figcaption className="t-card__author">
                  <span className="t-avatar" aria-hidden="true">{t.avatar}</span>
                  <span className="t-card__who">
                    <span className="t-card__name">{t.name}</span>
                    <span className="t-card__role">{t.role} · {t.org}</span>
                  </span>
                  <StarRating rating={t.rating} />
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="t-controls">
              <button type="button" className="t-btn" onClick={() => goTo(current - 1, -1)} aria-label="Previous testimonial">
                <FiChevronLeft size={18} />
              </button>
              <div className="t-progress" aria-hidden="true">
                {TESTIMONIALS.map((item, i) => (
                  <span key={item.id} className={`t-progress__seg${i === current ? ' is-active' : ''}${i < current ? ' is-done' : ''}`}>
                    {i === current && !paused && !reduce && (
                      <span className="t-progress__fill" style={{ animationDuration: `${AUTO_ADVANCE_MS}ms` }} />
                    )}
                  </span>
                ))}
              </div>
              <span className="t-count meta-mono" aria-hidden="true">
                {String(current + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
              <button type="button" className="t-btn" onClick={() => goTo(current + 1, 1)} aria-label="Next testimonial">
                <FiChevronRight size={18} />
              </button>
            </div>
          </div>

          <ul className="t-list" aria-label="Choose a testimonial">
            {TESTIMONIALS.map((item, i) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`t-list__item${i === current ? ' is-active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-pressed={i === current}
                  aria-label={`View testimonial from ${item.name}, ${item.org}`}
                >
                  <span className="t-avatar t-avatar--sm" aria-hidden="true">{item.avatar}</span>
                  <span className="t-list__text">
                    <span className="t-list__name">{item.name}</span>
                    <span className="t-list__org">{item.org}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
