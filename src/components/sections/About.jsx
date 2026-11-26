import React from 'react';
import { GraduationCap, Compass, Layers, BookOpen, ArrowUpRight } from 'lucide-react';
import { aboutData } from '../../data/aboutData';

export default function About() {
  const { marginalTag, sectionTitle, headline, academic, narrative, explorations, personalNote } = aboutData;

  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="container">
        {/* Section Header & Marginalia */}
        <div className="section-marginalia">
          <span className="marginal-tag font-mono">{marginalTag}</span>
          <span className="marginal-index font-mono">02 // PROFILE</span>
        </div>

        {/* Editorial Heading */}
        <div className="about-header-block">
          <h2 id="about-heading" className="about-section-title font-mono text-xs text-accent">
            {sectionTitle.toUpperCase()}
          </h2>
          <p className="about-headline">
            {headline}
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="about-grid">
          {/* Column A: Academic Foundation & Personal Dimension */}
          <aside className="about-sidebar">
            {/* Editorial Portrait Card */}
            <div className="portrait-card">
              <div className="portrait-image-wrapper">
                <img
                  src={`${import.meta.env.BASE_URL}images/profile.png`}
                  alt="Portrait of Matt, Computer Science student and software engineer"
                  className="portrait-img"
                  loading="lazy"
                  width="340"
                  height="360"
                />
              </div>
              <div className="portrait-meta font-mono text-xs text-muted">
                <span className="live-dot" aria-hidden="true"></span>
                <span>ENGINEERING PROFILE // CS</span>
              </div>
            </div>

            {/* Academic Snapshot Card */}
            <div className="academic-card">
              <div className="card-header-bar">
                <div className="icon-badge">
                  <GraduationCap size={16} aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-muted">ACADEMIC PROFILE</span>
              </div>

              <div className="academic-body">
                <div className="academic-item">
                  <span className="font-mono text-xs text-muted">STANDING</span>
                  <p className="academic-val text-primary font-medium">{academic.standing}</p>
                </div>

                {academic.gpa && (
                  <div className="academic-item">
                    <span className="font-mono text-xs text-muted">ACADEMIC STANDING & GPA</span>
                    <p className="academic-val text-accent font-mono text-sm">{academic.gpa}</p>
                  </div>
                )}

                <div className="academic-item">
                  <span className="font-mono text-xs text-muted">DEGREE PROGRAM</span>
                  <p className="academic-val text-primary">{academic.degree}</p>
                </div>

                <div className="academic-item">
                  <span className="font-mono text-xs text-muted">INSTITUTION</span>
                  <p className="academic-val text-primary">{academic.institution}</p>
                </div>

                <div className="academic-item">
                  <span className="font-mono text-xs text-muted">EXPECTED COMPLETION</span>
                  <p className="academic-val text-accent font-mono text-sm">{academic.expectedGraduation}</p>
                </div>

                <div className="academic-focus-block">
                  <span className="font-mono text-xs text-muted focus-label">CORE INVESTIGATIONS</span>
                  <ul className="focus-tag-list" aria-label="Core areas of investigation">
                    {academic.coreFocus.map((focus, idx) => (
                      <li key={idx} className="focus-tag">
                        <span className="tag-bullet font-mono">›</span>
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Authentic Personal Dimension */}
            <div className="personal-card">
              <div className="card-header-bar">
                <div className="icon-badge">
                  <Compass size={16} aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-muted">{personalNote.title.toUpperCase()}</span>
              </div>
              <p className="personal-content">
                {personalNote.content}
              </p>
            </div>
          </aside>

          {/* Column B: Primary Narrative & Explorations */}
          <div className="about-main-content">
            {/* Narrative Articles */}
            <div className="narrative-stack">
              {narrative.map((block) => (
                <article key={block.id} className="narrative-block">
                  <div className="narrative-header">
                    <span className="narrative-num font-mono text-xs">
                      [0{narrative.indexOf(block) + 1}]
                    </span>
                    <h3 className="narrative-subtitle">{block.subtitle}</h3>
                  </div>
                  <p className="narrative-text">{block.content}</p>
                </article>
              ))}
            </div>

            {/* Current Explorations Panel */}
            <div className="explorations-panel">
              <div className="explorations-header">
                <div className="flex-row items-center gap-xs">
                  <Layers size={16} className="text-accent" aria-hidden="true" />
                  <h3 className="font-mono text-xs text-muted uppercase">
                    CURRENT INQUIRIES & ACTIVE EXPLORATIONS
                  </h3>
                </div>
                <span className="font-mono text-xs text-accent">ONGOING</span>
              </div>

              <div className="explorations-list">
                {explorations.map((item, idx) => (
                  <div key={idx} className="exploration-item">
                    <div className="exploration-col-title">
                      <span className="exploration-index font-mono text-xs">0{idx + 1}</span>
                      <h4 className="exploration-domain">{item.domain}</h4>
                    </div>
                    <p className="exploration-detail">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
