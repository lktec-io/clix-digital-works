import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import Contact from '../sections/Contact';
import PageHero from '../components/PageHero';
import CtaBand from '../components/CtaBand';
import TeamPhoto from '../components/TeamPhoto';
import SEO from '../components/SEO';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import { TEAM } from '../data/team';
import { buildBreadcrumbs } from '../utils/seo';
import '../styles/team.css';

const PAGE_SCHEMA = [
  buildBreadcrumbs([
    { name: 'Home',     path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Team', path: '/team' },
  ]),
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Clix Digital Works team',
    itemListElement: TEAM.map((m, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@type': 'Person', name: m.name, jobTitle: m.role, worksFor: { '@id': 'https://clixworks.co.tz/#organization' } },
    })),
  },
];

/** /team — the people behind Clix, one card per role (existing team data). */
export default function TeamPage() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
      <SEO
        title="Our Team — Engineers &amp; Designers in Mbeya"
        description="Meet the Clix Digital Works team — the engineers and designers in Mbeya, Tanzania who design, build and support your software."
        canonical="/team"
        schema={PAGE_SCHEMA}
      />

      <PageHero
        crumbs={[{ label: 'About Us', path: '/about' }, { label: 'Our Team' }]}
        eyebrow="Our team"
        title={<>The people <span className="gradient-text">behind the code</span></>}
        subtitle="Engineers and designers dedicated to your success. You work directly with the people who design, build and support your system."
      />

      <section className="section section--light" aria-label="Team members">
        <div className="container">
          <RevealGroup className="team-grid" stagger={0.08}>
            {TEAM.map(member => (
              /* id, not name: the same person holds several roles. */
              <RevealItem key={member.id} as="article" className="team-card">
                <div className="team-card__photo">
                  <TeamPhoto src={member.image} name={member.name} role={member.role} />
                </div>
                <div className="team-card__body">
                  <span className="team-card__role meta-mono">{member.role}</span>
                  <h2 className="team-card__name">{member.name}</h2>
                  <p className="team-card__bio">{member.bio}</p>
                  <ul className="team-card__skills" aria-label={`${member.name} — focus areas`}>
                    {member.skills.map(s => <li key={s} className="chip">{s}</li>)}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="team-join">
            <div>
              <h2 className="team-join__title">Work with this team</h2>
              <p>Tell us how your organisation works today. We will reply within 24 hours with a free consultation.</p>
            </div>
            <Link to="/contact" className="btn-arrow">
              <span className="btn-arrow__label">Start a Project</span>
              <span className="btn-arrow__tile" aria-hidden="true"><FiArrowUpRight size={18} /></span>
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
      <Contact />
    </motion.div>
  );
}
