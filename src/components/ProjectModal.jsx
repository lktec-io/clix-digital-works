import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiX, FiTrendingUp, FiAlertCircle, FiTool, FiArrowUpRight } from 'react-icons/fi';
import ProjectVisual from './ProjectVisual';
import { EASE } from '../utils/motion';

/**
 * Project details dialog. Escape or the backdrop closes it; focus is kept
 * inside while open and returned to the card's button on close. Rendered
 * into <body> under a `.site` wrapper so the public tokens still apply.
 */
export default function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const { body } = document;
    const prevOverflow = body.style.overflow;
    body.style.overflow = 'hidden';
    panelRef.current?.querySelector('button')?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const f = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      body.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <div className="site">
      <motion.div
        className="pmodal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.18 } }}
        onClick={onClose}
      >
        <motion.div
          ref={panelRef}
          className="pmodal__panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pmodal-title"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: EASE } }}
          exit={{ opacity: 0, y: 16, scale: 0.98, transition: { duration: 0.18 } }}
          onClick={e => e.stopPropagation()}
        >
          <button type="button" className="pmodal__close" onClick={onClose} aria-label="Close project details">
            <FiX size={20} aria-hidden="true" />
          </button>

          <div className="pmodal__visual">
            <ProjectVisual project={project} eager />
            {project.badge && <span className="work-card__badge">{project.badge}</span>}
          </div>

          <div className="pmodal__body">
            <span className="pmodal__cat meta-mono">{project.category}</span>
            <h2 id="pmodal-title" className="pmodal__title">{project.title}</h2>

            <div className="pmodal__story">
              <div>
                <h3><FiAlertCircle size={15} aria-hidden="true" /> The challenge</h3>
                <p>{project.problem}</p>
              </div>
              <div>
                <h3><FiTool size={15} aria-hidden="true" /> What we built</h3>
                <p>{project.description}</p>
              </div>
            </div>

            {project.impact && (
              <p className="pmodal__impact"><FiTrendingUp size={16} aria-hidden="true" /> {project.impact}</p>
            )}

            <ul className="pmodal__caps" aria-label="Capabilities">
              {project.capabilities.map(c => <li key={c} className="chip">{c}</li>)}
            </ul>

            <Link to="/contact" className="btn-arrow btn-arrow--sm" onClick={onClose}>
              <span className="btn-arrow__label">Discuss a similar system</span>
              <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={16} /></span>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </div>,
    document.body
  );
}
