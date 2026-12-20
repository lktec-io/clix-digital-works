import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiArrowUpRight, FiSearch, FiX } from 'react-icons/fi';
import ProjectModal from '../components/ProjectModal';
import ProjectVisual from '../components/ProjectVisual';
import { Reveal } from '../components/Reveal';
import { EASE } from '../utils/motion';
import { SPOTLIGHT, PROJECTS, CATEGORIES } from '../data/projects';
import '../styles/portfolio.css';

function Spotlight() {
  return (
    <div className="spotlight">
      <motion.figure
        className="spotlight__media"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className="media-frame">
          <div className="media-frame__bar" aria-hidden="true">
            <span className="media-frame__dots"><i /><i /><i /></span>
            <span className="media-frame__url">lending platform · portfolio overview</span>
          </div>
          <motion.img
            src={SPOTLIGHT.image}
            srcSet={SPOTLIGHT.imageSrcSet}
            sizes="(max-width: 1024px) 94vw, 700px"
            width={SPOTLIGHT.imageWidth}
            height={SPOTLIGHT.imageHeight}
            alt={SPOTLIGHT.imageAlt}
            loading="lazy"
            decoding="async"
            initial={{ scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: EASE }}
          />
        </div>
      </motion.figure>

      <Reveal className="spotlight__body" delay={0.15}>
        <span className="spotlight__client meta-mono">Case study · {SPOTLIGHT.client}</span>
        <h3 className="spotlight__title">{SPOTLIGHT.title}</h3>
        <p className="spotlight__summary">{SPOTLIGHT.summary}</p>
        <ul className="spotlight__features">
          {SPOTLIGHT.features.map(f => (
            <li key={f}><FiCheck size={15} aria-hidden="true" /> {f}</li>
          ))}
        </ul>
        <Link to="/contact" className="btn btn-primary">
          Discuss a similar system <FiArrowRight size={16} />
        </Link>
      </Reveal>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <motion.article
      className="work-card"
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div className="work-card__visual">
        <ProjectVisual project={project} />
        <span className="work-card__badge">{project.badge}</span>
      </div>

      <div className="work-card__body">
        <span className="work-card__category meta-mono">{project.category}</span>
        <h3 className="work-card__title">{project.title}</h3>
        <p className="work-card__problem">{project.problem}</p>
        <ul className="work-card__caps" aria-label="Capabilities">
          {project.capabilities.map(t => <li key={t} className="chip">{t}</li>)}
        </ul>
        <button type="button" className="btn-arrow btn-arrow--sm work-card__open" onClick={() => onOpen(project)}>
          <span className="btn-arrow__label">View details</span>
          <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={16} /></span>
          <span className="sr-only"> — {project.title}</span>
        </button>
      </div>
    </motion.article>
  );
}

/**
 * Portfolio.
 *   compact  — home page: spotlight + three projects + link to the rest.
 *   default  — /portfolio: spotlight + every project with category filters.
 */
export default function Portfolio({ compact = false }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [openProject, setOpenProject] = useState(null);
  const closeProject = useCallback(() => setOpenProject(null), []);
  const q = query.trim().toLowerCase();

  const filtered = compact
    ? PROJECTS.slice(0, 3)
    : activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter(p => p.tags.includes(activeCategory));
  const visible = q
    ? filtered.filter(p => [p.title, p.category, p.description, p.problem, ...p.capabilities].join(' ').toLowerCase().includes(q))
    : filtered;

  return (
    <section className="section section--ink portfolio-section" id="portfolio">
      <div className="portfolio-section__glow" aria-hidden="true" />
      <div className="container">
        <div className="section-head-split">
          <Reveal>
            <span className="section-label">Selected work</span>
            <h2 className="section-title">
              Systems we have <span>designed and shipped</span>
            </h2>
          </Reveal>
          <Reveal className="section-head-split__aside" delay={0.1}>
            <p className="section-subtitle">
              A selection of the systems, platforms and applications we have built for
              organisations across Tanzania — what each one replaced, and what it changed.
            </p>
            {compact && (
              <Link to="/portfolio" className="btn-text">
                View all projects <FiArrowRight size={15} />
              </Link>
            )}
          </Reveal>
        </div>

        <Spotlight />

        {!compact && (
          <div className="work-search">
            <FiSearch size={18} className="work-search__icon" aria-hidden="true" />
            <input
              type="search"
              className="work-search__input"
              placeholder="Search projects — e.g. school, accounting, mobile"
              value={query}
              onChange={e => setQuery(e.target.value)}
              aria-label="Search projects"
            />
            {query && (
              <button type="button" className="work-search__clear" onClick={() => setQuery('')} aria-label="Clear search">
                <FiX size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {!compact && (
          <div className="portfolio-filters" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                className={`filter-btn${activeCategory === cat ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.span className="filter-btn__bg" layoutId="workFilter" transition={{ duration: 0.35, ease: EASE }} />
                )}
              </button>
            ))}
          </div>
        )}

        <motion.div className={`work-grid${compact ? ' work-grid--compact' : ''}`} layout>
          <AnimatePresence mode="popLayout">
            {visible.map(project => <ProjectCard key={project.id} project={project} onOpen={setOpenProject} />)}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="work-empty" role="status">
            No projects match “{query}”. Try another word, or <button type="button" onClick={() => { setQuery(''); setActiveCategory('All'); }}>show all projects</button>.
          </p>
        )}

        <AnimatePresence>
          {openProject && <ProjectModal key={openProject.id} project={openProject} onClose={closeProject} />}
        </AnimatePresence>

        <Reveal className="portfolio-cta">
          {compact && (
            <Link to="/portfolio" className="btn btn-outline">
              View all projects <FiArrowRight size={16} />
            </Link>
          )}
          <Link to="/contact" className="btn btn-primary">
            Start a Project <FiArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
