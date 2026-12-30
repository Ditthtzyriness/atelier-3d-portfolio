import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { EDITORIAL_EASE, PageTransition } from '../components/MotionPrimitives';
import './Pages.css';

export function JournalPage() {
  const [openSlug, setOpenSlug] = useState<string>(PORTFOLIO.journal[0].slug);

  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Journal &amp; Notes</span>
          <h1 className="display-title" style={{ marginTop: '1.25rem', marginBottom: '1.25rem' }}>
            Essays on <em>craft</em>
          </h1>
          <p className="lead">
            Field notes on real-time 3D restraint, editorial typography, and zero-config frontend architecture.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="journal-list">
            {PORTFOLIO.journal.map((post) => {
              const isOpen = openSlug === post.slug;
              return (
                <article key={post.slug} className="journal-item">
                  <button
                    type="button"
                    className="journal-trigger"
                    onClick={() => setOpenSlug(isOpen ? '' : post.slug)}
                    aria-expanded={isOpen}
                  >
                    <span className="journal-date">
                      {post.date} · {post.readTime}
                    </span>
                    <div>
                      <h2 className="journal-title">{post.title}</h2>
                      <p className="journal-excerpt">{post.excerpt}</p>
                    </div>
                    <span className="journal-cat">{post.category}</span>
                    <span
                      style={{
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                        color: isOpen ? 'var(--accent)' : 'var(--fg-muted)',
                      }}
                      aria-hidden="true"
                    >
                      <Plus size={20} strokeWidth={1.5} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="journal-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      >
                        <div className="journal-content">
                          {post.content.map((para, i) => (
                            <p key={i}>{para}</p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
