import { FiEye, FiTarget, FiFlag, FiAward, FiHeart, FiMessageSquare, FiZap, FiShield, FiUsers } from 'react-icons/fi';
import COMPANY from '../config/company';

/* Company profile copy used by the home "About Clix" band and /about.
   Every statement is carried over from the existing site: the story and
   mission from the About page, the motto from company.js, the figures from
   the previous home hero, the values from the About page and Why Clix. */

export const STORY = [
  'Clix Digital Works was founded with a clear mission: to bring world-class software engineering to organizations in Tanzania that deserve better digital tools — schools, hospitals, churches, businesses, and government institutions.',
  'Based in Mbeya — the gateway city of Southern Tanzania — we understand the unique challenges and opportunities of our local market. We combine global software engineering standards with deep local knowledge to deliver solutions that actually work for our clients.',
];

export const STATS = [
  { value: 50, suffix: '+', label: 'Projects delivered' },
  { value: 10, suffix: '+', label: 'Technologies' },
  { value: 24, suffix: '/7', label: 'Support' },
  { value: 100, suffix: '%', label: 'Client focus' },
];

export const PILLARS = [
  {
    Icon: FiEye,
    title: 'Vision',
    text: "Building Tanzania's digital future — organisations of every size running on software that fits the way they work.",
  },
  {
    Icon: FiTarget,
    title: 'Mission',
    text: 'To bring world-class software engineering to organisations in Tanzania that deserve better digital tools.',
  },
  {
    Icon: FiFlag,
    title: 'Motto',
    text: COMPANY.tagline,
  },
];

export const VALUES = [
  { Icon: FiAward, title: 'Excellence', text: 'We set and maintain the highest standards in everything we build.' },
  { Icon: FiHeart, title: 'Client success', text: 'Your growth is our success. We measure ourselves by your outcomes.' },
  { Icon: FiMessageSquare, title: 'Transparency', text: 'We communicate openly about timelines, costs, and challenges.' },
  { Icon: FiZap, title: 'Local understanding', text: 'Global engineering standards, built for how organisations in Tanzania actually work.' },
  { Icon: FiShield, title: 'Security first', text: 'Controlled staff access, secure connections and daily backups in every system we ship.' },
  { Icon: FiUsers, title: 'Long-term partnership', text: 'Training, support and updates long after launch, so the system keeps working as you grow.' },
];
