import React, { useState } from 'react';
import { Mail, Phone, FileDown, ArrowUpRight, Copy, Check, MessageSquare, Terminal } from 'lucide-react';
import { profileData } from '../../data/profileData';

function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null);

  const copyToClipboard = (text, key) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2500);
      });
    }
  };

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        {/* Section Header & Marginalia */}
        <div className="section-marginalia">
          <span className="marginal-tag font-mono">[SECTION 05 // CONTACT & DISPATCH]</span>
          <span className="marginal-index font-mono">05 // CHANNELS</span>
        </div>

        {/* Editorial Heading */}
        <div className="contact-header-block">
          <h2 id="contact-heading" className="contact-section-title font-mono text-xs text-accent">
            CONTACT & INQUIRIES
          </h2>
          <p className="contact-headline">
            Direct channels for software engineering roles, research collaboration, and technical inquiries.
          </p>
        </div>

        {/* Main Grid: Channels Card & CV Download Card */}
        <div className="contact-grid">
          {/* Primary Channels Column */}
          <div className="contact-channels-panel">
            {/* Direct Email Card */}
            <div className="channel-card">
              <div className="channel-icon-wrap">
                <Mail size={20} className="text-accent" aria-hidden="true" />
              </div>
              <div className="channel-info">
                <span className="channel-type font-mono text-xs text-muted">DIRECT EMAIL</span>
                <a
                  href={`mailto:${profileData.links.email}`}
                  className="channel-value"
                  title="Send direct email"
                >
                  {profileData.links.email}
                </a>
              </div>
              <div className="channel-actions">
                <button
                  type="button"
                  onClick={() => copyToClipboard(profileData.links.email, 'email')}
                  className="btn-channel-copy"
                  aria-label="Copy email address"
                  title="Copy email to clipboard"
                >
                  {copiedKey === 'email' ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
                  <span className="font-mono text-xs">{copiedKey === 'email' ? 'COPIED' : 'COPY'}</span>
                </button>
                <a
                  href={`mailto:${profileData.links.email}`}
                  className="btn-channel-link"
                  aria-label="Open mail client"
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* Direct Phone Numbers Card */}
            <div className="channel-card">
              <div className="channel-icon-wrap">
                <Phone size={20} className="text-accent" aria-hidden="true" />
              </div>
              <div className="channel-info">
                <span className="channel-type font-mono text-xs text-muted">TELEPHONE & MESSAGING (ZAMBIA)</span>
                <div className="phone-numbers-list">
                  {profileData.links.phones.map((phone, idx) => (
                    <div key={idx} className="phone-item-row">
                      <a href={`tel:${phone.replace(/\s+/g, '')}`} className="channel-value-sub">
                        {phone}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(phone, `phone-${idx}`)}
                        className="btn-phone-copy"
                        aria-label={`Copy phone number ${phone}`}
                        title="Copy phone number"
                      >
                        {copiedKey === `phone-${idx}` ? (
                          <span className="font-mono text-xs text-accent">COPIED</span>
                        ) : (
                          <Copy size={13} />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* LinkedIn & GitHub Direct Channels */}
            <div className="channels-split-row">
              {profileData.links.linkedin && (
                <a
                  href={profileData.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="split-channel-card"
                  aria-label="View LinkedIn Profile"
                >
                  <div className="split-icon-title">
                    <LinkedinIcon size={18} />
                    <span className="font-medium">LinkedIn</span>
                  </div>
                  <span className="font-mono text-xs text-muted flex-row items-center gap-xs">
                    <span>CONNECT</span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              )}

              {profileData.links.github && (
                <a
                  href={profileData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="split-channel-card"
                  aria-label="View GitHub Profile"
                >
                  <div className="split-icon-title">
                    <GithubIcon size={18} />
                    <span className="font-medium">GitHub</span>
                  </div>
                  <span className="font-mono text-xs text-muted flex-row items-center gap-xs">
                    <span>REPOSITORIES</span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Curriculum Vitae Download Panel */}
          <aside className="cv-download-panel">
            <div className="cv-card-header">
              <span className="font-mono text-xs text-muted">VERIFIED CURRICULUM VITAE</span>
              <span className="font-mono text-xs text-accent">PUBLIC_RELEASE</span>
            </div>

            <div className="cv-card-body">
              <div className="cv-icon-display">
                <FileDown size={32} className="text-accent" aria-hidden="true" />
              </div>
              <h3 className="cv-document-title">Mathews Chishimba — CV</h3>
              <p className="cv-document-desc">
                Sanitized public edition containing complete academic history, verified Computer Science coursework, professional experience, peer mentorship credentials, and technical project references.
              </p>

              <div className="cv-specs font-mono text-xs text-muted">
                <span>FORMAT: PDF (A4)</span>
                <span>&bull;</span>
                <span>SIZE: ~108 KB</span>
                <span>&bull;</span>
                <span>VERSION: 2026.1</span>
              </div>

              <div className="cv-actions">
                <a
                  href={profileData.links.cv}
                  download="Mathews_Chishimba_Resume.pdf"
                  className="btn btn-primary btn-download-cv"
                  aria-label="Download Curriculum Vitae in PDF format"
                >
                  <FileDown size={18} aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>

                <a
                  href={profileData.links.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-view-cv"
                  aria-label="Preview CV in new browser tab"
                >
                  <span>Preview in Tab</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="cv-card-footer font-mono text-xs text-muted">
              <span>LOCATION: Ndola / Kitwe, Zambia</span>
              <span>TIMEZONE: UTC+2 (CAT)</span>
            </div>
          </aside>
        </div>

        {/* Marginal Footer / Editorial Colophon */}
        <footer className="editorial-colophon">
          <div className="colophon-left">
            <span className="identity-symbol">§</span>
            <span className="font-mono text-xs text-muted">
              {profileData.name} &bull; {new Date().getFullYear()} &bull; Built with React, Vite &amp; First Principles
            </span>
          </div>
          <div className="colophon-right font-mono text-xs text-muted">
            <a href="#hero" className="back-to-top-link">
              <span>RETURN TO TOP</span>
              <span>↑</span>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
