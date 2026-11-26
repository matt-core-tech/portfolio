import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight, FileText, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';

export default function ProjectModal({ project, isOpen, onClose, triggerRef }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Focus trap, Escape-key dismissal, and scroll lock
  useEffect(() => {
    if (!isOpen) return;

    // Prevent background scrolling while modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button on mount
    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      // Trap focus within modal
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
      // Restore focus to trigger element upon closing
      triggerRef?.current?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen || !project) return null;

  const { caseStudy, links, technologies, title, category, status, timeline, categoryCode } = project;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        className="modal-container"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        aria-describedby="modal-project-summary"
        tabIndex={-1}
      >
        {/* Modal Header Bar */}
        <div className="modal-header">
          <div className="modal-header-meta">
            <span className="font-mono text-xs text-accent">[{categoryCode} // CASE STUDY]</span>
            <span className="font-mono text-xs text-muted">/</span>
            <span className="font-mono text-xs text-muted">{category}</span>
          </div>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close case study modal"
          >
            <span className="font-mono text-xs desktop-only">ESC / CLOSE</span>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="modal-body">
          {/* Title & Core Overview */}
          <div className="modal-title-block">
            <div className="modal-status-badge">
              <span className="live-dot" aria-hidden="true"></span>
              <span className="font-mono text-xs">{status}</span>
            </div>
            <h2 id="modal-project-title" className="modal-title">
              {title}
            </h2>
            <p id="modal-project-summary" className="modal-summary">
              {project.shortDescription}
            </p>
          </div>

          {/* Quick Specifications Bar */}
          <div className="modal-spec-grid">
            <div className="spec-col">
              <span className="spec-label font-mono text-xs text-muted">DOMAIN</span>
              <span className="spec-val font-mono text-sm">{category}</span>
            </div>
            <div className="spec-col">
              <span className="spec-label font-mono text-xs text-muted">TIMELINE</span>
              <span className="spec-val font-mono text-sm">{timeline}</span>
            </div>
            <div className="spec-col">
              <span className="spec-label font-mono text-xs text-muted">VERIFICATION & REPOSITORIES</span>
              <div className="spec-links">
                {links.github && (
                  <span className="spec-link-item font-mono text-xs">
                    <span className="link-type">GITHUB:</span>
                    <a
                      href={links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="spec-link-anchor text-accent"
                      aria-label={`View ${title} repository on GitHub (opens in a new tab)`}
                    >
                      <span>{links.github.replace('https://github.com/', '')}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </span>
                )}
                {links.docs && (
                  <span className="spec-link-item font-mono text-xs">
                    <span className="link-type">DOCUMENTATION:</span>
                    <span className="link-target text-muted">{links.docs}</span>
                  </span>
                )}
                {links.demo && (
                  <span className="spec-link-item font-mono text-xs">
                    <span className="link-type">DEMO:</span>
                    <span className="link-target text-muted">{links.demo}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Technology Architecture Tags */}
          <div className="modal-section-block">
            <h3 className="modal-subheading font-mono text-xs text-accent">
              01 // TECHNICAL STACK & CONSTRAINTS
            </h3>
            <div className="tech-chip-grid">
              {technologies.map((tech, idx) => (
                <div key={idx} className="tech-chip">
                  <span className="tech-chip-dot">›</span>
                  <span className="font-mono text-xs">{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Problem Statement & Context */}
          <div className="modal-section-block">
            <h3 className="modal-subheading font-mono text-xs text-accent">
              02 // PROBLEM STATEMENT & OPERATIONAL CONTEXT
            </h3>
            <div className="narrative-split">
              <div className="narrative-split-col">
                <span className="sub-label font-mono text-xs text-muted">THE CONTEXT</span>
                <p className="case-text">{caseStudy.context}</p>
              </div>
              <div className="narrative-split-col">
                <span className="sub-label font-mono text-xs text-muted">THE PROBLEM</span>
                <p className="case-text">{caseStudy.problem}</p>
              </div>
            </div>
          </div>

          {/* Objectives & Constraints */}
          <div className="modal-section-block">
            <h3 className="modal-subheading font-mono text-xs text-accent">
              03 // OBJECTIVES & ARCHITECTURAL CONSTRAINTS
            </h3>
            <div className="objectives-grid">
              <div className="objectives-col">
                <span className="sub-label font-mono text-xs text-muted">CORE OBJECTIVES</span>
                <ul className="case-list">
                  {caseStudy.objectives.map((obj, idx) => (
                    <li key={idx} className="case-list-item">
                      <CheckCircle2 size={15} className="list-icon text-accent" aria-hidden="true" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="objectives-col">
                <span className="sub-label font-mono text-xs text-muted">GOVERNING CONSTRAINTS</span>
                <ul className="case-list">
                  {caseStudy.constraints.map((cst, idx) => (
                    <li key={idx} className="case-list-item">
                      <span className="constraint-marker font-mono">!</span>
                      <span>{cst}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* System Architecture & Process */}
          <div className="modal-section-block">
            <h3 className="modal-subheading font-mono text-xs text-accent">
              04 // SYSTEM ARCHITECTURE & ENGINEERING PROCESS
            </h3>
            <div className="architecture-box">
              <div className="arch-inner">
                <span className="sub-label font-mono text-xs text-muted">ARCHITECTURE & SUBSYSTEMS</span>
                <p className="case-text">{caseStudy.architecture}</p>
              </div>
              <div className="arch-inner">
                <span className="sub-label font-mono text-xs text-muted">DEVELOPMENT PROGRESSION</span>
                <p className="case-text">{caseStudy.developmentProcess}</p>
              </div>
            </div>
          </div>

          {/* Challenges & Solutions */}
          <div className="modal-section-block">
            <h3 className="modal-subheading font-mono text-xs text-accent">
              05 // TECHNICAL CHALLENGES & IMPLEMENTED SOLUTIONS
            </h3>
            <div className="challenges-stack">
              {caseStudy.challenges.map((ch, idx) => (
                <div key={idx} className="challenge-resolution-row">
                  <div className="challenge-side">
                    <span className="badge-challenge font-mono text-xs">CHALLENGE {idx + 1}</span>
                    <p className="case-text">{ch}</p>
                  </div>
                  <div className="resolution-side">
                    <span className="badge-solution font-mono text-xs">RESOLUTION</span>
                    <p className="case-text">{caseStudy.solutions[idx] || '[Solution documented in case report]'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lessons Learned */}
          <div className="modal-section-block">
            <h3 className="modal-subheading font-mono text-xs text-accent">
              06 // ENGINEERING LESSONS & REFLECTIONS
            </h3>
            <ul className="lessons-list">
              {caseStudy.lessonsLearned.map((lesson, idx) => (
                <li key={idx} className="lesson-item">
                  <span className="lesson-bullet font-mono">›</span>
                  <p className="case-text">{lesson}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer Bar */}
        <div className="modal-footer">
          <span className="font-mono text-xs text-muted">
            [END OF CASE SPECIFICATION // {project.categoryCode}]
          </span>
          <button onClick={onClose} className="btn btn-secondary text-sm">
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
}
