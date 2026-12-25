import { Award, Briefcase, Download, ExternalLink } from "lucide-react";
import {
  EXPERIENCE_AND_ACHIEVEMENTS,
  PROFILE,
} from "../data/portfolioData";

export default function ExperienceAchievements() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-index">05 / EXPERIENCE &amp; ACHIEVEMENTS</span>
          <h2>Hackathons, internships &amp; academic milestones.</h2>
        </div>

        <div className="exp-ach-grid">
          <div className="exp-col">
            <h3 className="col-heading">
              <Briefcase size={16} /> Experience &amp; Team Roles
            </h3>
            <div className="timeline-list">
              {EXPERIENCE_AND_ACHIEVEMENTS.experience.map((item) => (
                <article className="timeline-card" key={item.role}>
                  <span className="timeline-period">{item.period}</span>
                  <h4>{item.role}</h4>
                  <p className="timeline-org">{item.organization}</p>
                  <p className="timeline-desc">{item.description}</p>
                  <div className="tech-pills">
                    {item.tags.map((t) => (
                      <span className="tech-pill" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="ach-col">
            <h3 className="col-heading">
              <Award size={16} /> Achievements &amp; Certifications
            </h3>
            <div className="timeline-list">
              {EXPERIENCE_AND_ACHIEVEMENTS.achievements.map((item) => (
                <article className="timeline-card" key={item.title}>
                  <span className="timeline-period">{item.year}</span>
                  <h4>{item.title}</h4>
                  <p className="timeline-desc">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="resume-banner" id="resume">
          <div>
            <span className="section-index">CURRICULUM VITAE</span>
            <h3>Need the full academic &amp; technical summary?</h3>
            <p>
              Download my verified PDF resume covering B.Tech IT coursework at
              Pillai College of Engineering, hackathon prototypes, and
              technical skills.
            </p>
          </div>

          <div className="resume-actions">
            <a
              className="btn btn-primary"
              href={PROFILE.resumePath}
              download="Dhanraj_Jena_Resume.pdf"
            >
              <Download size={15} />
              Download Resume (PDF)
            </a>
            <a
              className="btn btn-secondary"
              href={PROFILE.resumePath}
              target="_blank"
              rel="noreferrer"
            >
              Preview PDF <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
