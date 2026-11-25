import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Terminal } from 'lucide-react';
import { profileData } from '../../data/profileData';

export default function Header({ theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeString, setTimeString] = useState('');

  // Genuinely functional live clock: updates every second with local time & UTC offset
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const time = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const offsetMinutes = -now.getTimezoneOffset();
      const offsetHours = offsetMinutes / 60;
      const formattedOffset = offsetHours >= 0 ? `+${offsetHours}` : `${offsetHours}`;
      setTimeString(`${time} (UTC${formattedOffset})`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        {/* Identity & Live Status */}
        <div className="header-identity">
          <a href="#" className="identity-link" aria-label="Home">
            <span className="identity-symbol">§</span>
            <span className="identity-name">{profileData.name}</span>
          </a>
          <div className="header-meta">
            <span className="meta-separator">/</span>
            <span className="meta-focus">{profileData.focus}</span>
            <span className="meta-separator desktop-only">/</span>
            <span className="meta-time desktop-only" title="Your local client time">
              <span className="live-dot" aria-hidden="true"></span>
              {timeString}
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="header-nav desktop-only" aria-label="Primary Navigation">
          <ul className="nav-list">
            {profileData.navigation.map((item) => (
              <li key={item.href} className="nav-item">
                <a href={item.href} className="nav-link">
                  <span className="nav-index">{item.index}</span>
                  <span className="nav-label">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Controls: Theme Switcher & Mobile Menu Button */}
        <div className="header-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Toggle Theme (${theme === 'dark' ? 'Basalt Dark' : 'Archival Cream'})`}
          >
            {theme === 'dark' ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
            <span className="theme-toggle-label">{theme.toUpperCase()}</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-btn mobile-only"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer mobile-only">
          <div className="container mobile-drawer-inner">
            <div className="mobile-meta">
              <span className="live-dot" aria-hidden="true"></span>
              <span className="font-mono text-sm">{timeString}</span>
            </div>
            <nav aria-label="Mobile Navigation">
              <ul className="mobile-nav-list">
                {profileData.navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="mobile-nav-link"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className="nav-index font-mono">{item.index}</span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
