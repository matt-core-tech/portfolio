import React from 'react';
import { Briefcase, Calendar, MapPin, Tag } from 'lucide-react';
import { experienceData } from '../../data/experienceData';

export default function Experience() {
  const { marginalTag, sectionTitle, headline, roles } = experienceData;

  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-heading">
      <div className="container">
        {/* Section Header & Marginalia */}
        <div className="section-marginalia">
          <span className="marginal-tag font-mono">{marginalTag}</span>
          <span className="marginal-index font-mono">04 // RECORD</span>
        </div>

        {/* Editorial Heading */}
        <div className="experience-header-block">
          <h2 id="experience-heading" className="experience-section-title font-mono text-xs text-accent">
            {sectionTitle.toUpperCase()}
          </h2>
          <p className="experience-headline">
            {headline}
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="experience-timeline">
          {roles.map((role, idx) => (
            <article key={role.id} className="timeline-entry">
              <div className="timeline-spine" aria-hidden="true">
                <div className="spine-dot"></div>
                {idx < roles.length - 1 && <div className="spine-line"></div>}
              </div>

              <div className="timeline-content-card">
                <div className="timeline-card-header">
                  <div className="role-primary-info">
                    <span className="font-mono text-xs text-muted role-index">
                      [ENTRY 0{idx + 1}]
                    </span>
                    <h3 className="role-title">{role.role}</h3>
                    <div className="role-org-row">
                      <span className="org-name">{role.organization}</span>
                      <span className="org-type-badge font-mono text-xs">{role.type}</span>
                    </div>
                  </div>

                  <div className="role-meta-info font-mono text-xs text-muted">
                    <div className="meta-item">
                      <Calendar size={14} aria-hidden="true" />
                      <span>{role.dateRange} ({role.period})</span>
                    </div>
                    <div className="meta-item">
                      <MapPin size={14} aria-hidden="true" />
                      <span>{role.location}</span>
                    </div>
                  </div>
                </div>

                <p className="role-summary">{role.summary}</p>

                <div className="role-highlights">
                  <span className="highlights-label font-mono text-xs text-muted">KEY DELIVERABLES:</span>
                  <ul className="highlights-list">
                    {role.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="highlight-item">
                        <span className="highlight-bullet font-mono">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="role-tags" aria-label="Technical competencies used">
                  {role.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="role-tag font-mono text-xs">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
