import React from 'react';
import { GraduationCap, Award, Compass, BookOpen, CheckCircle2 } from 'lucide-react';
import { educationData } from '../../data/educationData';

export default function Education() {
  const { marginalTag, sectionTitle, headline, degree, secondary, honorsAndCertifications, narratives, personalNote } = educationData;

  return (
    <section className="education-section" id="education" aria-labelledby="education-heading">
      {/* Anchor alias to support legacy #about links smoothly */}
      <div id="about" style={{ position: 'absolute', top: '-80px', visibility: 'hidden' }} aria-hidden="true" />
      <div className="container">
        {/* Section Header & Marginalia */}
        <div className="section-marginalia">
          <span className="marginal-tag font-mono">{marginalTag}</span>
          <span className="marginal-index font-mono">04 // EDUCATION</span>
        </div>

        {/* Editorial Heading */}
        <div className="education-header-block">
          <h2 id="education-heading" className="education-section-title font-mono text-xs text-accent">
            {sectionTitle.toUpperCase()}
          </h2>
          <p className="education-headline">
            {headline}
          </p>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="education-grid">
          {/* Column A: Sidebar with Portrait & Personal Inquiries */}
          <aside className="education-sidebar">
            {/* Editorial Portrait Card */}
            <div className="portrait-card">
              <div className="portrait-image-wrapper">
                <img
                  src={`${import.meta.env.BASE_URL}images/profile.png`}
                  alt="Portrait of Mathews Chishimba, Computer Science student and software engineer"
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

            {/* Personal Dimension Card */}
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

          {/* Column B: Primary Academic Credentials, Honors & Philosophy */}
          <div className="education-main-content">
            {/* University Degree Card */}
            <div className="degree-card">
              <div className="degree-card-header">
                <div className="degree-title-block">
                  <div className="degree-badge-row">
                    <span className="degree-type font-mono text-xs text-muted">UNDERGRADUATE DEGREE</span>
                    <span className="honors-pill font-mono text-xs">
                      {degree.honorsBadge} (GPA {degree.gpa})
                    </span>
                  </div>
                  <h3 className="degree-title">{degree.title}</h3>
                  <div className="degree-inst-row">
                    <span className="inst-name">{degree.institution}</span>
                    <span className="inst-location font-mono text-xs text-muted">&bull; {degree.location}</span>
                  </div>
                </div>

                <div className="degree-meta-side font-mono text-xs text-muted">
                  <span className="expected-date text-accent">{degree.expectedGraduation}</span>
                  <span>{degree.standing}</span>
                </div>
              </div>

              <p className="capstone-desc font-mono text-xs text-muted">
                {degree.capstoneNote}
              </p>

              <div className="coursework-block">
                <span className="coursework-label font-mono text-xs text-muted">REPRESENTATIVE CS COURSEWORK:</span>
                <div className="coursework-tags" aria-label="Representative Computer Science coursework">
                  {degree.coreCoursework.map((course, idx) => (
                    <span key={idx} className="coursework-tag font-mono text-xs">
                      <span className="tag-bullet font-mono">›</span>
                      <span>{course}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Secondary Education Snippet */}
            <div className="secondary-edu-card">
              <div className="secondary-info">
                <span className="font-mono text-xs text-muted">SECONDARY EDUCATION</span>
                <h4 className="secondary-inst">{secondary.institution}</h4>
                <span className="font-mono text-xs text-muted">{secondary.credential} &bull; {secondary.location}</span>
              </div>
              <span className="font-mono text-xs text-muted">{secondary.period}</span>
            </div>

            {/* Verified Honors & Certifications Card */}
            <div className="honors-card">
              <div className="card-header-bar">
                <div className="flex-row items-center gap-xs">
                  <Award size={16} className="text-accent" aria-hidden="true" />
                  <span className="font-mono text-xs text-muted uppercase">ACADEMIC HONORS & CERTIFICATIONS</span>
                </div>
                <span className="font-mono text-xs text-accent">VERIFIED</span>
              </div>

              <div className="honors-grid">
                {honorsAndCertifications.map((item, idx) => (
                  <div key={idx} className="honor-item">
                    <div className="honor-title-row">
                      <CheckCircle2 size={15} className="text-accent flex-shrink-0" aria-hidden="true" />
                      <h5 className="honor-title">{item.title}</h5>
                    </div>
                    <div className="honor-issuer font-mono text-xs text-accent">{item.issuer} &bull; {item.period}</div>
                    <p className="honor-detail">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Narrative Philosophy Stack */}
            <div className="narrative-stack">
              {narratives.map((block) => (
                <article key={block.id} className="narrative-block">
                  <div className="narrative-header">
                    <span className="narrative-num font-mono text-xs">
                      [0{narratives.indexOf(block) + 1}]
                    </span>
                    <h4 className="narrative-subtitle">{block.subtitle}</h4>
                  </div>
                  <p className="narrative-text">{block.content}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
