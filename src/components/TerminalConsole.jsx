import { useEffect, useRef, useState } from 'react';
import { CornerDownLeft, Terminal } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';

const QUICK_COMMANDS = ['whoami', 'projects', 'skills', 'education', 'contact', 'clear'];

function resolveCommand(raw) {
  const cmd = raw.trim().toLowerCase();

  if (!cmd || cmd === 'help') {
    return [
      'Available commands:',
      '  whoami     — Name, role, location & academic track',
      '  projects   — List SIES_Notes, Whistle Stop, NetTopology, and FruityFy',
      '  skills     — Web, AI, networking, and creative competencies',
      '  education  — Degrees, certifications & Duolingo score',
      '  contact    — Verified GitHub, LinkedIn, Linktree & subdomain links',
      '  clear      — Reset terminal output',
    ].join('\n');
  }

  if (cmd === 'whoami') {
    return [
      `Name:       ${PROFILE.fullName}`,
      `Role:       ${PROFILE.role}`,
      `Studying:   SIES College Nerul (BScIT) & ${PROFILE.institution} (${PROFILE.degree})`,
      `Location:   ${PROFILE.location}`,
      `Summary:    ${PROFILE.summary}`,
    ].join('\n');
  }

  if (cmd === 'projects') {
    return PROJECTS.map(
      (p, i) =>
        `${i + 1}. ${p.title} (${p.year}) — ${p.oneLiner}\n   -> ${p.links
          .map((l) => `${l.label}: ${l.url}`)
          .join(' | ')}`
    ).join('\n\n');
  }

  if (cmd === 'skills') {
    return SKILLS.map(
      (s) => `[${s.group}]\n  • ${s.items.join('  |  ')}`
    ).join('\n\n');
  }

  if (cmd === 'education') {
    const eduText = EDUCATION.map(
      (e) => `• ${e.institution} (${e.period})\n  ${e.program}`
    ).join('\n');
    const certText = CERTIFICATIONS.map(
      (c) => `• ${c.title} — ${c.issuer} (${c.issued})`
    ).join('\n');
    return `EDUCATION:\n${eduText}\n\nCERTIFICATIONS:\n${certText}\n\nLANGUAGE:\n• Duolingo English Score: ${PROFILE.stats.duolingoScore} (${PROFILE.stats.language})`;
  }

  if (cmd === 'contact') {
    return [
      `GitHub:    ${PROFILE.links.github}`,
      `LinkedIn:  ${PROFILE.links.linkedin}`,
      `Linktree:  ${PROFILE.links.linktree}`,
      `Subdomain: ${PROFILE.links.subdomain}`,
    ].join('\n');
  }

  return `Command not found: "${cmd}". Type "help" or click a command above.`;
}

export default function TerminalConsole() {
  const [history, setHistory] = useState([
    {
      cmd: 'whoami',
      output: resolveCommand('whoami'),
    },
  ]);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd) => {
    const cleaned = rawCmd.trim();
    if (!cleaned) return;
    if (cleaned.toLowerCase() === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    const output = resolveCommand(cleaned);
    setHistory((prev) => [...prev, { cmd: cleaned, output }]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <section
      id="terminal"
      className="section"
      aria-labelledby="terminal-heading"
      style={{ borderTop: '1px solid var(--border)' }}
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">// 02 · Interactive Console</span>
          <h2 id="terminal-heading" className="section-title font-doto">
            Command-line <span className="blue-underline">overview</span>
          </h2>
          <p className="section-desc">
            Inspect projects, technical skills, academic background, and verified links directly from the command bar below.
          </p>
        </div>

        <div className="surface-card terminal-window">
          <div className="terminal-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div className="terminal-dots" aria-hidden="true">
                <span className="term-dot" style={{ background: 'var(--error)' }} />
                <span className="term-dot" style={{ background: 'var(--warning)' }} />
                <span className="term-dot" style={{ background: 'var(--success)' }} />
              </div>
              <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--text-60)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Terminal size={14} /> benson@portfolio:~
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }} role="group" aria-label="Quick terminal commands">
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className="chip-btn"
                  style={{ fontSize: '0.74rem' }}
                  onClick={() => runCommand(cmd)}
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div ref={bodyRef} className="terminal-body" aria-live="polite">
            {history.length === 0 ? (
              <div className="terminal-output">
                Terminal cleared. Run &quot;help&quot; or select a command chip above.
              </div>
            ) : (
              history.map((entry, idx) => (
                <div key={`${entry.cmd}-${idx}`} className="terminal-entry">
                  <div className="terminal-prompt-line">
                    <span style={{ color: 'var(--primary)' }}>$</span>
                    <strong>{entry.cmd}</strong>
                  </div>
                  <div className="terminal-output">{entry.output}</div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleSubmit} className="terminal-input-bar">
            <span className="font-mono" style={{ color: 'var(--primary)', fontSize: '0.86rem' }}>
              $
            </span>
            <input
              id="terminal-cmd-input"
              name="command"
              type="text"
              className="terminal-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a command (help, projects, skills)..."
              aria-label="Terminal command input"
            />
            <button
              type="submit"
              className="chip-btn active"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              Run <CornerDownLeft size={13} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
