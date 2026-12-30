import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { PORTFOLIO, type ProjectCategory } from '../data/portfolio';
import {
  EDITORIAL_EASE,
  PageTransition,
  TiltFrame,
} from '../components/MotionPrimitives';
import './WorkPage.css';

const CATEGORIES: ProjectCategory[] = [
  'All',
  '3D & WebGL',
  'Web Platforms',
  'Design Systems',
  'Industrial Digital',
];

export function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');

  const filtered =
    activeCategory === 'All'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) => p.category === activeCategory);

  return (
    <PageTransition>
      <section className="work-header">
        <div className="container">
          <span className="eyebrow">Archive 2024 — 2026</span>
          <h1 className="display-title" style={{ marginTop: '1.25rem', marginBottom: '1.25rem' }}>
            Selected <em>work</em>
          </h1>
          <p className="lead">
            A curated index of product launches, real-time 3D explorations, and architectural digital platforms.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="work-toolbar">
            <div className="filter-tabs" role="tablist" aria-label="Filter projects by discipline">
              {CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-underline"
                        className="filter-tab__underline"
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="view-toggle" role="group" aria-label="Switch archive layout">
              <button
                type="button"
                className={`view-toggle__btn ${viewMode === 'grid' ? 'view-toggle__btn--active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid size={13} strokeWidth={1.6} />
                Gallery
              </button>
              <button
                type="button"
                className={`view-toggle__btn ${viewMode === 'index' ? 'view-toggle__btn--active' : ''}`}
                onClick={() => setViewMode('index')}
              >
                <List size={13} strokeWidth={1.6} />
                Index
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {viewMode === 'grid' ? (
              <motion.div
                key={`grid-${activeCategory}`}
                className="archive-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              >
                {filtered.map((project) => (
                  <Link key={project.slug} to={`/work/${project.slug}`} className="work-card">
                    <TiltFrame>
                      <div className="work-card__media">
                        <img
                          src={project.coverImage}
                          alt={project.coverAlt}
                          className="work-card__img"
                        />
                      </div>
                    </TiltFrame>
                    <div className="work-card__meta">
                      <div className="work-card__title-group">
                        <span className="work-card__index">{project.index}</span>
                        <h2 className="work-card__title">{project.title}</h2>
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
                ))}
              </motion.div>
            ) : (
              <motion.div
                key={`index-${activeCategory}`}
                className="archive-table"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              >
                {filtered.map((project) => (
                  <Link key={project.slug} to={`/work/${project.slug}`} className="archive-row">
                    <span className="archive-row__idx">{project.index}</span>
                    <span className="archive-row__title">{project.title}</span>
                    <span className="archive-row__client">{project.client}</span>
                    <span className="archive-row__cat">{project.category}</span>
                    <span className="archive-row__year">{project.year}</span>
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </PageTransition>
  );
}
