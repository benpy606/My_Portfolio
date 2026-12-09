import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import TerminalConsole from './components/TerminalConsole';
import JourneySection from './components/JourneySection';
import ContactSection from './components/ContactSection';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <ProjectsSection />
        <TerminalConsole />
        <JourneySection />
        <ContactSection />
      </main>
      <footer
        style={{
          borderTop: '1px solid var(--border)',
          paddingBlock: '2rem',
          background: 'var(--bg-1)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.76rem',
            color: 'var(--text-60)',
          }}
        >
          <span>
            <strong className="font-doto" style={{ color: 'var(--text-87)', fontSize: '1rem' }}>
              {PROFILE.fullName}
            </strong>{' '}
            · {PROFILE.location}
          </span>
          <div style={{ display: 'flex', gap: '1.15rem', flexWrap: 'wrap' }}>
            <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="meta-link">
              GitHub
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="meta-link">
              LinkedIn
            </a>
            <a href={PROFILE.links.subdomain} target="_blank" rel="noreferrer" className="meta-link">
              {PROFILE.subdomainHandle}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
