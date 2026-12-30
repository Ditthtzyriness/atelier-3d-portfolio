import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import './Pages.css';

export function AboutPage() {
  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Studio</span>
          <h1 className="display-title" style={{ marginTop: '1.25rem', marginBottom: '1.5rem' }}>
            Quiet craft, <em>engineered</em> to last.
          </h1>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="about-grid">
            <Reveal className="about-prose">
              <p>
                {PORTFOLIO.brand.fullName} is an independent creative director and design engineer
                working at the intersection of editorial typography, real-time 3D, and resilient
                frontend architecture.
              </p>
              <p>
                Over the past nine years, the studio has partnered with hardware labs, architectural
                practices, and product-driven founders to build web experiences that feel tactile,
                fast, and unmistakably human.
              </p>
              <p>
                Every project is delivered cleanly — semantic markup, accessible contrast,
                reduced-motion awareness, and zero-config deployment ready for Vercel or any modern
                edge host.
              </p>
              <div style={{ paddingTop: '0.75rem' }}>
                <Link to="/contact" className="btn btn--primary">
                  Work together
                  <ArrowUpRight size={16} strokeWidth={1.7} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="about-media">
              <img
                src="/images/studio-workspace.jpg"
                alt="Minimalist creative director workspace with oak desk and morning light"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Experience Ledger */}
      <section className="section--compact">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Experience</span>
                <h2 className="section-title" style={{ marginTop: '1rem' }}>
                  Career <em>timeline</em>
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="ledger-list">
            {PORTFOLIO.experience.map((item) => (
              <div key={item.company} className="ledger-row">
                <span className="ledger-row__meta">{item.period}</span>
                <div>
                  <h3 className="ledger-row__title">{item.role}</h3>
                  <p className="ledger-row__sub">{item.summary}</p>
                </div>
                <span className="ledger-row__right">
                  {item.company} · {item.location}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Toolkit */}
      <section className="section--compact">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Toolkit</span>
                <h2 className="section-title" style={{ marginTop: '1rem' }}>
                  Craft &amp; <em>instruments</em>
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="toolkit-grid">
            {PORTFOLIO.toolkit.map((group) => (
              <div key={group.group}>
                <h3 className="toolkit-group__title">{group.group}</h3>
                <ul className="toolkit-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Ledger */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <span className="eyebrow">Recognition</span>
                <h2 className="section-title" style={{ marginTop: '1rem' }}>
                  Selected <em>honors</em>
                </h2>
              </div>
            </div>
          </Reveal>

          <div className="ledger-list">
            {PORTFOLIO.awards.map((award) => (
              <div key={`${award.year}-${award.title}`} className="ledger-row">
                <span className="ledger-row__meta">{award.year}</span>
                <div>
                  <h3 className="ledger-row__title">{award.title}</h3>
                  <p className="ledger-row__sub">{award.organization}</p>
                </div>
                <span className="ledger-row__right">{award.project}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
