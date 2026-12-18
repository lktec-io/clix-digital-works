import { motion } from 'framer-motion';
import Hero from '../sections/Hero';
import Services from '../sections/Services';
import Solutions from '../sections/Solutions';
import WhyChooseUs from '../sections/WhyChooseUs';
import TechStack from '../sections/TechStack';
import Portfolio from '../sections/Portfolio';
import Process from '../sections/Process';
import Testimonials from '../sections/Testimonials';
import BlogPreview from '../sections/BlogPreview';
import Contact from '../sections/Contact';
import CtaBand from '../components/CtaBand';
import SEO from '../components/SEO';
import { buildBreadcrumbs } from '../utils/seo';

const BREADCRUMB_SCHEMA = buildBreadcrumbs([
  { name: 'Home', path: '/' },
]);

/* Rhythm: dark hero → light services → dark work → light industries →
   dark capabilities → light "why" → dark process → light reviews →
   dark articles → CTA → light contact. Light and dark alternate so each
   section reads as its own chapter. */
export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <SEO
        title="Software &amp; App Development, Tanzania"
        description="Tanzania's leading software engineering company. We build custom software, websites, mobile apps, AI systems, ERP platforms, and cybersecurity solutions for organizations across Tanzania and East Africa."
        canonical="/"
        schema={BREADCRUMB_SCHEMA}
      />
      <Hero />
      <Services compact />
      <Portfolio compact />
      <Solutions />
      <TechStack />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <BlogPreview />
      <CtaBand />
      <Contact />
    </motion.div>
  );
}
