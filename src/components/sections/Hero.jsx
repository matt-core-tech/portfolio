import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Mail, Cpu, Globe, Database, Terminal, Network, FileDown } from 'lucide-react';
import { profileData } from '../../data/profileData';

// Clean, standalone SVG icons for GitHub & LinkedIn to guarantee 0-dependency stability
function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Hero() {
  const [activeNode, setActiveNode] = useState(null);

  // System nodes representing engineering focus areas
  const nodes = [
    { id: 'theory', label: 'Automata & Compilers', icon: Terminal, desc: 'Formal grammars, state machine minimization, and lexical compilation' },
    { id: 'ir', label: 'Information Retrieval', icon: Database, desc: 'Vector space modeling, TF-IDF term weighting, and relevance ranking' },
    { id: 'ml', label: 'Applied AI & ML', icon: Cpu, desc: 'Supervised predictive classification, feature engineering, and data annotation' },
    { id: 'cpp', label: 'C++ Systems & Logic', icon: Network, desc: 'Memory models, input stream hardening, combinatorial constraint solving' },
    { id: 'web', label: 'Web Platforms & CI/CD', icon: Globe, desc: 'Responsive client architectures, REST backends, and multi-platform automation' },
  ];

  return (
    <section className="hero-section" id="hero">
      <div className="container">
        {/* Editorial Marginal Tag */}
        <div className="hero-marginalia">
          <span className="marginal-tag font-mono">[SYS_ID // 001]</span>
          <span className="marginal-status">
            <span className="live-dot" aria-hidden="true"></span>
            {profileData.availabilityStatus}
          </span>
        </div>

        {/* Main Hero Grid */}
        <div className="hero-grid">
          {/* Narrative Column */}
          <div className="hero-narrative">
            <h1 className="hero-title">
              {profileData.heroTitle}
            </h1>

            <p className="hero-summary">
              {profileData.heroSummary}
            </p>

            {/* Direct Action Links */}
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span>Explore Selected Work</span>
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>

              {profileData.links.cv && (
                <a
                  href={profileData.links.cv}
                  download="Mathews_Chishimba_Resume.pdf"
                  className="btn btn-secondary"
                  aria-label="Download Curriculum Vitae in PDF format"
                >
                  <FileDown size={16} aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              )}
            </div>

            {/* Social & Verification Channels */}
            <div className="hero-socials">
              <span className="socials-label font-mono">CHANNELS:</span>
              <div className="socials-list">
                {profileData.links.github && (
                  <a
                    href={profileData.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon size={16} />
                    <span>GitHub</span>
                  </a>
                )}
                {profileData.links.linkedin && (
                  <a
                    href={profileData.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedinIcon size={16} />
                    <span>LinkedIn</span>
                  </a>
                )}
                {profileData.links.email && (
                  <a
                    href={`mailto:${profileData.links.email}`}
                    className="social-link"
                    aria-label="Direct Email"
                  >
                    <Mail size={16} aria-hidden="true" />
                    <span>Email</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Visual Element: Distinctive Systems Topology Radar */}
          <div className="hero-visual" aria-hidden="true">
            <div className="topology-card">
              <div className="topology-header">
                <span className="font-mono text-xs text-muted">COMPUTING_DOMAINS // TOPOLOGY</span>
                <span className="font-mono text-xs text-accent">ACTIVE</span>
              </div>

              <div className="topology-nodes">
                {nodes.map((node) => {
                  const Icon = node.icon;
                  const isHovered = activeNode === node.id;
                  return (
                    <div
                      key={node.id}
                      className={`topology-node-row ${isHovered ? 'node-active' : ''}`}
                      onMouseEnter={() => setActiveNode(node.id)}
                      onMouseLeave={() => setActiveNode(null)}
                    >
                      <div className="node-icon-wrapper">
                        <Icon size={16} />
                      </div>
                      <div className="node-info">
                        <div className="node-title-row">
                          <span className="node-label">{node.label}</span>
                          <span className="node-code font-mono text-xs">
                            {isHovered ? 'IN_FOCUS' : '0' + (nodes.indexOf(node) + 1)}
                          </span>
                        </div>
                        <p className="node-desc">{node.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="topology-footer font-mono text-xs">
                <span>INTERACTIVE ARCHITECTURE MAP</span>
                <span>v2026.1</span>
              </div>
            </div>
          </div>
        </div>

        {/* Marginal Indicator to Below */}
        <div className="hero-scroll-cue">
          <a href="#projects" className="scroll-cue-link">
            <span className="font-mono text-xs">[SECTION 01 // PROJECTS AHEAD]</span>
            <div className="scroll-cue-arrow">↓</div>
          </a>
        </div>
      </div>
    </section>
  );
}
