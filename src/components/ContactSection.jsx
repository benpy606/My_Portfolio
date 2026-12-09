import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Globe, Linkedin, Link2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection() {
  const [copiedKey, setCopiedKey] = useState(null);

  const copyValue = async (key, val) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const socialCards = [
    {
      label: 'LinkedIn',
      handle: `linkedin.com/in/${PROFILE.linkedinHandle}`,
      url: PROFILE.links.linkedin,
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      handle: `github.com/${PROFILE.githubHandle}`,
      url: PROFILE.links.github,
      icon: Github,
    },
    {
      label: 'Linktree (FruityFy)',
      handle: `linktr.ee/${PROFILE.linktreeHandle}`,
      url: PROFILE.links.linktree,
      icon: Globe,
    },
    {
      label: 'Personal Subdomain',
      handle: PROFILE.subdomainHandle,
      url: PROFILE.links.subdomain,
      icon: Link2,
    },
  ];

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// 04 · Get In Touch</span>
          <h2 id="contact-heading" className="section-title font-doto">
            Let&apos;s <span className="blue-underline">connect</span>
          </h2>
          <p className="section-desc">
            Open to IT and software engineering internships, hackathon collaborations, and open-source work. Reach out directly via LinkedIn or inspect my code on GitHub.
          </p>
        </div>

        <div className="contact-grid">
          <div style={{ display: 'grid', gap: '0.85rem', alignContent: 'start' }}>
            {socialCards.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.label}
                  href={card.url}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link-card"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', minWidth: 0 }}>
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 10,
                        background: 'var(--primary-14)',
                        color: 'var(--primary)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700 }}>{card.label}</div>
                      <div
                        className="font-mono"
                        style={{
                          fontSize: '0.78rem',
                          color: 'var(--text-60)',
                          overflowWrap: 'anywhere',
                        }}
                      >
                        {card.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={18} color="var(--text-60)" />
                </a>
              );
            })}
          </div>

          <div className="surface-card timeline-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1.25rem' }}>
            <div>
              <div className="status-badge" style={{ marginBottom: '1rem' }}>
                <span className="status-dot" aria-hidden="true" />
                <span>Available for Internships</span>
              </div>

              <h3 className="font-doto" style={{ margin: '0 0 0.5rem', fontSize: '1.4rem' }}>
                {PROFILE.fullName}
              </h3>
              <p style={{ margin: '0 0 1rem', fontSize: '0.92rem', color: 'var(--text-60)' }}>
                Based in {PROFILE.location}. Studying {PROFILE.degree} at {PROFILE.institution}.
              </p>

              <div
                style={{
                  padding: '0.9rem',
                  borderRadius: 10,
                  background: 'var(--bg-2)',
                  border: '1px solid var(--border)',
                  display: 'grid',
                  gap: '0.45rem',
                  fontSize: '0.84rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--text-60)' }}>GitHub</span>
                  <span className="font-mono">@{PROFILE.githubHandle}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--text-60)' }}>LinkedIn</span>
                  <span className="font-mono">in/{PROFILE.linkedinHandle}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="pill-cta primary"
              >
                Message on LinkedIn <ArrowUpRight size={15} />
              </a>

              <button
                type="button"
                className="pill-cta ghost"
                onClick={() => copyValue('github', `@${PROFILE.githubHandle}`)}
              >
                {copiedKey === 'github' ? <Check size={15} color="var(--success)" /> : <Copy size={15} />}
                {copiedKey === 'github' ? 'Copied @benpy606' : 'Copy GitHub Handle'}
              </button>

              <button
                type="button"
                className="pill-cta ghost"
                onClick={() => copyValue('linkedin', PROFILE.links.linkedin)}
              >
                {copiedKey === 'linkedin' ? <Check size={15} color="var(--success)" /> : <Copy size={15} />}
                {copiedKey === 'linkedin' ? 'Copied LinkedIn URL' : 'Copy LinkedIn URL'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
