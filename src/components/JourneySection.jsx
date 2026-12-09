import { Award, BookOpen, Briefcase, Cpu, Globe, HeartHandshake } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILLS,
  VOLUNTEERING,
} from '../data/portfolioData';

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="section"
      aria-labelledby="journey-heading"
      style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// 03 · Background &amp; Credentials</span>
          <h2 id="journey-heading" className="section-title font-doto">
            Education, experience &amp; skills
          </h2>
          <p className="section-desc">
            Academic progression from SIES ASCN to Information Technology at SIES Graduate School Of Technology, alongside certifications and community involvement.
          </p>
        </div>

        <div className="journey-grid">
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div className="surface-card timeline-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginBottom: '1.25rem',
                }}
              >
                <BookOpen size={18} color="var(--primary)" />
                <h3 className="font-doto" style={{ margin: 0, fontSize: '1.35rem' }}>
                  Education
                </h3>
              </div>

              {EDUCATION.map((edu) => (
                <div key={edu.institution} className="timeline-item">
                  <span
                    className="timeline-dot"
                    style={{ background: edu.current ? 'var(--success)' : 'var(--primary)' }}
                  />
                  <div
                    className="font-mono"
                    style={{ fontSize: '0.74rem', color: 'var(--text-38)', marginBottom: 2 }}
                  >
                    {edu.period}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.04rem' }}>{edu.institution}</div>
                  <div style={{ color: 'var(--primary)', fontSize: '0.9rem', marginBottom: 6 }}>
                    {edu.program}
                  </div>
                  <p style={{ margin: '0 0 0.6rem', color: 'var(--text-60)', fontSize: '0.9rem' }}>
                    {edu.details}
                  </p>
                  <div className="tag-list">
                    {edu.skills.map((s) => (
                      <span key={s} className="tag-pill">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="surface-card timeline-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginBottom: '1rem',
                }}
              >
                <Briefcase size={18} color="var(--hl-bk)" />
                <h3 className="font-doto" style={{ margin: 0, fontSize: '1.35rem' }}>
                  Experience &amp; Volunteering
                </h3>
              </div>

              {EXPERIENCE.map((exp) => (
                <div
                  key={exp.role}
                  style={{
                    padding: '0.9rem',
                    borderRadius: 10,
                    background: 'var(--bg-2)',
                    border: '1px solid var(--border)',
                    marginBottom: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <strong>{exp.role}</strong>
                    <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--hl-bk)' }}>
                      {exp.type}
                    </span>
                  </div>
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.88rem', color: 'var(--text-60)' }}>
                    {exp.description}
                  </p>
                </div>
              ))}

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.55rem' }}>
                <HeartHandshake size={16} color="var(--success)" />
                <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-60)' }}>
                  VOLUNTEERING CAUSES
                </span>
              </div>
              <div className="tag-list">
                {VOLUNTEERING.map((v) => (
                  <span key={v} className="tag-pill">
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.25rem', alignContent: 'start' }}>
            <div className="surface-card timeline-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginBottom: '1.15rem',
                }}
              >
                <Award size={18} color="var(--warning)" />
                <h3 className="font-doto" style={{ margin: 0, fontSize: '1.35rem' }}>
                  Certifications &amp; Language
                </h3>
              </div>

              <div style={{ display: 'grid', gap: '0.8rem', marginBottom: '1rem' }}>
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    style={{
                      padding: '0.9rem',
                      borderRadius: 10,
                      background: 'var(--bg-2)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-38)' }}>
                      {cert.issuer} · {cert.issued}
                    </div>
                    <div style={{ fontWeight: 600, margin: '0.2rem 0 0.5rem' }}>{cert.title}</div>
                    <div className="tag-list">
                      {cert.skills.map((s) => (
                        <span key={s} className="tag-pill">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: '0.9rem',
                  borderRadius: 10,
                  background: 'var(--success-14)',
                  border: '1px solid var(--success)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Globe size={18} color="var(--success)" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>Duolingo English</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-60)' }}>
                      {PROFILE.stats.language}
                    </div>
                  </div>
                </div>
                <span className="font-doto" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--success)' }}>
                  {PROFILE.stats.duolingoScore}
                </span>
              </div>
            </div>

            <div className="surface-card timeline-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  marginBottom: '1rem',
                }}
              >
                <Cpu size={18} color="var(--primary)" />
                <h3 className="font-doto" style={{ margin: 0, fontSize: '1.3rem' }}>
                  Core Skill Areas
                </h3>
              </div>

              <div style={{ display: 'grid', gap: '0.85rem' }}>
                {SKILLS.map((group) => (
                  <div key={group.group}>
                    <div
                      className="font-mono"
                      style={{ fontSize: '0.72rem', color: 'var(--text-38)', marginBottom: '0.4rem' }}
                    >
                      {group.group.toUpperCase()}
                    </div>
                    <div className="tag-list">
                      {group.items.map((item) => (
                        <span key={item} className="tag-pill">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
