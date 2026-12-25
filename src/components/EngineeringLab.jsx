import { FlaskConical, Terminal } from "lucide-react";
import { ENGINEERING_LAB } from "../data/portfolioData";
import DeveloperTerminal from "./DeveloperTerminal";

export default function EngineeringLab() {
  return (
    <section className="section" id="lab">
      <div className="container">
        <div className="section-header">
          <span className="section-index">04 / ENGINEERING LAB</span>
          <h2>Experiments, pipelines &amp; interactive shell.</h2>
          <p className="section-subtitle">
            Ongoing technical R&amp;D, ML evaluation notes, experimental
            concepts, and an interactive CLI for exploring my work.
          </p>
        </div>

        <div className="lab-grid">
          <div className="lab-cards">
            {ENGINEERING_LAB.map((item) => (
              <article className="lab-card" key={item.id}>
                <div className="lab-card-top">
                  <span className="lab-tag">
                    <FlaskConical size={12} /> {item.tag}
                  </span>
                  <span className="lab-status">{item.status}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="tech-pills">
                  {item.stack.map((s) => (
                    <span className="tech-pill" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="lab-terminal-col">
            <div className="lab-terminal-label">
              <Terminal size={14} />
              <span>INTERACTIVE DEVELOPER TERMINAL</span>
            </div>
            <DeveloperTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}
