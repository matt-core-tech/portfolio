import React, { useState, useEffect } from 'react';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          padding: '1.25rem 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                color: 'var(--accent-warm)',
                letterSpacing: '0.05em',
              }}
            >
              [PORTFOLIO // FOUNDATION]
            </span>
          </div>
          <button
            onClick={toggleTheme}
            style={{
              padding: '0.4rem 0.85rem',
              borderRadius: '4px',
              border: '1px solid var(--border-strong)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
            aria-label="Toggle visual theme"
          >
            <span>MODE:</span>
            <span style={{ color: 'var(--accent)', fontWeight: 600 }}>
              {theme.toUpperCase()}
            </span>
          </button>
        </div>
      </header>

      <main className="container" style={{ flex: 1, padding: '4rem var(--container-pad)' }}>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            color: 'var(--accent)',
            marginBottom: '1rem',
          }}
        >
          PHASE 3 // SYSTEM FOUNDATION VERIFIED
        </p>
        <h1
          style={{
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            maxWidth: '22ch',
            marginBottom: '1.5rem',
          }}
        >
          Architecting systems with precision, curiosity and restraint.
        </h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '60ch' }}>
          Final-year Computer Science student exploring software engineering, distributed
          systems, embedded hardware, and real-world computing challenges.
        </p>
      </main>
    </div>
  );
}
