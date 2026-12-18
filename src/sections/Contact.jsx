import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiMapPin, FiPhone, FiMail, FiCheck, FiMessageSquare, FiAlertCircle, FiClock, FiArrowUpRight } from 'react-icons/fi';
import COMPANY from '../config/company';
import { API } from '../config/api';
import { Reveal } from '../components/Reveal';
import { EASE } from '../utils/motion';
import '../styles/contact.css';

/* `value` is what gets stored and shown in the admin CRM, so it is left
   untouched; only the wording the visitor reads has changed. */
const PROJECT_TYPES = [
  { value: 'Website Development', label: 'Website or online platform' },
  { value: 'Mobile App',          label: 'Mobile app' },
  { value: 'Custom Software',     label: 'Custom business software' },
  { value: 'AI / ML Solution',    label: 'AI & smart automation' },
  { value: 'ERP System',          label: 'Complete business platform' },
  { value: 'Accounting System',   label: 'Accounting & finance system' },
  { value: 'Church Management',   label: 'Church management' },
  { value: 'School Management',   label: 'School management' },
  { value: 'SACCO System',        label: 'SACCO & member savings' },
  { value: 'Cybersecurity',       label: 'Security & data protection' },
  { value: 'Cloud & Hosting',     label: 'Hosting & maintenance' },
  { value: 'Other',               label: 'Something else' },
];

const CONTACT_INFO = [
  {
    icon: FiMessageSquare,
    label: 'WhatsApp',
    value: 'Chat with us',
    sub: 'Quick response guaranteed',
    href: COMPANY.social.whatsapp,
    external: true,
    primary: true,
  },
  {
    icon: FiPhone,
    label: 'Phone / WhatsApp',
    value: COMPANY.phone,
    sub: COMPANY.hours.weekdays,
    href: `tel:${COMPANY.phone.replace(/\s/g, '')}`,
  },
  {
    icon: FiMail,
    label: 'Email',
    value: COMPANY.email,
    sub: 'We reply within 24 hours',
    href: `mailto:${COMPANY.email}`,
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: COMPANY.address.full,
    sub: COMPANY.address.continent,
    href: COMPANY.address.googleMapsUrl,
    external: true,
  },
];

const PROMISES = [
  'Free Initial Consultation',
  'Response Within 24 Hours',
  'No Commitment Required',
  'Transparent Pricing',
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '',
    projectType: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) =>
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(API.contact, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          project_type: formData.projectType,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setLoading(false);
      setSubmitted(true);
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Something went wrong. Please try again or contact us directly.');
    }
  };

  return (
    <section className="section section--light section--white contact-section" id="contact">
      <div className="container">
        <div className="contact-layout">
          {/* ---- Info ---- */}
          <Reveal className="contact-info">
            <span className="section-label">Get in touch</span>
            <h2 className="section-title">Start your <span>project today</span></h2>
            <p className="contact-info__lead">
              Tell us about your project and we'll get back to you within 24 hours with a free
              consultation. A clear plan or just an idea — either is a good place to start.
            </p>

            <ul className="contact-cards">
              {CONTACT_INFO.map(info => (
                <li key={info.label}>
                  <a
                    href={info.href}
                    className={`contact-card${info.primary ? ' contact-card--primary' : ''}`}
                    target={info.external ? '_blank' : undefined}
                    rel={info.external ? 'noopener noreferrer' : undefined}
                  >
                    <span className="contact-card__icon"><info.icon size={18} aria-hidden="true" /></span>
                    <span className="contact-card__text">
                      <span className="contact-card__label meta-mono">{info.label}</span>
                      <span className="contact-card__value">{info.value}</span>
                      <span className="contact-card__sub">{info.sub}</span>
                    </span>
                    <FiArrowUpRight className="contact-card__go" size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="contact-hours">
              <FiClock size={15} aria-hidden="true" />
              <span>
                {COMPANY.hours.weekdays}<br />
                {COMPANY.hours.sunday} · {COMPANY.hours.saturday}
              </span>
            </div>
          </Reveal>

          {/* ---- Form ---- */}
          <Reveal className="contact-form-wrap" delay={0.12}>
            <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <motion.div
                  key="success"
                  className="form-success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  role="status"
                >
                  <div className="success-icon">
                    <FiCheck size={30} aria-hidden="true" />
                  </div>
                  <h3>Message Sent Successfully!</h3>
                  <p>
                    Thank you for reaching out. Our team will contact you within 24 hours to
                    discuss your project in detail.
                  </p>
                  <div className="form-success__actions">
                    <button type="button" className="btn btn-outline" onClick={() => setSubmitted(false)}>
                      Send Another Message
                    </button>
                    <a
                      href={COMPANY.social.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Project enquiry form"
                  exit={{ opacity: 0 }}
                >
                  <div className="contact-form__head">
                    <h3 className="contact-form__title">Tell us about your project</h3>
                    <ul className="contact-promise">
                      {PROMISES.map(p => (
                        <li key={p}><FiCheck size={13} aria-hidden="true" /> {p}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="contact-name" className="form-label">Full Name *</label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        className="form-input"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        autoComplete="name"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">Email Address *</label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        className="form-input"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        autoComplete="email"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-phone" className="form-label">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        className="form-input"
                        placeholder="+255 XXX XXX XXX"
                        value={formData.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-company" className="form-label">Company / Organization</label>
                      <input
                        type="text"
                        id="contact-company"
                        name="company"
                        className="form-input"
                        placeholder="Your Company Name"
                        value={formData.company}
                        onChange={handleChange}
                        autoComplete="organization"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-projectType" className="form-label">Project Type *</label>
                    <select
                      id="contact-projectType"
                      name="projectType"
                      className="form-input form-select"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select project type…</option>
                      {PROJECT_TYPES.map(pt => (
                        <option key={pt.value} value={pt.value}>{pt.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">Project Details *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className="form-input form-textarea"
                      placeholder="Describe your project, goals, timeline, and any specific requirements…"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                    />
                  </div>

                  {error && (
                    <div className="form-error" role="alert">
                      <FiAlertCircle size={15} aria-hidden="true" />
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary form-submit"
                    disabled={loading}
                    aria-busy={loading}
                  >
                    {loading ? (
                      <span className="btn-loading">
                        <span className="loading-spinner" aria-hidden="true" />
                        Sending…
                      </span>
                    ) : (
                      <>Send Message <FiSend size={17} aria-hidden="true" /></>
                    )}
                  </button>

                  <p className="contact-form__note">
                    Prefer to talk? Call <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}>{COMPANY.phone}</a> or{' '}
                    <a href={COMPANY.social.whatsapp} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
