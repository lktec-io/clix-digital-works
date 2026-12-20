import { FiGlobe, FiTrendingUp, FiCpu, FiShield } from 'react-icons/fi';

/* Insight articles — carried over unchanged from the previous site.
   Only summaries exist; there are no full article pages yet, so cards link
   to the article's entry on /blog (by `slug`), never to a page that does
   not exist. */
export const POSTS = [
  {
    id: 1,
    slug: 'professional-website',
    Icon: FiGlobe,
    category: 'Digital Business',
    title: 'Why Every Business Needs a Professional Website in 2025',
    excerpt: 'In today\'s digital-first world, your website is your most powerful marketing tool. Discover why businesses without websites are losing customers daily.',
    readTime: '5 min read',
    date: 'June 2025',
    service: { label: 'Website Development', path: '/services#website-development' },
  },
  {
    id: 2,
    slug: 'accounting-software-smes',
    Icon: FiTrendingUp,
    category: 'Finance & Software',
    title: 'The Real Benefits of Accounting Software for SMEs',
    excerpt: 'Manual bookkeeping is costing your business more than you think. Learn how automated accounting software transforms financial management.',
    readTime: '6 min read',
    date: 'May 2025',
    service: { label: 'Accounting Systems', path: '/services#accounting-systems' },
  },
  {
    id: 3,
    slug: 'ai-where-to-start',
    Icon: FiCpu,
    category: 'Artificial Intelligence',
    title: 'AI for Modern Businesses: Where to Start',
    excerpt: 'Artificial intelligence is no longer reserved for tech giants. Here\'s how small and medium businesses can leverage AI to automate, optimize, and grow.',
    readTime: '8 min read',
    date: 'May 2025',
    service: { label: 'AI Solutions', path: '/services#ai-solutions' },
  },
  {
    id: 4,
    slug: 'cybersecurity-tips',
    Icon: FiShield,
    category: 'Cybersecurity',
    title: 'Cybersecurity Tips Every SME Must Know in 2025',
    excerpt: 'Cybercriminals are increasingly targeting small businesses. These actionable security tips will protect your business data and your reputation.',
    readTime: '7 min read',
    date: 'April 2025',
    service: { label: 'Cybersecurity', path: '/services#cybersecurity' },
  },
];
