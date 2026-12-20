import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiArrowRight, FiMapPin, FiCalendar, FiMessageCircle, FiUsers } from 'react-icons/fi';
import Mindset from '../sections/Mindset';
import Process from '../sections/Process';
import Testimonials from '../sections/Testimonials';
import WhyChooseUs from '../sections/WhyChooseUs';
import Contact from '../sections/Contact';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import SEO from '../components/SEO';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import COMPANY from '../config/company';
import { TEAM } from '../data/team';
import { STORY, PILLARS, VALUES } from '../data/company-profile';
import { buildBreadcrumbs } from '../utils/seo';
import '../styles/aboutintro.css';
import '../styles/about.css';

const PAGE_SCHEMA = [
  buildBreadcrumbs([
    { name: 'Home',     path: '/' },
    { name: 'About Us', path: '/about' },
  ]),
  {
    '@context': 'https://schema.org',
    '@type':    'AboutPage',
    name:       'About Clix Digital Works',
    url:        'https://clixworks.co.tz/about',
    description: 'Meet the passionate team of engineers, designers, and innovators behind Clix Digital Works, based in Mbeya, Tanzania.',
    mainEntity: {
      '@type':       'Organization',
      '@id':         'https://clixworks.co.tz/#organization',
      name:          'Clix Digital Works',
      foundingDate:  '2024',
      foundingLocation: {
        '@type':          'Place',
        name:             'Mbeya, Tanzania',
        addressCountry:   'TZ',
      },
      member: TEAM.map(m => ({
        '@type':       'OrganizationMember',
        member: {
          '@type': 'Person',
          name:    m.name,
          jobTitle: m.role,
        },
      })),
    },
  },
];

/* One entry per person, all of their roles together (the team list repeats
   people who hold more than one role). Text only — no photography here. */
const PEOPLE = Object.values(
  TEAM.reduce((acc, m) => {
    (acc[m.name] ||= { name: m.name, roles: [] }).roles.push(m.role);
    return acc;
  }, {})
);

const initials = name => name.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();

export default function AboutPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <SEO
        title="About Us — Our Team &amp; Story"
        description="Meet the team behind Clix Digital Works — engineers, designers, and innovators based in Mbeya, Tanzania, committed to building world-class digital products for Africa."
        canonical="/about"
        schema={PAGE_SCHEMA}
      />

      <PageHero
        crumbs={[{ label: 'About Us' }]}
        eyebrow="About Clix Digital Works"
        title={<>Building Tanzania's <span className="gradient-text">digital future</span></>}
        subtitle="We are a team of engineers, designers and digital builders committed to helping organisations across Tanzania put technology to work."
        actions={(
          <>
            <Link to="/contact" className="btn-arrow">
              <span className="btn-arrow__label">Work With Us</span>
              <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={18} /></span>
            </Link>
            <Link to="/team" className="btn btn-outline btn-lg">Meet our team <FiArrowRight size={16} /></Link>
          </>
        )}
      />

      {/* Who we are */}
      <section className="section section--light section--white" aria-labelledby="who-title">
        <div className="container">
          <Reveal className="page-intro">
            <span className="section-label">Who we are</span>
            <h2 id="who-title" className="section-title">From Mbeya to <span>the digital world</span></h2>
            {STORY.map(p => <p key={p.slice(0, 24)}>{p}</p>)}
          </Reveal>

          <Reveal className="about-chips" delay={0.1}>
            <span><FiCalendar size={15} aria-hidden="true" /> Founded {COMPANY.founded}</span>
            <span><FiMapPin size={15} aria-hidden="true" /> {COMPANY.address.full}</span>
            <span><FiMessageCircle size={15} aria-hidden="true" /> English &amp; Swahili</span>
          </Reveal>

          {/* Vision · Mission · Motto */}
          <RevealGroup className="pillars" stagger={0.1}>
            {PILLARS.map(p => (
              <RevealItem key={p.title} as="article" className="pillar" whileHover={{ y: -4 }}>
                <span className="pillar__icon" aria-hidden="true"><p.Icon size={22} /></span>
                <h3 className="pillar__title">{p.title}</h3>
                <p className="pillar__text">{p.text}</p>
                <span className="pillar__corner" aria-hidden="true" />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Core values */}
      <section className="section section--light values" aria-labelledby="values-title">
        <div className="bg-grid" aria-hidden="true" />
        <div className="container">
          <Reveal className="page-intro values__intro">
            <span className="section-label">Core values</span>
            <h2 id="values-title" className="section-title">What we <span>stand for</span></h2>
            <p>Six principles guide how we design, build and support every system — and how we work with the people who use it.</p>
          </Reveal>
          <RevealGroup className="values-grid" stagger={0.07}>
            {VALUES.map(v => (
              <RevealItem key={v.title} as="article" className="value-tile">
                <span className="value-tile__icon" aria-hidden="true"><v.Icon size={24} /></span>
                <h3 className="value-tile__title">{v.title}</h3>
                <p className="value-tile__text">{v.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <WhyChooseUs />

      {/* The people — names and roles; portraits live on /team. */}
      <section className="section section--ink team-teaser" aria-labelledby="teaser-title">
        <div className="container">
          <div className="section-head-split">
            <Reveal>
              <span className="section-label">Our team</span>
              <h2 id="teaser-title" className="section-title">The people <span className="gradient-text">behind the code</span></h2>
            </Reveal>
            <Reveal className="section-head-split__aside" delay={0.1}>
              <p className="section-subtitle">
                Engineers and designers dedicated to your success. You work directly with the people
                who design, build and support your system.
              </p>
              <Link to="/team" className="btn-text"><FiUsers size={15} aria-hidden="true" /> Meet the full team <FiArrowRight size={15} /></Link>
            </Reveal>
          </div>
          <RevealGroup as="ul" className="people" stagger={0.08}>
            {PEOPLE.map(p => (
              <RevealItem as="li" key={p.name} className="person">
                <span className="person__mono" aria-hidden="true">{initials(p.name)}</span>
                <span className="person__name">{p.name}</span>
                <span className="person__roles">{p.roles.join(' · ')}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Mindset />
      <Process />
      <Testimonials />
      <CtaBand />
      <Contact />
    </motion.div>
  );
}
