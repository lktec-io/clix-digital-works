import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiClock, FiCalendar, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import PostCover from '../components/PostCover';
import { Reveal } from '../components/Reveal';
import { POSTS } from '../data/posts';
import { EASE } from '../utils/motion';
import '../styles/insights.css';
import Contact from '../sections/Contact';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import SEO from '../components/SEO';
import { buildBreadcrumbs } from '../utils/seo';

const PAGE_SCHEMA = [
  buildBreadcrumbs([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
  ]),
  {
    '@context': 'https://schema.org',
    '@type':    'Blog',
    name:       'Clix Digital Works Blog',
    description: 'Expert articles on technology, software development, cybersecurity, AI, and digital transformation for businesses and organizations across Tanzania.',
    url:        'https://clixworks.co.tz/blog',
    publisher: {
      '@type': 'Organization',
      name:    'Clix Digital Works',
      url:     'https://clixworks.co.tz',
    },
    blogPost: [
      {
        '@type':     'BlogPosting',
        headline:    'Why Every Business Needs a Professional Website in 2025',
        datePublished: '2025-06-01',
        author:      { '@type': 'Organization', name: 'Clix Digital Works' },
        url:         'https://clixworks.co.tz/blog',
        articleSection: 'Digital Business',
      },
      {
        '@type':     'BlogPosting',
        headline:    'The Real Benefits of Accounting Software for SMEs',
        datePublished: '2025-05-15',
        author:      { '@type': 'Organization', name: 'Clix Digital Works' },
        url:         'https://clixworks.co.tz/blog',
        articleSection: 'Finance & Software',
      },
      {
        '@type':     'BlogPosting',
        headline:    'AI for Modern Businesses: Where to Start',
        datePublished: '2025-05-01',
        author:      { '@type': 'Organization', name: 'Clix Digital Works' },
        url:         'https://clixworks.co.tz/blog',
        articleSection: 'Artificial Intelligence',
      },
      {
        '@type':     'BlogPosting',
        headline:    'Cybersecurity Tips Every SME Must Know in 2025',
        datePublished: '2025-04-20',
        author:      { '@type': 'Organization', name: 'Clix Digital Works' },
        url:         'https://clixworks.co.tz/blog',
        articleSection: 'Cybersecurity',
      },
    ],
  },
];

const TOPICS = ['All', ...new Set(POSTS.map(p => p.category))];

export default function BlogPage() {
  const [topic, setTopic] = useState('All');
  const shown = topic === 'All' ? POSTS : POSTS.filter(p => p.category === topic);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <SEO
        title="Tech Insights &amp; Digital Guides"
        description="Expert articles on technology, software development, cybersecurity, AI, and digital transformation for businesses and organizations across Tanzania. Stay ahead with Clix Digital Works."
        canonical="/blog"
        schema={PAGE_SCHEMA}
      />

      <PageHero
        crumbs={[{ label: 'Insights' }]}
        eyebrow="Knowledge hub"
        title={<>Insights &amp; <span className="gradient-text">digital guides</span></>}
        subtitle="Practical articles on technology, software, cybersecurity and digital transformation — written for the people who run organisations."
      />

      <section className="section section--light" aria-label="Articles">
        <div className="container insights-layout">
          <div className="insights-list">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map(post => (
                <motion.article
                  key={post.slug}
                  id={post.slug}
                  layout
                  className="insight-row"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                >
                  <PostCover post={post} size={34} />
                  <div className="insight-row__body">
                    <div className="insight-row__meta">
                      <span className="insight-row__cat">{post.category}</span>
                      <span><FiCalendar size={13} aria-hidden="true" /> {post.date}</span>
                      <span><FiClock size={13} aria-hidden="true" /> {post.readTime}</span>
                    </div>
                    <h2 className="insight-row__title">{post.title}</h2>
                    <p className="insight-row__excerpt">{post.excerpt}</p>
                    <div className="insight-row__actions">
                      <Link to={post.service.path} className="btn btn-outline btn-sm">Related: {post.service.label} <FiArrowRight size={14} /></Link>
                      <Link to="/contact" className="btn-text">Ask us about this <FiArrowRight size={14} /></Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          <aside className="insights-aside" aria-label="Topics">
            <Reveal className="aside-box">
              <h2 className="aside-box__title">Topics</h2>
              <ul className="topic-list" role="list">
                {TOPICS.map(t => {
                  const count = t === 'All' ? POSTS.length : POSTS.filter(p => p.category === t).length;
                  return (
                    <li key={t}>
                      <button type="button" className={`topic-btn${topic === t ? ' is-active' : ''}`} aria-pressed={topic === t} onClick={() => setTopic(t)}>
                        <span>{t}</span>
                        <span className="topic-btn__count">{count}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
            <Reveal className="aside-box aside-box--cta" delay={0.1}>
              <h2 className="aside-box__title">Have a question?</h2>
              <p>Not sure which system fits your organisation? Ask us — the first consultation is free.</p>
              <Link to="/contact" className="btn-arrow btn-arrow--sm">
                <span className="btn-arrow__label">Talk to us</span>
                <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={16} /></span>
              </Link>
            </Reveal>
          </aside>
        </div>
      </section>

      <CtaBand />
      <Contact />
    </motion.div>
  );
}
