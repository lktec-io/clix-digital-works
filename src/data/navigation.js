import { SERVICES } from './services';
import { SOLUTIONS } from './solutions';

/**
 * Site navigation — one definition for the desktop mega menu, the mobile
 * menu and the footer. Every destination is an existing route or an anchor
 * on one; nothing here points at a page that does not exist.
 *
 * Menu items with `menu` open a panel: a title block on the left (heading,
 * one line, a link to the section's landing page) and a grid of tiles, each
 * a destination with a one-line description.
 */
export const NAV = [
  { label: 'Home', path: '/' },
  {
    label: 'About Us',
    path: '/about',
    match: ['/about', '/team'],
    menu: {
      title: 'About Clix',
      text: 'A software company in Mbeya building the systems organisations across Tanzania run on.',
      cta: { label: 'About the company', path: '/about' },
      items: [
        { label: 'Who we are', path: '/about', desc: 'Our story, what we stand for and how we work with clients.' },
        { label: 'Our team', path: '/team', desc: 'The engineers and designers who build and support your system.' },
        { label: 'How we work', path: '/about#process', desc: 'Six steps from the first conversation to years of support.' },
        { label: 'Client reviews', path: '/about#testimonials', desc: 'What organisations say about working with us.' },
      ],
    },
  },
  {
    label: 'Services',
    path: '/services',
    menu: {
      title: 'Our services',
      text: 'Software we design, build and look after — from one website to a complete business platform.',
      cta: { label: `All ${SERVICES.length} services`, path: '/services' },
      wide: true,
      items: SERVICES.slice(0, 9).map(s => ({
        label: s.title,
        path: `/services#${s.slug}`,
        desc: s.short,
        icon: s.icon,
      })),
    },
  },
  {
    label: 'Solutions',
    path: '/solutions',
    menu: {
      title: 'Solutions by sector',
      text: 'Ready foundations for the sectors we know best, shaped to how your organisation runs.',
      cta: { label: 'All sector solutions', path: '/solutions' },
      wide: true,
      items: SOLUTIONS.map(s => ({
        label: s.title,
        path: `/solutions#${s.id}`,
        desc: s.tagline,
        icon: s.Icon,
      })),
    },
  },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Insights', path: '/blog' },
  { label: 'Contact Us', path: '/contact' },
];

/** True when `pathname` belongs to a top-level nav entry. */
export function isNavActive(item, pathname) {
  const paths = item.match || [item.path];
  return item.path === '/' ? pathname === '/' : paths.some(p => pathname === p || pathname.startsWith(p + '/'));
}
