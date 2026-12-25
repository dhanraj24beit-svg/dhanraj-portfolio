import { ACADEMIC_HIGHLIGHTS, PROFILE } from "../data/portfolioData";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-index">01 / ABOUT ME</span>
          <h2>Engineering systems from interface to intelligence.</h2>
        </div>

        <div className="about-editorial-grid">
          <div className="about-story">
            <p className="about-lead">
              I don&apos;t just write code. I build systems, explore technology,
              and turn ideas into working products.
            </p>
            <p>
              I&apos;m a third-year B.Tech Information Technology student at{" "}
              <strong>{PROFILE.college}</strong> (expected graduation{" "}
              <strong>{PROFILE.graduationYear}</strong>). My work spans full-stack
              web engineering, Python-based machine learning pipelines, Android
              application development, and 2D game development.
            </p>
            <p>
              From competing in Smart India Hackathon 2026 and the Odisha Energy
              Innovation Hackathon 2027 to shipping an AI-assisted daily planner
              during my winter internship, I enjoy collaborating in engineering
              teams and owning problems end-to-end — from database schemas and
              model evaluation to responsive user interfaces.
            </p>

            <div className="academic-strip">
              {ACADEMIC_HIGHLIGHTS.map((item) => (
                <div className="academic-item" key={item.label}>
                  <span className="academic-value">{item.value}</span>
                  <span className="academic-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="about-visual">
            <div className="formal-frame">
              <img
                src={PROFILE.formalPortrait}
                alt="Dhanraj Laxman Jena formal portrait"
                className="formal-img"
                width="372"
                height="388"
                loading="lazy"
              />
              <div className="formal-meta">
                <span>B.TECH IT · 2024–2028</span>
                <span>PILLAI COLLEGE OF ENGINEERING</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
