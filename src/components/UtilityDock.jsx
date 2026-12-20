import { motion } from 'framer-motion';
import { FiMessageCircle, FiPhone, FiMail, FiFileText } from 'react-icons/fi';
import COMPANY from '../config/company';
import { useQuoteModal } from '../context/QuoteModalContext';
import '../styles/utilitydock.css';

/**
 * Quick-contact dock fixed to the right edge on desktop: WhatsApp, call,
 * email and a written quote, one tap each. Labels slide out on hover/focus.
 * Hidden below 1081px, where the header carries WhatsApp and the menu.
 */
export default function UtilityDock() {
  const { openModal } = useQuoteModal();
  const items = [
    { label: 'Chat on WhatsApp', Icon: FiMessageCircle, href: COMPANY.social.whatsapp, external: true, tone: 'wa' },
    { label: `Call ${COMPANY.phone}`, Icon: FiPhone, href: `tel:${COMPANY.phone.replace(/\s/g, '')}` },
    { label: 'Email us', Icon: FiMail, href: `mailto:${COMPANY.email}` },
    { label: 'Get a free quote', Icon: FiFileText, onClick: openModal },
  ];

  return (
    <motion.aside
      className="udock"
      aria-label="Quick contact"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <ul role="list">
        {items.map(({ label, Icon, href, external, onClick, tone }) => (
          <li key={label}>
            {href ? (
              <a
                href={href}
                className={`udock__btn${tone ? ` udock__btn--${tone}` : ''}`}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Icon size={18} aria-hidden="true" />
                <span className="udock__label">{label}</span>
              </a>
            ) : (
              <button type="button" className="udock__btn" onClick={onClick}>
                <Icon size={18} aria-hidden="true" />
                <span className="udock__label">{label}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </motion.aside>
  );
}
