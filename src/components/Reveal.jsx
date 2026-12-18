import { motion } from 'framer-motion';
import { EASE } from '../utils/motion';

/**
 * Reveal — the one scroll-entrance used across the public site.
 *
 * Every section reveals the same way (short rise + fade, one easing curve),
 * so motion reads as a single system rather than per-section choreography.
 * Runs once per element. Reduced-motion users get the fade without the rise
 * via <MotionConfig reducedMotion="user"> in App.jsx.
 *
 *   <Reveal>…</Reveal>                          single element
 *   <Reveal as="li" delay={0.1}>…</Reveal>      any tag, with a delay
 *   <RevealGroup><RevealItem/>…</RevealGroup>   staggered children
 */
const VIEWPORT = { once: true, amount: 0.18, margin: '0px 0px -40px 0px' };

export function Reveal({ as = 'div', delay = 0, y = 22, duration = 0.6, className, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const groupVariants = (stagger, delay) => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export function RevealGroup({ as = 'div', stagger = 0.07, delay = 0, className, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      variants={groupVariants(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({ as = 'div', className, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag className={className} variants={itemVariants} {...rest}>
      {children}
    </Tag>
  );
}

export default Reveal;
