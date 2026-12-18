import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiAward, FiCpu, FiHeadphones, FiTrendingUp, FiShield, FiTarget,
  FiGitBranch, FiMapPin, FiLifeBuoy, FiActivity, FiArrowRight,
} from 'react-icons/fi';
import TeamPhoto from '../components/TeamPhoto';
import { Reveal, RevealGroup, RevealItem } from '../components/Reveal';
import { EASE } from '../utils/motion';
import { TEAM } from '../data/team';
import '../styles/whychooseus.css';

const REASONS = [
  {
    icon: FiAward,
    title: 'Expert Software Engineering',
    description: 'Our engineers have built systems that organizations depend on daily, and they apply that same standard to every project — large or small.',
  },
  {
    icon: FiCpu,
    title: 'Built to Last',
    description: 'We build on current, well-supported foundations, so your system stays fast today and can still be extended in five years.',
  },
  {
    icon: FiHeadphones,
    title: 'Reliable 24/7 Support',
    description: 'Our dedicated support team is available around the clock to ensure your systems run smoothly without interruption.',
  },
  {
    icon: FiTrendingUp,
    title: 'Scalable Systems',
    description: 'Every solution we build is designed to grow with your organization — from startup to enterprise scale.',
  },
  {
    icon: FiShield,
    title: 'Cybersecurity First',
    description: 'Security is built into every layer of our solutions. We protect your data, users, and reputation from digital threats.',
  },
  {
    icon: FiTarget,
    title: 'Business-Driven Solutions',
    description: 'We focus on your business outcomes, not just technical deliverables. Every line of code serves a business purpose.',
  },
];

/* Commitments restate promises made elsewhere on the site (services,
   support, location) — not claims about results. */
const COMMITMENTS = [
  { icon: FiGitBranch, label: 'Full source code handover' },
  { icon: FiLifeBuoy, label: '24/7 support · WhatsApp line' },
  { icon: FiActivity, label: 'Monitoring & maintenance' },
  { icon: FiMapPin, label: 'Built in Mbeya, Tanzania' },
];

const FOUNDER = TEAM.find(m => m.id === 'founder-ceo');

export default function WhyChooseUs() {
  return (
    <section className="section section--light why-section" id="why">
      <div className="container">
        <div className="why-layout">
          {FOUNDER && (
            <motion.figure
              className="why-founder"
              initial={{ opacity: 0, clipPath: 'inset(12% 0 0 0 round 8px)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0 0 round 8px)' }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, ease: EASE }}
            >
              <TeamPhoto src={FOUNDER.image} name={FOUNDER.name} role={FOUNDER.role} />
              <figcaption className="why-founder__caption">
                <p className="why-founder__quote">{FOUNDER.bio}</p>
                <span className="why-founder__name">{FOUNDER.name}</span>
                <span className="why-founder__role meta-mono">{FOUNDER.role}</span>
              </figcaption>
            </motion.figure>
          )}

          <div className="why-main">
            <Reveal>
              <span className="section-label">Why Clix</span>
              <h2 className="section-title">
                An engineering partner, <span>not a vendor</span>
              </h2>
              <p className="section-subtitle">
                We don't just build software — we build partnerships. You work directly with the
                people who design and build your system, from the first meeting to long after launch.
              </p>
            </Reveal>

            <RevealGroup as="ul" className="why-commitments" stagger={0.06}>
              {COMMITMENTS.map(({ icon: Icon, label }) => (
                <RevealItem as="li" className="why-commitment" key={label}>
                  <Icon size={15} aria-hidden="true" />
                  <span>{label}</span>
                </RevealItem>
              ))}
            </RevealGroup>

            <RevealGroup className="why-grid" stagger={0.07}>
              {REASONS.map(reason => (
                <RevealItem key={reason.title} className="why-card">
                  <span className="icon-tile icon-tile--teal"><reason.icon size={18} aria-hidden="true" /></span>
                  <div>
                    <h3 className="why-card__title">{reason.title}</h3>
                    <p className="why-card__desc">{reason.description}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal>
              <Link to="/about" className="btn-text">
                Meet the team <FiArrowRight size={15} />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
