import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Plus,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { HeroSculpture3D } from '../components/HeroSculpture3D';
import {
  EDITORIAL_EASE,
  PageTransition,
  Reveal,
  TiltFrame,
} from '../components/MotionPrimitives';
import './HomePage.css';

export function HomePage() {
  const [openCapability, setOpenCapability] = useState<string>('01');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const featuredProjects = PORTFOLIO.projects.filter((p) => p.featured);
  const currentTestimonial = PORTFOLIO.testimonials[testimonialIdx];

  const prevTestimonial = () => {
    setTestimonialIdx((prev) =>
      prev === 0 ? PORTFOLIO.testimonials.length - 1 : prev - 1
    );
  };

  const nextTestimonial = () => {
    setTestimonialIdx((prev) => (prev + 1) % PORTFOLIO.testimonials.length);
  };

  return (
    <PageTransition>
      {/* Hero Section with Interactive 3D Sculpture */}
      <section className="hero" aria-label="Introduction">
        <div className="container hero__grid">
          <div className="hero__content">
            <motion.div
              className="hero__meta-line"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            >
              <span className="hero__meta-dot" aria-hidden="true" />
              <span>{PORTFOLIO.brand.role}</span>
            </motion.div>

            <motion.h1
              className="display-title hero__title"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EDITORIAL_EASE }}
            >
              Digital craft
              <br />
              shaped in <em>depth</em>
              <br />
              and motion.
            </motion.h1>

            <motion.p
              className="lead hero__lead"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.16, ease: EDITORIAL_EASE }}
            >
              {PORTFOLIO.brand.heroLead}
            </motion.p>

            <motion.div
              className="hero__cta-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.24, ease: EDITORIAL_EASE }}
            >
              <Link to="/work" className="btn btn--primary" id="hero-explore-work">
                Explore selected work
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </Link>
              <Link to="/about" className="link-underline" id="hero-about-link">
                Read studio ethos
                <ArrowRight size={15} strokeWidth={1.6} />
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="hero__stage"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.15, ease: EDITORIAL_EASE }}
          >
            <HeroSculpture3D className="hero__canvas" />
            <span className="hero__stage-caption">Interactive 3D · Move cursor</span>
          </motion.div>
        </div>

        <div className="container">
          <div className="hero__bottom">
            <span>{PORTFOLIO.brand.location}</span>
            <span>{PORTFOLIO.brand.availability}</span>
            <a href="#selected-work" className="hero__scroll-hint">
              Scroll to explore
              <ArrowDown size={13} strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </section>

      {/* Editorial Metrics Strip */}
      <section aria-label="Studio highlights">
        <div className="container">
          <div className="metrics-strip">
            {PORTFOLIO.metrics.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.06} className="metrics-strip__item">
                <div className="metrics-strip__value">{item.value}</div>
                <div className="metrics-strip__label">{item.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Asymmetric Showcase */}
      <section className="section" id="selected-work" aria-labelledby="selected-work-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Selected Work</span>
                <h2 className="section-title" id="selected-work-heading" style={{ marginTop: '1rem' }}>
                  Featured <em>commissions</em>
                </h2>
              </div>
              <Link to="/work" className="link-underline">
                View full archive ({PORTFOLIO.projects.length})
                <ArrowUpRight size={15} strokeWidth={1.6} />
              </Link>
            </div>
          </Reveal>

          <div className="works-grid">
            {featuredProjects.map((project, idx) => (
              <Reveal
                key={project.slug}
                delay={(idx % 2) * 0.08}
                className={idx === 0 ? 'work-card--featured' : ''}
              >
                <Link to={`/work/${project.slug}`} className="work-card">
                  <TiltFrame>
                    <div className="work-card__media">
                      <img
                        src={project.coverImage}
                        alt={project.coverAlt}
                        className="work-card__img"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                      />
                    </div>
                  </TiltFrame>
                  <div className="work-card__meta">
                    <div className="work-card__title-group">
                      <span className="work-card__index">{project.index}</span>
                      <h3 className="work-card__title">{project.title}</h3>
                    </div>
                    <span className="work-card__year">
                      {project.category} · {project.year}
                    </span>
                  </div>
                  <div className="work-card__footer">
                    <span>{project.subtitle}</span>
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Interactive Ledger */}
      <section className="section" aria-labelledby="capabilities-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Capabilities</span>
                <h2 className="section-title" id="capabilities-heading" style={{ marginTop: '1rem' }}>
                  Disciplines built for <em>clarity</em>
                </h2>
              </div>
              <p className="lead" style={{ maxWidth: '42ch' }}>
                From early concept architecture to production WebGL and zero-config deployment.
              </p>
            </div>
          </Reveal>

          <div className="capabilities-list">
            {PORTFOLIO.capabilities.map((cap) => {
              const isOpen = openCapability === cap.number;
              return (
                <div
                  key={cap.number}
                  className={`capability-row ${isOpen ? 'capability-row--open' : ''}`}
                >
                  <button
                    type="button"
                    className="capability-row__trigger"
                    onClick={() => setOpenCapability(isOpen ? '' : cap.number)}
                    aria-expanded={isOpen}
                  >
                    <span className="capability-row__num">{cap.number}</span>
                    <span className="capability-row__title">{cap.title}</span>
                    <span className="capability-row__icon" aria-hidden="true">
                      <Plus size={22} strokeWidth={1.4} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="capability-row__body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
                      >
                        <div className="capability-row__content">
                          <div>
                            <p className="capability-row__summary">{cap.summary}</p>
                            <p className="capability-row__timeline">
                              Typical engagement: {cap.timeline}
                            </p>
                          </div>
                          <div className="capability-row__tags">
                            {cap.details.map((d) => (
                              <span key={d} className="capability-row__tag">
                                {d}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="section--compact" aria-labelledby="process-heading">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Methodology</span>
                <h2 className="section-title" id="process-heading" style={{ marginTop: '1rem' }}>
                  Four deliberate <em>phases</em>
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="process-grid">
            {PORTFOLIO.process.map((step, idx) => (
              <Reveal key={step.phase} delay={idx * 0.07} className="process-card">
                <span className="process-card__phase">Phase {step.phase}</span>
                <h3 className="process-card__title">{step.title}</h3>
                <p className="process-card__desc">{step.description}</p>
                <span className="process-card__output">{step.output}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="section testimonial-section" aria-label="Client testimonials">
        <div className="container">
          <div className="testimonial-wrap">
            <span className="eyebrow">Words from partners</span>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.author}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
              >
                <blockquote className="testimonial-quote">
                  “{currentTestimonial.quote}”
                </blockquote>
                <div className="testimonial-author">{currentTestimonial.author}</div>
                <div className="testimonial-role">
                  {currentTestimonial.role} · {currentTestimonial.company}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="testimonial-controls">
              <button
                type="button"
                className="testimonial-btn"
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={16} strokeWidth={1.6} />
              </button>
              <div className="testimonial-dots" role="tablist" aria-label="Select testimonial">
                {PORTFOLIO.testimonials.map((t, i) => (
                  <button
                    key={t.author}
                    type="button"
                    role="tab"
                    aria-selected={i === testimonialIdx}
                    aria-label={`Testimonial ${i + 1}`}
                    className={`testimonial-dot ${i === testimonialIdx ? 'testimonial-dot--active' : ''}`}
                    onClick={() => setTestimonialIdx(i)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="testimonial-btn"
                onClick={nextTestimonial}
                aria-label="Next testimonial"
              >
                <ArrowRight size={16} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="cta-band" aria-label="Contact call to action">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Open for commissions</span>
            <h2 className="cta-band__title">
              Ready to craft your next <em>flagship</em>?
            </h2>
            <Link to="/contact" className="btn btn--primary" id="home-closing-cta">
              Book an intro call
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
