import React from 'react';
import { Code2, Cpu, BrainCircuit, Globe, Wrench, Award, CheckCircle2 } from 'lucide-react';
import { skillsData } from '../../data/skillsData';

const domainIcons = {
  languages: Code2,
  foundations: Cpu,
  'ai-ml': BrainCircuit,
  'systems-web': Globe,
  'tools-devops': Wrench
};

export default function Skills() {
  const { marginalTag, sectionTitle, headline, domains, certifications } = skillsData;

  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        {/* Section Header & Marginalia */}
        <div className="section-marginalia">
          <span className="marginal-tag font-mono">{marginalTag}</span>
          <span className="marginal-index font-mono">03 // CAPABILITIES</span>
        </div>

        {/* Editorial Heading */}
        <div className="skills-header-block">
          <h2 id="skills-heading" className="skills-section-title font-mono text-xs text-accent">
            {sectionTitle.toUpperCase()}
          </h2>
          <p className="skills-headline">
            {headline}
          </p>
        </div>

        {/* Technical Domains Grid */}
        <div className="skills-grid">
          {domains.map((domain) => {
            const Icon = domainIcons[domain.id] || Code2;
            return (
              <div key={domain.id} className="skill-domain-card">
                <div className="domain-card-header">
                  <div className="domain-icon-wrap">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="domain-title-wrap">
                    <span className="domain-code font-mono text-xs">{domain.code}</span>
                    <h3 className="domain-title">{domain.title}</h3>
                  </div>
                </div>

                <p className="domain-desc">{domain.description}</p>

                <div className="domain-skills-list">
                  {domain.skills.map((skill, idx) => (
                    <div key={idx} className="skill-item">
                      <div className="skill-name-row">
                        <span className="skill-bullet font-mono">›</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <p className="skill-context font-mono text-xs text-muted">{skill.context}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications & Academic Honors Banner */}
        <div className="certifications-banner">
          <div className="cert-banner-header">
            <div className="flex-row items-center gap-xs">
              <Award size={18} className="text-accent" aria-hidden="true" />
              <h3 className="font-mono text-xs text-muted uppercase">
                ACADEMIC HONORS & CERTIFIED COMPETENCIES
              </h3>
            </div>
            <span className="font-mono text-xs text-accent">VERIFIED</span>
          </div>

          <div className="cert-grid">
            {certifications.map((cert, idx) => (
              <div key={idx} className="cert-card">
                <div className="cert-card-title-row">
                  <CheckCircle2 size={16} className="text-accent flex-shrink-0" aria-hidden="true" />
                  <h4 className="cert-title">{cert.title}</h4>
                </div>
                <div className="cert-issuer font-mono text-xs text-accent">{cert.issuer}</div>
                <p className="cert-detail">{cert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
