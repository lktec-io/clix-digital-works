import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';
import { EASE } from '../utils/motion';
import '../styles/pages.css';

/**
 * PageHero — the opening band of every inner page.
 *
 * Breadcrumb, eyebrow, one headline, a supporting line and actions on the
 * left; an optional `aside` (image, facts panel) on the right. Content enters
 * in one short stagger on mount, because it is above the fold.
 */
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const rise = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function PageHero({ crumb, eyebrow, title, subtitle, actions, aside, align = 'left' }) {
  return (
    <header className={`phero${aside ? ' phero--split' : ''} phero--${align}`}>
      <div className="phero__bg" aria-hidden="true">
        <div className="phero__grid" />
        <div className="phero__glow" />
      </div>

      <div className="container">
        <div className="phero__inner">
          <motion.div className="phero__content" variants={stagger} initial="hidden" animate="visible">
            {crumb && (
              <motion.nav className="phero__crumbs" aria-label="Breadcrumb" variants={rise}>
                <Link to="/">Home</Link>
                <FiChevronRight size={12} aria-hidden="true" />
                <span aria-current="page">{crumb}</span>
              </motion.nav>
            )}
            {eyebrow && <motion.span className="section-label" variants={rise}>{eyebrow}</motion.span>}
            <motion.h1 className="phero__title" variants={rise}>{title}</motion.h1>
            {subtitle && <motion.p className="phero__subtitle" variants={rise}>{subtitle}</motion.p>}
            {actions && <motion.div className="phero__actions" variants={rise}>{actions}</motion.div>}
          </motion.div>

          {aside && (
            <motion.div
              className="phero__aside"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
            >
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
}
