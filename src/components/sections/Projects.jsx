import React, { useState, useRef } from 'react';
import { ArrowUpRight, FolderGit2, Layers, Cpu, Smartphone, Database, Terminal, ArrowRight } from 'lucide-react';
import { projectsSectionData, projectsData } from '../../data/projectsData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [activeProject, setActiveProject] = useState(null);
  const triggerRef = useRef(null);

  const categories = ['ALL', 'Mobile Development', 'Embedded Systems & IoT', 'Backend Systems', 'Systems & Research'];

  const filteredProjects =
    selectedCategory === 'ALL'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const openProjectModal = (project, event) => {
    triggerRef.current = event.currentTarget;
    setActiveProject(project);
  };

  const closeProjectModal = () => {
    setActiveProject(null);
  };

  // Icon mapping for project categories
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Mobile Development':
        return <Smartphone size={15} aria-hidden="true" />;
      case 'Embedded Systems & IoT':
        return <Cpu size={15} aria-hidden="true" />;
      case 'Backend Systems':
        return <Database size={15} aria-hidden="true" />;
      case 'Systems & Research':
        return <Terminal size={15} aria-hidden="true" />;
      default:
        return <Layers size={15} aria-hidden="true" />;
    }
  };

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        {/* Section Marginalia Header */}
        <div className="section-marginalia">
          <span className="marginal-tag font-mono">{projectsSectionData.marginalTag}</span>
          <span className="marginal-index font-mono">01 // INDEX</span>
        </div>

        {/* Section Heading & Overview */}
        <div className="projects-header-block">
          <span id="projects-heading" className="projects-sub-tag font-mono text-xs text-accent">
            {projectsSectionData.sectionTitle.toUpperCase()}
          </span>
          <h2 className="projects-headline">
            {projectsSectionData.headline}
          </h2>
          <p className="projects-intro-text">
            {projectsSectionData.description}
          </p>

          {/* Category Filter Controls */}
          <div className="category-filter-bar" role="toolbar" aria-label="Filter projects by domain">
            <span className="filter-label font-mono text-xs text-muted">FILTER DOMAIN:</span>
            <div className="filter-buttons">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`filter-btn font-mono text-xs ${selectedCategory === cat ? 'filter-active' : ''}`}
                  aria-pressed={selectedCategory === cat}
                >
                  {cat === 'ALL' ? 'ALL [04]' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Editorial Project Showcase Layout */}
        <div className="projects-showcase">
          {filteredProjects.map((project, index) => {
            const isFeatured = project.featured;

            return (
              <article
                key={project.id}
                className={`project-entry ${isFeatured ? 'project-entry-featured' : 'project-entry-standard'}`}
              >
                {/* Meta Header */}
                <div className="project-entry-meta">
                  <div className="project-code-wrapper font-mono text-xs">
                    <span className="text-accent">{project.categoryCode}</span>
                    <span className="text-muted">/</span>
                    <span className="category-indicator">
                      {getCategoryIcon(project.category)}
                      <span>{project.category}</span>
                    </span>
                  </div>
                  <div className="project-status-wrapper font-mono text-xs text-muted">
                    <span className="live-dot" aria-hidden="true"></span>
                    <span>{project.status}</span>
                  </div>
                </div>

                {/* Main Content Layout */}
                <div className="project-entry-body">
                  <div className="project-narrative-col">
                    <h3 className="project-entry-title">
                      <button
                        onClick={(e) => openProjectModal(project, e)}
                        className="project-title-btn"
                        aria-label={`Open case study for ${project.title}`}
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="project-entry-desc">
                      {project.shortDescription}
                    </p>

                    {/* Technical Stack Tags */}
                    <div className="project-tech-tags" aria-label="Technologies used">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-tag font-mono text-xs">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Case Study Deep-Dive Action */}
                  <div className="project-action-col">
                    <div className="project-timeline-box font-mono text-xs text-muted">
                      <span>TIMELINE:</span>
                      <span className="text-primary">{project.timeline}</span>
                    </div>

                    <button
                      onClick={(e) => openProjectModal(project, e)}
                      className="btn btn-case-study"
                      aria-label={`Read case study: ${project.title}`}
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Case Study Modal */}
      <ProjectModal
        project={activeProject}
        isOpen={Boolean(activeProject)}
        onClose={closeProjectModal}
        triggerRef={triggerRef}
      />
    </section>
  );
}
