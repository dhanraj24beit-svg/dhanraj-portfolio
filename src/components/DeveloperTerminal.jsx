import { useEffect, useRef, useState } from "react";
import { PROFILE, FEATURED_PROJECTS } from "../data/portfolioData";

const INITIAL_ENTRIES = [
  {
    command: "",
    output:
      "Dhanraj Jena · Interactive Portfolio Shell. Type `help` to list available commands.",
  },
];

export default function DeveloperTerminal({ compact = false }) {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState(INITIAL_ENTRIES);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const execute = (raw) => {
    const input = raw.trim().toLowerCase();
    if (!input) return;

    if (input === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    let output = "";
    switch (input) {
      case "help":
        output =
          "Commands: about | projects | skills | github | contact | clear";
        break;
      case "about":
        output = `${PROFILE.name} — ${PROFILE.degree} at ${PROFILE.college} (Expected ${PROFILE.graduationYear}). Exploring full-stack engineering, AI/ML pipelines, Android, and game development.`;
        break;
      case "projects":
        output = FEATURED_PROJECTS.map(
          (p) => `[${p.number}] ${p.title} (${p.status})`
        ).join(" · ");
        break;
      case "skills":
        output =
          "Languages: Python, Java, C, SQL | Web: React, TypeScript, Node.js, Fastify, FastAPI | AI/Data: CatBoost, LightGBM, Scikit-learn, DuckDB, SHAP, Gemini, Groq | Mobile: Android Studio";
        break;
      case "github":
        output = `GitHub: ${PROFILE.github} — Public repos include GridSense-AI, Odisha-Energy-Innovation-2027, ORCAv2, Nagraj-Ka-Gola, and dhanraj-portfolio.`;
        break;
      case "contact":
        output = `Email: ${PROFILE.email} | LinkedIn: ${PROFILE.linkedin}`;
        break;
      case "sudo hire-dhanraj":
        output =
          "Access granted. Reach out at dhanraj24beit@student.mes.ac.in to build something impactful together.";
        break;
      default:
        output = `Command not found: "${input}". Type "help" for available commands.`;
    }

    setHistory((prev) => [...prev, { command: input, output }]);
    setCommand("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    execute(command);
  };

  return (
    <div className={`terminal-window ${compact ? "terminal-compact" : ""}`}>
      <div className="terminal-header">
        <div className="terminal-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="terminal-title">visitor@dhanraj.dev:~</span>
        <div className="terminal-quick-cmds">
          {["about", "projects", "skills", "github"].map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="terminal-chip"
              onClick={() => execute(cmd)}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="terminal-body" ref={bodyRef}>
        {history.map((entry, idx) => (
          <div className="terminal-entry" key={idx}>
            {entry.command && (
              <div className="terminal-command">
                <span className="terminal-prompt">$</span> {entry.command}
              </div>
            )}
            <p>{entry.output}</p>
          </div>
        ))}

        <form onSubmit={handleSubmit} className="terminal-form">
          <label htmlFor="terminal-cmd-input" className="terminal-prompt">
            $
          </label>
          <input
            id="terminal-cmd-input"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="Type help, about, projects, skills, github, contact..."
            autoComplete="off"
            spellCheck="false"
          />
        </form>
      </div>
    </div>
  );
}
