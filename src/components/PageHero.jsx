import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiHome, FiChevronRight } from 'react-icons/fi';
import { EASE } from '../utils/motion';
import '../styles/pages.css';

/**
 * PageHero — the opening of every inner page, in two parts:
 *   1. Title banner: navy band with circuit artwork, the page title, one
 *      supporting line and optional actions.
 *   2. Breadcrumb bar: home icon › section › page, ruled in green.
 *
 * crumbs: [{ label, path? }] — the last item is the current page. A plain
 * string `crumb` is accepted for a one-level page.
 */
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const rise = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

export default function PageHero({ crumb, crumbs, eyebrow, title, subtitle, actions }) {
  const trail = crumbs || (crumb ? [{ label: crumb }] : []);

  return (
    <header className="phero">
      <div className="phero__banner">
        <div className="phero__art" aria-hidden="true">
          <span className="phero__grid" />
          <span className="phero__circuit" />
          <span className="phero__glow" />
        </div>
        <div className="container">
          <motion.div className="phero__content" variants={stagger} initial="hidden" animate="visible">
            {eyebrow && <motion.span className="section-label" variants={rise}>{eyebrow}</motion.span>}
            <motion.h1 className="phero__title" variants={rise}>{title}</motion.h1>
            {subtitle && <motion.p className="phero__subtitle" variants={rise}>{subtitle}</motion.p>}
            {actions && <motion.div className="phero__actions" variants={rise}>{actions}</motion.div>}
          </motion.div>
        </div>
      </div>

      {trail.length > 0 && (
        <div className="crumbbar">
          <div className="container">
            <motion.nav
              aria-label="Breadcrumb"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <ol className="crumbbar__list">
                <li>
                  <Link to="/" className="crumbbar__home" aria-label="Home"><FiHome size={15} aria-hidden="true" /></Link>
                </li>
                {trail.map((c, i) => {
                  const last = i === trail.length - 1;
                  return (
                    <li key={c.label}>
                      <FiChevronRight size={13} className="crumbbar__sep" aria-hidden="true" />
                      {last || !c.path
                        ? <span aria-current={last ? 'page' : undefined}>{c.label}</span>
                        : <Link to={c.path}>{c.label}</Link>}
                    </li>
                  );
                })}
              </ol>
            </motion.nav>
          </div>
          <motion.span
            className="crumbbar__rule"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          />
        </div>
      )}
    </header>
  );
}
