import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-link font-doto" aria-label="Benson Paul portfolio home">
          <span className="brand-dot" aria-hidden="true" />
          <span>{PROFILE.displayName}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'AMOLED black'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'AMOLED black'} mode`}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span className="font-mono" style={{ fontSize: '0.72rem' }}>
              {theme === 'dark' ? 'LIGHT' : 'AMOLED'}
            </span>
          </button>

          <a href="#contact" className="pill-cta nav-cta-desktop">
            Contact Me <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer" role="dialog" aria-label="Mobile menu">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="pill-cta primary mobile-drawer-cta"
            onClick={() => setMenuOpen(false)}
          >
            Contact Me <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </header>
  );
}
