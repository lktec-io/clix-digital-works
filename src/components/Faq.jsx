import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import { Reveal } from './Reveal';
import { EASE } from '../utils/motion';
import '../styles/faq.css';

/**
 * Accordion of questions. `items` is the same [{ q, a }] array the page
 * passes to buildFAQ() for its FAQPage schema, so what is shown and what
 * search engines read can never drift apart.
 */
export default function Faq({ items, title = 'Frequently asked questions', eyebrow = 'FAQ', id = 'faq' }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="section section--light section--white faq" id={id} aria-labelledby={`${id}-title`}>
      <div className="container faq__grid">
        <Reveal className="faq__intro">
          <span className="section-label">{eyebrow}</span>
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
        </Reveal>

        <Reveal className="faq__list" delay={0.1}>
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                <h3 className="faq-item__q">
                  <button
                    type="button"
                    id={`${id}-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-item__icon" aria-hidden="true"><FiPlus size={18} /></span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${id}-a-${i}`}
                      role="region"
                      aria-labelledby={`${id}-q-${i}`}
                      className="faq-item__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1, transition: { duration: 0.3, ease: EASE } }}
                      exit={{ height: 0, opacity: 0, transition: { duration: 0.2 } }}
                    >
                      <p>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
