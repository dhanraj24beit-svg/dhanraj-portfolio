import { ArrowUpRight, ExternalLink, Layers, X } from "lucide-react";
import { useEffect, useState } from "react";
import { FEATURED_PROJECTS } from "../data/portfolioData";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const primaryProjects = FEATURED_PROJECTS.filter((p) => p.featured);
  const secondaryProjects = FEATURED_PROJECTS.filter((p) => !p.featured);

  const visiblePrimary =
    filter === "other" ? [] : primaryProjects;
  const visibleSecondary =
    filter === "featured" ? [] : secondaryProjects;

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-index">03 / FEATURED PROJECTS</span>
            <h2>Systems built for real problems.</h2>
            <p className="section-subtitle">
              From national hackathon prototypes and DISCOM ML pipelines to
              games and mobile apps. Click any project to inspect its
              architecture.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Project filter">
            {[
              { id: "all", label: "All (9)" },
              { id: "featured", label: "Flagship Systems" },
              { id: "other", label: "Apps & Games" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`filter-tab ${filter === tab.id ? "is-active" : ""}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {visiblePrimary.length > 0 && (
          <div className="flagship-list">
            {visiblePrimary.map((project) => (
              <article
                className="flagship-card"
                key={project.id}
                onClick={() => setSelectedProject(project)}
              >
                <div className="flagship-top">
                  <div className="flagship-meta">
                    <span className="project-num">{project.number}</span>
                    <span className="project-cat">{project.category}</span>
                  </div>
                  <span className="status-badge">
                    <span className="pulse-dot" aria-hidden="true" />
                    {project.status}
                  </span>
                </div>

                <div className="flagship-body">
                  <div>
                    <h3>{project.title}</h3>
                    <p className="flagship-subtitle">{project.subtitle}</p>
                    <p className="flagship-desc">{project.solution}</p>
                  </div>

                  {project.metrics && (
                    <div className="flagship-metrics">
                      {project.metrics.map((m) => (
                        <div className="metric-box" key={m.label}>
                          <span className="metric-value">{m.value}</span>
                          <span className="metric-label">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flagship-footer">
                  <div className="tech-pills">
                    {project.technologies.map((tech) => (
                      <span className="tech-pill" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    className="project-actions"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="btn-link"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Layers size={14} /> Architecture
                    </button>
                    {project.demo && (
                      <a
                        className="btn-link accent"
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo <ExternalLink size={14} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        className="btn-link accent"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {visibleSecondary.length > 0 && (
          <div className="secondary-projects-grid">
            {visibleSecondary.map((project) => (
              <article
                className="project-tile"
                key={project.id}
                onClick={() => setSelectedProject(project)}
              >
                <div className="tile-top">
                  <span className="project-num">{project.number}</span>
                  <span className="tile-status">{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="tile-cat">{project.category}</p>
                <p className="tile-desc">{project.solution}</p>
                <div className="tech-pills">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span className="tech-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div
                  className="tile-actions"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    className="btn-link"
                    onClick={() => setSelectedProject(project)}
                  >
                    Details
                  </button>
                  {project.demo && (
                    <a
                      className="btn-link accent"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo <ExternalLink size={13} />
                    </a>
                  )}
                  {project.github && (
                    <a
                      className="btn-link accent"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="section-index">
                  {selectedProject.number} · {selectedProject.category}
                </span>
                <h3 id="project-modal-title">{selectedProject.title}</h3>
                <p className="modal-subtitle">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-block">
                <h4>Problem Statement</h4>
                <p>{selectedProject.problem}</p>
              </div>

              <div className="modal-block">
                <h4>Solution &amp; Implementation</h4>
                <p>{selectedProject.solution}</p>
              </div>

              <div className="modal-block">
                <h4>My Contribution</h4>
                <p>{selectedProject.contribution}</p>
              </div>

              {selectedProject.architecture && (
                <div className="modal-block">
                  <h4>Architecture &amp; Engineering Notes</h4>
                  <ul className="modal-list">
                    {selectedProject.architecture.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="modal-block">
                <h4>Technologies</h4>
                <div className="tech-pills">
                  {selectedProject.technologies.map((tech) => (
                    <span className="tech-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <span className="status-badge">
                <span className="pulse-dot" aria-hidden="true" />
                {selectedProject.status}
              </span>
              <div className="project-actions">
                {selectedProject.demo && (
                  <a
                    className="btn btn-secondary"
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo <ExternalLink size={14} />
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    className="btn btn-primary"
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open Repository <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
