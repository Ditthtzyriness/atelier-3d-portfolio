import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { PageTransition, Reveal } from '../components/MotionPrimitives';
import './Pages.css';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = PORTFOLIO.projects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PORTFOLIO.projects[projectIndex] : PORTFOLIO.projects[0];
  const nextProject = PORTFOLIO.projects[(Math.max(projectIndex, 0) + 1) % PORTFOLIO.projects.length];

  return (
    <PageTransition>
      <article className="page-hero">
        <div className="container">
          <Link to="/work" className="case-back">
            <ArrowLeft size={14} strokeWidth={1.6} />
            Back to archive
          </Link>

          <span className="eyebrow" style={{ display: 'flex', marginBottom: '1.1rem' }}>
            Case Study {project.index} · {project.category}
          </span>

          <h1 className="display-title" style={{ marginBottom: '1.25rem' }}>
            {project.title}
          </h1>
          <p className="lead">{project.summary}</p>

          <div className="case-meta-grid">
            <div>
              <div className="case-meta-label">Client</div>
              <div className="case-meta-value">{project.client}</div>
            </div>
            <div>
              <div className="case-meta-label">Role</div>
              <div className="case-meta-value">{project.role}</div>
            </div>
            <div>
              <div className="case-meta-label">Year</div>
              <div className="case-meta-value">{project.year}</div>
            </div>
            <div>
              <div className="case-meta-label">Stack</div>
              <div className="case-meta-value">{project.stack.join(', ')}</div>
            </div>
          </div>

          <Reveal className="case-hero-media">
            <img src={project.coverImage} alt={project.coverAlt} />
          </Reveal>

          <div className="case-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="case-metric">
                <div className="case-metric__val">{metric.value}</div>
                <div className="case-metric__label">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="case-story">
            <h2 className="case-story__title">01 / Challenge</h2>
            <p className="case-story__body">{project.challenge}</p>
          </div>
          <div className="case-story">
            <h2 className="case-story__title">02 / Approach</h2>
            <p className="case-story__body">{project.approach}</p>
          </div>
          <div className="case-story">
            <h2 className="case-story__title">03 / Craft</h2>
            <p className="case-story__body">{project.craft}</p>
          </div>
          <div className="case-story">
            <h2 className="case-story__title">04 / Outcome</h2>
            <div>
              <p className="case-story__body" style={{ marginBottom: '2rem' }}>
                {project.outcome}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                >
                  View repository
                  <ArrowUpRight size={15} strokeWidth={1.7} />
                </a>
                <Link to="/contact" className="btn btn--ghost">
                  Discuss a similar project
                </Link>
              </div>
            </div>
          </div>

          <div className="case-next">
            <div>
              <span className="eyebrow">Next Case Study</span>
              <h2 className="case-next__title">
                <em>{nextProject.title}</em>
              </h2>
            </div>
            <Link to={`/work/${nextProject.slug}`} className="btn btn--ghost">
              Open {nextProject.title}
              <ArrowRight size={16} strokeWidth={1.6} />
            </Link>
          </div>
        </div>
      </article>
    </PageTransition>
  );
}
