import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiCheck, FiAlertCircle, FiTool,
  FiBook, FiUsers, FiActivity, FiCreditCard,
  FiBriefcase, FiGlobe, FiFlag, FiTruck,
} from 'react-icons/fi';
import { Reveal } from '../components/Reveal';
import { EASE } from '../utils/motion';
import '../styles/solutions.css';

const SOLUTIONS = [
  {
    id: 'schools',
    Icon: FiBook,
    title: 'Schools & Universities',
    tagline: 'Smart Education Management',
    problem: 'Manual enrollment, scattered records, inefficient communication between staff, students, and parents.',
    solution: 'A complete school management system with student enrollment, grades tracking, attendance, fee management, and parent portals.',
    features: ['Student Information System', 'Online Fee Payment', 'Timetable Management', 'Parent Communication Portal', 'Exam & Results Management', 'Library System'],
  },
  {
    id: 'churches',
    Icon: FiUsers,
    title: 'Churches & Religious Orgs',
    tagline: 'Digital Ministry Management',
    problem: 'Poor member tracking, disorganized tithe/offering records, no communication system for congregation.',
    solution: 'A church management system for member registration, contribution tracking, event scheduling, and digital communication.',
    features: ['Member Registry', 'Tithe & Offering Tracking', 'Event Management', 'Group & Cell Management', 'SMS/Email Broadcasts', 'Financial Reports'],
  },
  {
    id: 'hospitals',
    Icon: FiActivity,
    title: 'Hospitals & Clinics',
    tagline: 'Healthcare Information Systems',
    problem: 'Paper-based patient records, appointment chaos, billing errors, and no inventory control for medical supplies.',
    solution: 'An integrated hospital management platform covering patient records, appointments, billing, pharmacy, and lab management.',
    features: ['Electronic Patient Records', 'Appointment Booking', 'Pharmacy Management', 'Lab Result System', 'Billing & Insurance', 'Doctor Dashboard'],
  },
  {
    id: 'saccos',
    Icon: FiCreditCard,
    title: 'SACCOs & MFIs',
    tagline: 'Financial Cooperative Systems',
    problem: 'Slow loan processing, manual savings records, no mobile access, difficult reporting for regulators.',
    solution: 'A full-featured SACCO management system with member savings, loans, shares, dividend computation, and regulatory reports.',
    features: ['Member Management', 'Savings & Deposits', 'Loan Processing', 'Share Capital', 'Dividend Computation', 'Regulatory Reporting'],
  },
  {
    id: 'businesses',
    Icon: FiBriefcase,
    title: 'Businesses & Enterprises',
    tagline: 'End-to-End Business Software',
    problem: 'Fragmented tools, no real-time data, poor inventory control, and disconnected departments.',
    solution: 'Custom ERP systems, POS solutions, and business automation tools that connect every part of your operation.',
    features: ['Inventory Management', 'POS System', 'HR & Payroll', 'CRM', 'Financial Accounting', 'Business Analytics'],
  },
  {
    id: 'ngos',
    Icon: FiGlobe,
    title: 'NGOs & Non-Profits',
    tagline: 'Impact Management Systems',
    problem: 'Difficulty tracking project impact, donor management, beneficiary records, and grant reporting.',
    solution: 'NGO management software for donor tracking, beneficiary management, project monitoring, and automated impact reports.',
    features: ['Donor Management', 'Project Tracking', 'Beneficiary Database', 'Grant Management', 'Impact Reporting', 'Volunteer Management'],
  },
  {
    id: 'government',
    Icon: FiFlag,
    title: 'Government Institutions',
    tagline: 'Digital Government Solutions',
    problem: 'Paper-based processes, citizen service delays, lack of transparency, and poor inter-department communication.',
    solution: 'E-government platforms, digital service portals, document management systems, and citizen engagement tools.',
    features: ['Citizen Service Portal', 'Document Management', 'Service Request Tracking', 'Inter-dept Communication', 'Public Records', 'Reporting & Analytics'],
  },
  {
    id: 'logistics',
    Icon: FiTruck,
    title: 'Logistics Companies',
    tagline: 'Smart Logistics Platforms',
    problem: 'No real-time tracking, manual dispatch, poor route optimization, and difficult customer updates.',
    solution: 'Fleet management, shipment tracking, route optimization, and customer notification systems for logistics businesses.',
    features: ['Fleet Tracking (GPS)', 'Shipment Management', 'Route Optimization', 'Customer Notifications', 'Driver Management', 'Delivery Analytics'],
  },
];

export default function Solutions() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);
  const active = SOLUTIONS[activeIndex];

  /* WAI-ARIA tabs pattern: arrows move between tabs, Home/End jump. */
  const onKeyDown = (e) => {
    const last = SOLUTIONS.length - 1;
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1;
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = last;
    if (next === null) return;
    e.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section section--light section--white solutions-section" id="solutions">
      <div className="container">
        <div className="section-head-split">
          <Reveal>
            <span className="section-label">Industry solutions</span>
            <h2 className="section-title">
              Built for <span>the way your sector works</span>
            </h2>
          </Reveal>
          <Reveal className="section-head-split__aside" delay={0.1}>
            <p className="section-subtitle">
              Every sector has its own paperwork, rules and customers. We start from the
              problems you already have and build the system that removes them.
            </p>
          </Reveal>
        </div>

        <Reveal className="sol-layout">
          <div className="sol-tabs" role="tablist" aria-label="Industry solutions" aria-orientation="vertical">
            {SOLUTIONS.map((sol, i) => {
              const selected = i === activeIndex;
              return (
                <button
                  key={sol.id}
                  ref={el => { tabRefs.current[i] = el; }}
                  type="button"
                  id={`tab-${sol.id}`}
                  className={`sol-tab${selected ? ' is-active' : ''}`}
                  onClick={() => setActiveIndex(i)}
                  onKeyDown={onKeyDown}
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`panel-${sol.id}`}
                  tabIndex={selected ? 0 : -1}
                >
                  {selected && (
                    <motion.span className="sol-tab__bg" layoutId="solTabBg" transition={{ duration: 0.4, ease: EASE }} />
                  )}
                  <span className="sol-tab__icon" aria-hidden="true"><sol.Icon size={17} /></span>
                  <span className="sol-tab__title">{sol.title}</span>
                  <FiArrowRight className="sol-tab__arrow" size={15} aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="sol-panel-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="sol-panel"
                id={`panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${active.id}`}
                tabIndex={0}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <div className="sol-panel__head">
                  <span className="icon-tile sol-panel__icon"><active.Icon size={22} aria-hidden="true" /></span>
                  <div>
                    <span className="sol-panel__tagline meta-mono">{active.tagline}</span>
                    <h3 className="sol-panel__title">{active.title}</h3>
                  </div>
                </div>

                <div className="sol-panel__story">
                  <div className="sol-story sol-story--problem">
                    <span className="sol-story__label"><FiAlertCircle size={14} aria-hidden="true" /> The challenge</span>
                    <p>{active.problem}</p>
                  </div>
                  <div className="sol-story sol-story--solution">
                    <span className="sol-story__label"><FiTool size={14} aria-hidden="true" /> What we build</span>
                    <p>{active.solution}</p>
                  </div>
                </div>

                <div className="sol-panel__features">
                  <span className="sol-features__label meta-mono">Key features</span>
                  <ul>
                    {active.features.map((f, i) => (
                      <motion.li
                        key={f}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.12 + i * 0.04 }}
                      >
                        <FiCheck size={14} aria-hidden="true" /> {f}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="sol-panel__foot">
                  <Link to="/contact" className="btn btn-primary">
                    Get This Solution <FiArrowRight size={16} />
                  </Link>
                  <Link to="/portfolio" className="btn btn-outline">
                    See our work
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
