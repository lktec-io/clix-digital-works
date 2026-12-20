import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import Portfolio from '../sections/Portfolio';
import WhyChooseUs from '../sections/WhyChooseUs';
import Contact from '../sections/Contact';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import SEO from '../components/SEO';
import { buildBreadcrumbs } from '../utils/seo';

const PAGE_SCHEMA = buildBreadcrumbs([
  { name: 'Home',      path: '/' },
  { name: 'Portfolio', path: '/portfolio' },
]);

export default function PortfolioPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <SEO
        title="Our Projects &amp; Case Studies"
        description="View our showcase of custom websites, mobile apps, management systems, and digital solutions built for clients across Tanzania and East Africa. Real projects, real impact."
        canonical="/portfolio"
        schema={PAGE_SCHEMA}
      />

      <PageHero
        crumbs={[{ label: 'Portfolio' }]}
        eyebrow="Products & portfolio"
        title={<>Projects we're <span className="gradient-text">proud of</span></>}
        subtitle="The systems, websites and digital solutions we have built for organisations across Tanzania — the problem each one solved, and what it changed."
        actions={(
          <Link to="/contact" className="btn-arrow">
            <span className="btn-arrow__label">Start Your Project</span>
            <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={18} /></span>
          </Link>
        )}
      />

      <Portfolio />
      <WhyChooseUs />
      <CtaBand title="Want a system like these for your organisation?" />
      <Contact />
    </motion.div>
  );
}
