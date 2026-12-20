import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiChevronDown, FiPhone, FiMail, FiMessageCircle } from 'react-icons/fi';
import Logo from './Logo';
import Sidebar from './Sidebar';
import COMPANY from '../config/company';
import { NAV, isNavActive } from '../data/navigation';
import { useQuoteModal } from '../context/QuoteModalContext';
import { EASE } from '../utils/motion';
import '../styles/navbar.css';

/**
 * Site header, two tiers:
 *   1. Brand bar — logo, what Clix is, direct contact and the two actions.
 *   2. Navigation bar — the sections, each with a mega panel where useful.
 * Scrolling folds the brand bar away and the navigation bar stays, gaining a
 * compact logo and the primary action. Below 1080px it is one bar with the
 * menu button (see Sidebar).
 */
const OPEN_DELAY = 90;
const CLOSE_DELAY = 160;

function MegaPanel({ item, onNavigate, id }) {
  const { menu } = item;
  return (
    <motion.div
      id={id}
      className="mega"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease: EASE } }}
      exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
    >
      <div className="container mega__inner">
        <div className="mega__intro">
          <span className="mega__eyebrow eyebrow">{item.label}</span>
          <p className="mega__title">{menu.title}</p>
          <p className="mega__text">{menu.text}</p>
          <Link to={menu.cta.path} className="mega__cta" onClick={onNavigate}>
            {menu.cta.label} <FiArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <ul className={`mega__grid${menu.wide ? ' mega__grid--wide' : ''}`} role="list">
          {menu.items.map((it, i) => (
            <motion.li
              key={it.path}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.24, delay: 0.03 + i * 0.018, ease: EASE } }}
            >
              <Link to={it.path} className="mega__tile" onClick={onNavigate}>
                {it.icon && <span className="mega__icon" aria-hidden="true"><it.icon size={17} /></span>}
                <span className="mega__tile-body">
                  <span className="mega__tile-title">{it.label}</span>
                  <span className="mega__tile-desc">{it.desc}</span>
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const location = useLocation();
  const { openModal } = useQuoteModal();
  const timer = useRef(0);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on navigation — derived during render so nothing paints
  // against the new route with a stale panel open.
  const routeKey = location.pathname + location.hash;
  const [lastRoute, setLastRoute] = useState(routeKey);
  if (routeKey !== lastRoute) {
    setLastRoute(routeKey);
    setMobileOpen(false);
    setOpenMenu(null);
  }

  // Escape and outside clicks close an open panel.
  useEffect(() => {
    if (!openMenu) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      const trigger = headerRef.current?.querySelector(`[data-menu-trigger="${openMenu}"]`);
      setOpenMenu(null);
      trigger?.focus();
    };
    const onDown = (e) => { if (!headerRef.current?.contains(e.target)) setOpenMenu(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [openMenu]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const hoverOpen = (label) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenMenu(label), openMenu ? 0 : OPEN_DELAY);
  };
  const hoverClose = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenMenu(null), CLOSE_DELAY);
  };
  const keep = () => window.clearTimeout(timer.current);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closeMenu = () => setOpenMenu(null);
  const activeItem = NAV.find(n => n.label === openMenu);
  const tel = `tel:${COMPANY.phone.replace(/\s/g, '')}`;

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header${scrolled ? ' is-scrolled' : ''}${openMenu ? ' has-menu' : ''}${mobileOpen ? ' is-mobile-open' : ''}`}
      >
        {/* ---- Tier 1: brand bar ---- */}
        <div className="brandbar">
          <div className="container brandbar__inner">
            <Link to="/" className="brandbar__logo" aria-label="Clix Digital Works — Home">
              <Logo variant="navbar" showText={false} />
              <span className="brandbar__name">
                <strong>Clix Digital Works</strong>
                <small>Software engineering &amp; digital solutions · Mbeya, Tanzania</small>
              </span>
            </Link>

            <div className="brandbar__contact">
              <a href={tel} className="brandbar__contact-item">
                <span className="brandbar__contact-icon" aria-hidden="true"><FiPhone size={14} /></span>
                <span><small>Call us</small>{COMPANY.phone}</span>
              </a>
              <a href={`mailto:${COMPANY.email}`} className="brandbar__contact-item">
                <span className="brandbar__contact-icon" aria-hidden="true"><FiMail size={14} /></span>
                <span><small>Email</small>{COMPANY.email}</span>
              </a>
            </div>

            <div className="brandbar__actions">
              <button type="button" className="btn btn-outline btn-sm" onClick={openModal}>Get a quote</button>
              <Link to="/contact" className="btn btn-primary btn-sm">
                Start a project <FiArrowRight size={15} />
              </Link>
            </div>

            {/* Mobile: one bar, the menu button sits here. */}
            <a
              href={COMPANY.social.whatsapp}
              className="brandbar__wa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Clix on WhatsApp"
            >
              <FiMessageCircle size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              className={`navbar-hamburger${mobileOpen ? ' is-open' : ''}`}
              onClick={() => setMobileOpen(v => !v)}
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileOpen}
              aria-controls="premium-sidebar"
            >
              <span className="burger" aria-hidden="true">
                <span className="burger__bar" />
                <span className="burger__bar" />
                <span className="burger__bar" />
              </span>
            </button>
          </div>
        </div>

        {/* ---- Tier 2: navigation bar ---- */}
        <nav className="navbar" aria-label="Main navigation" onMouseLeave={hoverClose} onMouseEnter={keep}>
          <div className="container navbar__inner">
            <Link to="/" className="navbar__mini-logo" aria-label="Clix Digital Works — Home" tabIndex={scrolled ? 0 : -1}>
              <Logo variant="navbar" showText={false} />
            </Link>

            <ul className="navbar__list" role="list">
              {NAV.map(item => {
                const active = isNavActive(item, location.pathname);
                const open = openMenu === item.label;
                const panelId = `mega-${item.label.toLowerCase().replace(/\s+/g, '-')}`;
                return (
                  <li
                    key={item.label}
                    className={`navbar__item${item.menu ? ' has-menu' : ''}`}
                    onMouseEnter={item.menu ? () => hoverOpen(item.label) : () => hoverClose()}
                  >
                    <Link
                      to={item.path}
                      className={`nav-link${active ? ' is-active' : ''}${open ? ' is-open' : ''}`}
                      aria-current={location.pathname === item.path ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                    {item.menu && (
                      <button
                        type="button"
                        className={`nav-caret${open ? ' is-open' : ''}`}
                        data-menu-trigger={item.label}
                        aria-expanded={open}
                        aria-controls={panelId}
                        aria-label={`${item.label} menu`}
                        onClick={() => setOpenMenu(open ? null : item.label)}
                      >
                        <FiChevronDown size={14} aria-hidden="true" />
                      </button>
                    )}
                    {active && <motion.span className="nav-indicator" layoutId="navIndicator" transition={{ duration: 0.35, ease: EASE }} />}
                  </li>
                );
              })}
            </ul>

            <Link to="/contact" className="btn btn-primary btn-sm navbar__cta" tabIndex={scrolled ? 0 : -1}>
              Start a project <FiArrowRight size={15} />
            </Link>
          </div>

          <AnimatePresence>
            {activeItem?.menu && (
              <MegaPanel
                key={activeItem.label}
                item={activeItem}
                id={`mega-${activeItem.label.toLowerCase().replace(/\s+/g, '-')}`}
                onNavigate={closeMenu}
              />
            )}
          </AnimatePresence>
        </nav>
      </header>

      {/* Dims the page while a mega panel is open. */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            className="mega-scrim"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </AnimatePresence>

      <Sidebar open={mobileOpen} onClose={closeMobile} />
    </>
  );
}
