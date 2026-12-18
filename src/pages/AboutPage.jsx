import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTarget, FiEye, FiHeart, FiMapPin, FiCalendar, FiMessageCircle } from 'react-icons/fi';
import Mindset from '../sections/Mindset';
import Process from '../sections/Process';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import TeamPhoto from '../components/TeamPhoto';
import SEO from '../components/SEO';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import COMPANY from '../config/company';
import { TEAM } from '../data/team';
import { buildBreadcrumbs } from '../utils/seo';
import '../styles/about.css';

const VALUES = [
  { icon: FiTarget, title: 'Excellence', desc: 'We set and maintain the highest standards in everything we build.' },
  { icon: FiHeart, title: 'Client Success', desc: 'Your growth is our success. We measure ourselves by your outcomes.' },
  { icon: FiEye, title: 'Transparency', desc: 'We communicate openly about timelines, costs, and challenges.' },
];

/* Facts already stated elsewhere (company.js and the site schema). */
const FACTS = [
  { Icon: FiCalendar, label: 'Founded', value: String(COMPANY.founded) },
  { Icon: FiMapPin, label: 'Based in', value: COMPANY.address.full },
  { Icon: FiMessageCircle, label: 'We work in', value: 'English & Swahili' },
];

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

/* One portrait per person for the hero collage (the team list repeats
   people who hold more than one role). */
const COLLAGE = ['founder-ceo', 'project-manager-qa', 'mobile-engineer']
  .map(id => TEAM.find(m => m.id === id))
  .filter(Boolean);

function TeamCollage() {
  return (
    <div className="about-collage">
      {COLLAGE.map((m, i) => (
        <motion.figure
          key={m.id}
          className={`about-collage__item about-collage__item--${i + 1}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <TeamPhoto src={m.image} name={m.name} role={m.role} />
          <figcaption>
            <strong>{m.name}</strong>
            <span>{m.role}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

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
        crumb="About"
        eyebrow="About Clix Digital Works"
        title={<>Building Tanzania's <span className="gradient-text">digital future</span></>}
        subtitle="We are a team of engineers, designers and digital builders committed to helping organisations across Tanzania put technology to work."
        actions={(
          <>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Work With Us <FiArrowRight size={18} />
            </Link>
            <a href="#team" className="btn btn-outline btn-lg">Meet the team</a>
          </>
        )}
        aside={<TeamCollage />}
      />

      {/* Story */}
      <section className="section section--light section--white" aria-labelledby="story-heading">
        <div className="container">
          <div className="about-story">
            <Reveal className="about-story__copy">
              <span className="section-label">Our story</span>
              <h2 id="story-heading" className="section-title">
                From Mbeya to <span>the digital world</span>
              </h2>
              <p>
                Clix Digital Works was founded with a clear mission: to bring world-class software
                engineering to organizations in Tanzania that deserve better digital tools — schools,
                hospitals, churches, businesses, and government institutions.
              </p>
              <p>
                Based in Mbeya — the gateway city of Southern Tanzania — we understand the unique
                challenges and opportunities of our local market. We combine global software
                engineering standards with deep local knowledge to deliver solutions that actually
                work for our clients.
              </p>

              <dl className="about-facts">
                {FACTS.map(({ Icon, label, value }) => (
                  <div key={label} className="about-fact">
                    <Icon size={16} aria-hidden="true" />
                    <dt className="meta-mono">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <RevealGroup className="about-values" stagger={0.1}>
              <RevealItem as="p" className="about-values__label meta-mono">What we stand for</RevealItem>
              {VALUES.map((v, i) => (
                <RevealItem key={v.title} className="value-card">
                  <span className="value-card__num meta-mono" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <span className="icon-tile"><v.icon size={18} aria-hidden="true" /></span>
                  <div>
                    <h3 className="value-card__title">{v.title}</h3>
                    <p className="value-card__desc">{v.desc}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* The mindset comes before the people: what we believe, then who holds it. */}
      <Mindset />

      {/* Team */}
      <section className="section section--light" id="team" aria-labelledby="team-heading">
        <div className="container">
          <div className="section-head-split">
            <Reveal>
              <span className="section-label">The team</span>
              <h2 id="team-heading" className="section-title">The people <span>behind the code</span></h2>
            </Reveal>
            <Reveal className="section-head-split__aside" delay={0.1}>
              <p className="section-subtitle">
                Engineers and designers dedicated to your success. You work directly with the people
                who design, build and support your system.
              </p>
            </Reveal>
          </div>

          <RevealGroup className="team-grid" stagger={0.08}>
            {TEAM.map(member => (
              /* id, not name: the same person holds several roles. */
              <RevealItem key={member.id} as="article" className="team-card">
                <div className="team-card__photo">
                  <TeamPhoto src={member.image} name={member.name} role={member.role} />
                </div>
                <div className="team-card__body">
                  <span className="team-card__role meta-mono">{member.role}</span>
                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__bio">{member.bio}</p>
                  <ul className="team-card__skills" aria-label={`${member.name} — focus areas`}>
                    {member.skills.map(s => <li key={s} className="chip">{s}</li>)}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <Process />
      <Testimonials />
      <CtaBand />
      <Contact />
    </motion.div>
  );
}
