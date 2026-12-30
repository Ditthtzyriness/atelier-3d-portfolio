import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Plus } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { EDITORIAL_EASE, PageTransition } from '../components/MotionPrimitives';
import './Pages.css';

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Flagship Website & 3D');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.brand.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1 className="display-title" style={{ marginTop: '1.25rem', marginBottom: '1.25rem' }}>
            Start a <em>conversation</em>
          </h1>
          <p className="lead">
            {PORTFOLIO.brand.availability}. Share a brief outline of your project and expected timeline.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card">
              <div>
                <div className="case-meta-label">Direct Email</div>
                <div className="contact-email-box" style={{ marginTop: '0.75rem' }}>
                  <span className="contact-email-text">{PORTFOLIO.brand.email}</span>
                  <button
                    type="button"
                    id="copy-email-btn"
                    className="btn btn--ghost"
                    style={{ padding: '0.5rem 0.9rem', fontSize: '0.75rem' }}
                    onClick={handleCopyEmail}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div>
                <div className="case-meta-label">Location</div>
                <p style={{ marginTop: '0.4rem', color: 'var(--fg-secondary)' }}>
                  {PORTFOLIO.brand.location} — collaborating globally across time zones.
                </p>
              </div>

              <div>
                <div className="case-meta-label" style={{ marginBottom: '0.75rem' }}>
                  Socials
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
                  {PORTFOLIO.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline"
                    >
                      {s.label}
                      <ArrowUpRight size={13} strokeWidth={1.6} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact-card">
              {submitted ? (
                <div className="form-success" role="status">
                  <h2 style={{ fontSize: '1.35rem', fontWeight: 500, marginBottom: '0.5rem' }}>
                    Inquiry preview received
                  </h2>
                  <p style={{ color: 'var(--fg-secondary)', marginBottom: '1.25rem' }}>
                    Thank you, {name}. This zero-env template handles submissions client-side so you
                    can wire up Formspree, Resend, or your preferred API whenever you like.
                  </p>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="field">
                    <label htmlFor="contact-name" className="field__label">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="field__input"
                      placeholder="Nadia Kusuma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email" className="field__label">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="field__input"
                      placeholder="nadia@studio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="contact-scope" className="field__label">
                      Engagement type
                    </label>
                    <select
                      id="contact-scope"
                      className="field__select"
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                    >
                      <option>Flagship Website &amp; 3D</option>
                      <option>Design System Architecture</option>
                      <option>Editorial Brand Platform</option>
                      <option>Advisory &amp; Design Audit</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-message" className="field__label">
                      Project brief
                    </label>
                    <textarea
                      id="contact-message"
                      className="field__textarea"
                      placeholder="Tell me about what you are building, target launch date, and goals..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <button type="submit" id="contact-submit-btn" className="btn btn--primary">
                      Send inquiry
                      <ArrowUpRight size={16} strokeWidth={1.7} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div style={{ paddingBottom: 'var(--section-space)' }}>
            <span className="eyebrow">Frequently Asked</span>
            <h2 className="section-title" style={{ marginTop: '1rem' }}>
              Template &amp; <em>studio</em> notes
            </h2>

            <div className="faq-list">
              {PORTFOLIO.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question} className="faq-item">
                    <button
                      type="button"
                      className="faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      <span
                        style={{
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s ease',
                          color: isOpen ? 'var(--accent)' : 'var(--fg-muted)',
                        }}
                        aria-hidden="true"
                      >
                        <Plus size={18} strokeWidth={1.5} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="faq-answer">{item.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
