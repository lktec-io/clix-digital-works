import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiClock, FiGlobe, FiTrendingUp, FiCpu, FiShield } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import '../styles/blog.css';

const POSTS = [
  {
    id: 1,
    Icon: FiGlobe,
    category: 'Digital Business',
    title: 'Why Every Business Needs a Professional Website in 2025',
    excerpt: 'In today\'s digital-first world, your website is your most powerful marketing tool. Discover why businesses without websites are losing customers daily.',
    readTime: '5 min read',
    date: 'June 2025',
    featured: true,
  },
  {
    id: 2,
    Icon: FiTrendingUp,
    category: 'Finance & Software',
    title: 'The Real Benefits of Accounting Software for SMEs',
    excerpt: 'Manual bookkeeping is costing your business more than you think. Learn how automated accounting software transforms financial management.',
    readTime: '6 min read',
    date: 'May 2025',
  },
  {
    id: 3,
    Icon: FiCpu,
    category: 'Artificial Intelligence',
    title: 'AI for Modern Businesses: Where to Start',
    excerpt: 'Artificial intelligence is no longer reserved for tech giants. Here\'s how small and medium businesses can leverage AI to automate, optimize, and grow.',
    readTime: '8 min read',
    date: 'May 2025',
  },
  {
    id: 4,
    Icon: FiShield,
    category: 'Cybersecurity',
    title: 'Cybersecurity Tips Every SME Must Know in 2025',
    excerpt: 'Cybercriminals are increasingly targeting small businesses. These actionable security tips will protect your business data and your reputation.',
    readTime: '7 min read',
    date: 'April 2025',
  },
];

export default function BlogPreview({ showHeader = true }) {
  const [featured, ...rest] = POSTS;

  return (
    <section className="section blog-section" id="blog">
      <div className="container">
        {showHeader && (
          <div className="section-head-split">
            <Reveal>
              <span className="section-label">Knowledge hub</span>
              <h2 className="section-title">
                Practical guides for <span>growing organisations</span>
              </h2>
            </Reveal>
            <Reveal className="section-head-split__aside" delay={0.1}>
              <p className="section-subtitle">
                Plain-language articles on websites, business software, security and automation —
                written for owners and managers, not engineers.
              </p>
            </Reveal>
          </div>
        )}

        <div className="blog-layout">
          <Reveal as="article" className="blog-featured">
            <Link to="/blog" className="blog-featured__link" aria-label={`Read: ${featured.title}`}>
              <div className="blog-cover" aria-hidden="true">
                <div className="blog-cover__grid" />
                <span className="blog-cover__icon"><featured.Icon size={34} /></span>
                <span className="blog-cover__cat meta-mono">{featured.category}</span>
              </div>
              <div className="blog-featured__body">
                <div className="blog-meta">
                  <span><FiClock size={12} aria-hidden="true" /> {featured.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featured.date}</span>
                </div>
                <h3 className="blog-featured__title">{featured.title}</h3>
                <p className="blog-excerpt">{featured.excerpt}</p>
                <span className="btn-text">Read article <FiArrowRight size={15} aria-hidden="true" /></span>
              </div>
            </Link>
          </Reveal>

          <RevealGroup as="div" className="blog-list" stagger={0.08}>
            {rest.map(post => (
              <RevealItem as="article" key={post.id} className="blog-card">
                <Link to="/blog" className="blog-card__link" aria-label={`Read: ${post.title}`}>
                  <span className="icon-tile blog-card__icon" aria-hidden="true"><post.Icon size={18} /></span>
                  <div className="blog-card__content">
                    <div className="blog-meta small">
                      <span className="blog-meta__cat">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="blog-card__title">{post.title}</h3>
                    <p className="blog-card__excerpt">{post.excerpt}</p>
                  </div>
                  <FiArrowUpRight className="blog-card__arrow" size={18} aria-hidden="true" />
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
