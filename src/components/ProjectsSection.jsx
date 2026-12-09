import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'Web & EdTech', 'AI & Audio', 'Networking'];

const ACCENT_MAP = {
  primary: 'var(--primary)',
  warning: 'var(--warning)',
  success: 'var(--success)',
  bk: 'var(--hl-bk)',
};

export default function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected]);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// 01 · Selected Work &amp; Live Builds</span>
          <h2 id="work-heading" className="section-title font-doto">
            Shipped apps, <span className="blue-underline">AI</span> &amp; simulators
          </h2>
          <p className="section-desc">
            Four real-world builds across classroom social tracking, offline acoustic AI, network topology simulation, and mobile classification. Click any card for the full breakdown.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`chip-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => {
            const accentColor = ACCENT_MAP[project.accent] || 'var(--primary)';

            return (
              <article key={project.id} className="surface-card project-card">
                {project.image && (
                  <img
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    className="project-card-bg"
                  />
                )}
                <div className="project-card-scrim" aria-hidden="true" />

                <div className="project-card-content">
                  <div>
                    <div className="project-meta">
                      <span className="project-badge" style={{ borderColor: accentColor }}>
                        {project.category}
                      </span>
                      <span>
                        {project.repo} · {project.year}
                      </span>
                    </div>

                    <h3 className="project-title font-doto">{project.title}</h3>
                    <p className="project-oneliner">{project.oneLiner}</p>
                  </div>

                  <div>
                    <div className="tag-list" style={{ marginBottom: '1rem' }}>
                      {project.tags.map((t) => (
                        <span key={t} className="tag-pill">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-footer">
                      <button
                        type="button"
                        className="pill-cta ghost"
                        style={{ minHeight: 38, padding: '0 0.95rem', fontSize: '0.74rem' }}
                        onClick={() => setSelected(project)}
                      >
                        Case Study
                      </button>

                      <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                        {project.links.map((lnk) => (
                          <a
                            key={lnk.url}
                            href={lnk.url}
                            target="_blank"
                            rel="noreferrer"
                            className="meta-link font-mono"
                            style={{ fontSize: '0.76rem' }}
                          >
                            {lnk.label} <ArrowUpRight size={13} />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelected(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '1rem',
              }}
            >
              <div>
                <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>
                  {selected.category} · {selected.repo} · {selected.year}
                </div>
                <h3 id="modal-project-title" className="font-doto" style={{ margin: '0.35rem 0 0', fontSize: '1.75rem' }}>
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelected(null)}
                aria-label="Close case study modal"
              >
                <X size={18} />
              </button>
            </div>

            {selected.image && (
              <div className="modal-preview-wrap">
                <img
                  src={selected.image}
                  alt={`${selected.title} interface preview`}
                  className="modal-preview-img"
                />
              </div>
            )}

            <p style={{ color: 'var(--text-60)', marginTop: 0 }}>{selected.overview}</p>

            <div style={{ display: 'grid', gap: '0.9rem', marginBlock: '1.25rem' }}>
              <div style={{ padding: '0.9rem 1rem', borderRadius: 10, background: 'var(--bg-2)', border: '1px solid var(--border)' }}>
                <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-38)', marginBottom: 4 }}>
                  THE CHALLENGE
                </div>
                <div style={{ fontSize: '0.94rem' }}>{selected.challenge}</div>
              </div>

              <div style={{ padding: '0.9rem 1rem', borderRadius: 10, background: 'var(--bg-2)', border: '1px solid var(--border)' }}>
                <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-38)', marginBottom: 4 }}>
                  ROLE &amp; OWNERSHIP
                </div>
                <div style={{ fontSize: '0.94rem' }}>{selected.role}</div>
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-38)', marginBottom: '0.55rem' }}>
                KEY HIGHLIGHTS
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.45rem' }}>
                {selected.highlights.map((h) => (
                  <li key={h} style={{ color: 'var(--text-87)', fontSize: '0.93rem' }}>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
              {selected.links.map((lnk, idx) => (
                <a
                  key={lnk.url}
                  href={lnk.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`pill-cta ${idx === 0 ? 'primary' : 'ghost'}`}
                >
                  {lnk.label} <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
