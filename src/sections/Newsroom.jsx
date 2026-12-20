import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiClock } from 'react-icons/fi';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import PostCover from '../components/PostCover';
import { POSTS } from '../data/posts';
import '../styles/insights.css';

/** Home: title and action on the left, the latest insights on the right. */
export default function Newsroom() {
  return (
    <section className="section section--ink newsroom" aria-labelledby="newsroom-title">
      <div className="container newsroom__grid">
        <Reveal className="newsroom__intro">
          <span className="section-label">Insights</span>
          <h2 id="newsroom-title" className="section-title">Practical guides for <span className="gradient-text">growing organisations</span></h2>
          <p className="section-subtitle">
            Plain-language articles on websites, business software, security and automation —
            written for owners and managers, not engineers.
          </p>
          <Link to="/blog" className="btn-arrow btn-arrow--sm">
            <span className="btn-arrow__label">All insights</span>
            <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={16} /></span>
          </Link>
        </Reveal>

        <RevealGroup className="newsroom__cards" stagger={0.1}>
          {POSTS.slice(0, 3).map(post => (
            <RevealItem as="article" key={post.slug} className="news-card">
              <Link to={`/blog#${post.slug}`} className="news-card__link">
                <PostCover post={post} />
                <span className="news-card__body">
                  <span className="news-card__title">{post.title}</span>
                  <span className="news-card__meta">
                    {post.date} <span aria-hidden="true">·</span> <FiClock size={12} aria-hidden="true" /> {post.readTime}
                  </span>
                </span>
                <span className="news-card__corner" aria-hidden="true" />
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
