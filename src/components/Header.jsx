import { useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';
import ExternalLink from './ExternalLink';

export default function Header() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const isDark = theme === 'dark';

  function toggleTheme() {
    const next = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);

    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {
      // The control still works for the current page if storage is unavailable.
    }
  }

  return (
    <header className="site-header">
      <a className="monogram" href="#top" aria-label="Habeeb Ishola, back to top">
        <span aria-hidden="true" />
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <ExternalLink href="/Resumeishola.pdf">Résumé</ExternalLink>
        <button className="theme-toggle" type="button" onClick={toggleTheme}
          aria-label="Dark theme" aria-pressed={isDark}>
          {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
