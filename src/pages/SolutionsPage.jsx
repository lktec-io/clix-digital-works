import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiBook, FiUsers, FiActivity, FiCreditCard, FiBriefcase, FiGlobe, FiFlag, FiTruck } from 'react-icons/fi';
import Solutions from '../sections/Solutions';
import TechStack from '../sections/TechStack';
import Contact from '../sections/Contact';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import SEO from '../components/SEO';
import { buildBreadcrumbs, buildFAQ } from '../utils/seo';

const BREADCRUMB_SCHEMA = buildBreadcrumbs([
  { name: 'Home',      path: '/' },
  { name: 'Solutions', path: '/solutions' },
]);

const FAQ_SCHEMA = buildFAQ([
  {
    q: 'Do you build school management systems in Tanzania?',
    a: 'Yes. We build full school management systems including student enrollment, fee management, exam results, attendance tracking, timetable management, and parent communication portals — tailored for Tanzanian schools and universities.',
  },
  {
    q: 'Can you build a church management system for our congregation?',
    a: 'Yes. Our church management system covers member registration, tithe and offering tracking, event management, group management, SMS/email broadcasts to the congregation, and detailed financial reports.',
  },
  {
    q: 'Do you develop hospital and clinic management software?',
    a: 'Yes. We build integrated hospital information systems that include electronic patient records, appointment booking, pharmacy management, lab result tracking, billing, and doctor dashboards.',
  },
  {
    q: 'Do you build SACCO and microfinance management systems?',
    a: 'Yes. Our SACCO management platform handles member savings, loans, shares, dividend computation, regulatory reporting, and mobile access — built to Tanzania\'s cooperative regulations.',
  },
  {
    q: 'Can you build an NGO donor and beneficiary management system?',
    a: 'Yes. We build NGO management software for donor tracking, beneficiary databases, project monitoring, grant management, impact reporting, and volunteer management.',
  },
]);

const PAGE_SCHEMA = [BREADCRUMB_SCHEMA, FAQ_SCHEMA];

const SECTORS = [
  { Icon: FiBook, label: 'Schools & universities' },
  { Icon: FiUsers, label: 'Churches' },
  { Icon: FiActivity, label: 'Hospitals & clinics' },
  { Icon: FiCreditCard, label: 'SACCOs & MFIs' },
  { Icon: FiBriefcase, label: 'Businesses' },
  { Icon: FiGlobe, label: 'NGOs' },
  { Icon: FiFlag, label: 'Government' },
  { Icon: FiTruck, label: 'Logistics' },
];

export default function SolutionsPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <SEO
        title="Industry Software Solutions for Tanzania"
        description="Custom software solutions for schools, hospitals, churches, SACCOs, NGOs, government institutions, logistics companies, and businesses across Tanzania. Built to solve real sector challenges."
        canonical="/solutions"
        schema={PAGE_SCHEMA}
      />

      <PageHero
        crumb="Solutions"
        eyebrow="Industry solutions"
        title={<>Solutions built for <span className="gradient-text">your sector</span></>}
        subtitle="Every industry has its own records, rules and customers. We start from the challenges you already face and build the system that removes them."
        actions={(
          <Link to="/contact" className="btn btn-primary btn-lg">
            Find Your Solution <FiArrowRight size={18} />
          </Link>
        )}
        aside={(
          <div className="facts-panel">
            <div className="facts-panel__head"><span>Sectors we build for</span><span>08</span></div>
            <ul className="sector-grid">
              {SECTORS.map(({ Icon, label }) => (
                <li key={label}><span className="icon-tile"><Icon size={16} aria-hidden="true" /></span>{label}</li>
              ))}
            </ul>
          </div>
        )}
      />

      <Solutions />
      <TechStack />
      <CtaBand />
      <Contact />
    </motion.div>
  );
}
