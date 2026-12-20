import { motion } from 'framer-motion';
import Hero from '../sections/Hero';
import ServicesShowcase from '../sections/ServicesShowcase';
import AboutIntro from '../sections/AboutIntro';
import SectorGrid from '../sections/SectorGrid';
import WorkDeck from '../sections/WorkDeck';
import Newsroom from '../sections/Newsroom';
import WhyChooseUs from '../sections/WhyChooseUs';
import Mindset from '../sections/Mindset';
import Contact from '../sections/Contact';
import CtaBand from '../components/CtaBand';
import SEO from '../components/SEO';
import { buildBreadcrumbs } from '../utils/seo';

const BREADCRUMB_SCHEMA = buildBreadcrumbs([
  { name: 'Home', path: '/' },
]);

/* Home, in the reference's order: hero slider → services carousel panel →
   who we are → sector solutions → selected work → insights → why Clix →
   video stories → call to action → contact. Navy and light bands alternate
   so each section reads as its own chapter. */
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
      <ServicesShowcase />
      <AboutIntro />
      <SectorGrid />
      <WorkDeck />
      <Newsroom />
      <WhyChooseUs />
      <Mindset />
      <CtaBand />
      <Contact />
    </motion.div>
  );
}
