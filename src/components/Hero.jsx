import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyGithub = async () => {
    try {
      await navigator.clipboard.writeText(`@${PROFILE.githubHandle}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="top" className="hero-section">
      <div className="arch-dot-grid" aria-hidden="true" />

      <div className="container hero-grid">
        <div>
          <div className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>Open to Internships &amp; Collaborations</span>
          </div>

          <h1 className="hero-title font-doto">
            Building <span className="blue-underline">web</span> apps, AI &amp; simulators.
          </h1>

          <p className="hero-subtitle">
            I&apos;m <strong>{PROFILE.fullName}</strong> — an IT student across{' '}
            <strong>SIES College Nerul (BScIT)</strong> &amp;{' '}
            <strong>{PROFILE.institution}</strong>. I build classroom platforms, offline audio &amp;
            vision AI tools, and browser network simulators from{' '}
            <span style={{ whiteSpace: 'nowrap' }}>
              <MapPin size={14} style={{ verticalAlign: '-2px', marginRight: 3 }} />
              {PROFILE.location}
            </span>
            .
          </p>

          <div className="hero-actions">
            <a href="#work" className="pill-cta primary">
              View Projects <ArrowRight size={15} />
            </a>
            <a href="#terminal" className="pill-cta ghost">
              Open Terminal
            </a>
            <button
              type="button"
              className="pill-cta ghost"
              onClick={handleCopyGithub}
              aria-label="Copy GitHub handle"
            >
              {copied ? <Check size={15} color="var(--success)" /> : <Copy size={15} />}
              {copied ? 'Copied @benpy606' : `Copy @${PROFILE.githubHandle}`}
            </button>
          </div>

          <div className="hero-meta-links">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="meta-link"
            >
              github/{PROFILE.githubHandle} <ArrowUpRight size={13} />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="meta-link"
            >
              linkedin/in/{PROFILE.linkedinHandle} <ArrowUpRight size={13} />
            </a>
            <a
              href={PROFILE.links.linktree}
              target="_blank"
              rel="noreferrer"
              className="meta-link"
            >
              linktr.ee/{PROFILE.linktreeHandle} <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <aside className="surface-card profile-card" aria-label="Candidate summary card">
          <div className="profile-header">
            <div className="portrait-frame">
              <img
                src="/assets/ben-avatar.png"
                alt="Portrait of Benson Paul"
              />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{PROFILE.fullName}</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--primary)', fontWeight: 500 }}>
                {PROFILE.role}
              </div>
              <div
                className="font-mono"
                style={{ fontSize: '0.75rem', color: 'var(--text-60)', marginTop: 2 }}
              >
                <GraduationCap size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                SIES Nerul · SIES GST
              </div>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-60)' }}>
            Creator of <strong>SIES_Notes</strong> for BScIT students, <strong>Whistle Stop</strong>{' '}
            offline AI whistle counter, <strong>NetTopology</strong> browser simulator, and{' '}
            <strong>FruityFy</strong>.
          </p>

          <div className="profile-stats-grid">
            <div className="stat-tile">
              <div className="font-doto" style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                4
              </div>
              <div className="font-mono" style={{ fontSize: '0.67rem', color: 'var(--text-60)' }}>
                LIVE PROJECTS
              </div>
            </div>
            <div className="stat-tile">
              <div className="font-doto" style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                AI+NET
              </div>
              <div className="font-mono" style={{ fontSize: '0.67rem', color: 'var(--text-60)' }}>
                FOCUS AREAS
              </div>
            </div>
            <div className="stat-tile">
              <div className="font-doto" style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                130
              </div>
              <div className="font-mono" style={{ fontSize: '0.67rem', color: 'var(--text-60)' }}>
                DUOLINGO ENG
              </div>
            </div>
          </div>

          <div className="profile-footer">
            <span>{PROFILE.location}</span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--primary)' }}
            >
              LinkedIn Profile ↗
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
