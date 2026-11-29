
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Terminal,
} from "lucide-react";

import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "TO-Do-App AI Daily Planner",
    category: "AI · Productivity",
    description:
      "A task management experience that uses AI to help organize pending tasks into a practical daily plan.",
    technologies: ["React", "Node.js", "Gemini", "Groq"],
    status: "In development",
    github: "https://github.com/Aryanwavare/Todo-app-project-2",
  },
  {
    number: "02",
    name: "Nagraj-Ka-Gola",
    category: "Python · Game Development",
    description:
      "A 2D game built with Python and Dexie, where players navigate through obstacles and challenges to reach the goal.",
    technologies: ["Pygame", "Python"],
    status: "Team project",
    github: "https://github.com/dhanraj24beit-svg/Nagraj-Ka-Gola",
  },
  {
    number: "03",
    name: "ORCA MArine Intelligence System",
    category: "Authentication  · Emergency SOS System",
    description:
      "A web application that provides a secure authentication system and an emergency SOS feature for marine safety.",
    technologies: ["React", "Node.js", "Fastify", "PostgreSQL"],
    status: "Team project",
    github: "https://github.com/yugmukadamgenai-byte/orca-project",
  },
   
  {
    number: "04",
    name: "HawkEyeAAR — Simulation Review",
    category: "Simulation · After-Action Review",
    description:
      "A simulation after-action review system that records and persists simulation events, allowing users to scrub through recorded activity and review scenarios.",
    technologies: ["JavaScript", "Dexie"],
    status: "SIH team project",
    github: "https://github.com/MissionAdak/HawkEyeAAR",
  },

];

function DeveloperTerminal() {
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([
    {
      command: "",
      output: "Welcome to Dhanraj's terminal. Type help to get started.",
    },
  ]);

  const runCommand = (event) => {
    event.preventDefault();

    const input = command.trim().toLowerCase();

    if (!input) return;

    let output = "";

    switch (input) {
      case "help":
        output =
          "Available commands: about, projects, skills, contact, clear";
        break;

      case "about":
        output =
          "Dhanraj — IT Engineering student and developer interested in web development, AI, and software engineering.";
        break;

      case "projects":
        output =
          "Featured projects: TO-Do-App AI Daily Planner, Nagraj-Ka-Gola, Hawk-Eye: AI-Powered Object Detection, and ORCA Marine Intelligence System.";
        break;

      case "skills":
        output =
          "JavaScript, Python, React, Node.js, Fastify, PostgreSQL, SQL, Android, and AI.";
        break;

      case "contact":
        output =
          "You can reach me through the contact section of this portfolio.";
        break;

      case "sudo hire-dhanraj":
        output =
          "Permission granted. Let's build something useful together.";
        break;

      case "clear":
        setHistory([]);
        setCommand("");
        return;

      default:
        output = `Command not found: ${input}. Type help to see available commands.`;
    }

    setHistory((previous) => [
      ...previous,
      { command: input, output },
    ]);

    setCommand("");
  };

  return (
    <div className="terminal-window">
      <div className="terminal-header">
        <div className="terminal-dots">
          <span />
          <span />
          <span />
        </div>

        <span>visitor@dhanraj.dev</span>
      </div>

      <div className="terminal-body">
        {history.map((entry, index) => (
          <div className="terminal-entry" key={index}>
            {entry.command && (
              <div className="terminal-command">
                <span>$</span> {entry.command}
              </div>
            )}

            <p>{entry.output}</p>
          </div>
        ))}

        <form onSubmit={runCommand} className="terminal-form">
          <label htmlFor="terminal-input">$</label>

          <input
            id="terminal-input"
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            placeholder="Type a command..."
            autoComplete="off"
            spellCheck="false"
          />
        </form>
      </div>
    </div>
  );
}

function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Dhanraj home">
          <span className="brand-mark">D</span>
          <span>Dhanraj Jena<span className="brand-dot">.</span></span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
        </nav>

        <a className="nav-contact" href="#contact">
          Let's talk <ArrowUpRight size={15} />
        </a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              IT ENGINEERING STUDENT · DEVELOPER
            </div>

            <h1>
              I build things
              <br />
              <span>that make sense.</span>
            </h1>

            <p className="hero-description">
              I'm Dhanraj — a developer interested in building useful
              applications, exploring AI, and understanding how software
              works from the interface to the database.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Explore my work <ArrowUpRight size={16} />
              </a>
              <a className="button button-light" href="#contact">
                Get in touch
              </a>
              <button
              className="button button-light terminal-toggle"
              onClick={() => setTerminalOpen((open) => !open)}
            >
              <Terminal size={16} />
              {terminalOpen ? "Close terminal" : "Open terminal"}
            </button>
            </div>
            {terminalOpen && (
              <div className="terminal-wrapper">
                <DeveloperTerminal />
              </div>
            )}
            <div className="hero-meta">
              <span>Based in India</span>
              <span className="meta-divider" />
              <span>Open to learning & collaboration</span>
            </div>
          </div>

          <div className="hero-aside">
            <div className="aside-label">CURRENTLY EXPLORING</div>
            <div className="focus-item">
              <span className="focus-number">01</span>
              <span>AI-powered applications</span>
            </div>
            <div className="focus-item">
              <span className="focus-number">02</span>
              <span>Backend architecture</span>
            </div>
            <div className="focus-item">
              <span className="focus-number">03</span>
              <span>Building for real users</span>
            </div>

            <div className="aside-note">
              <Terminal size={16} />
              <span>Always building. Always learning.</span>
            </div>
          </div>

          <a className="scroll-indicator" href="#about">
            <ArrowDown size={15} />
            <span>SCROLL TO EXPLORE</span>
          </a>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <span className="section-index">01 / ABOUT</span>
            <h2>A little about me.</h2>
          </div>

          <div className="about-content">
            <p className="about-lead">
              I enjoy turning ideas into software — especially when the
              solution involves learning something new along the way.
            </p>
            <div className="about-details">
              <p>
                I'm a third-year Information Technology engineering student
                with experience working across web development, Android
                applications, and game development.
              </p>
              <p>
                I have collaborated on team projects, explored AI
                integrations, and participated in Smart India Hackathon
                2026. I'm currently focused on improving my engineering
                fundamentals while building projects that solve practical
                problems.
              </p>
            </div>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading">
            <span className="section-index">02 / SELECTED WORK</span>
            <h2>Things I've worked on.</h2>
            <p className="section-subtitle">
              A selection of projects, experiments, and engineering work.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>

                <div className="project-main">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>

                  <div className="technology-list">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>

                <div className="project-status">
                  <span className="status-dot" />
                  {project.status}
                </div>
                {project.github && (
                <a
                  className="project-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View source <ArrowUpRight size={14} />
                </a>
              )}
              </article>
            ))}
          </div>
        </section>

        

        <section className="skills section" id="skills">
          <div className="section-heading">
            <span className="section-index">03 / TOOLKIT</span>
            <h2>Tools I work with.</h2>
          </div>

          <div className="skills-grid">
            <div className="skill-group">
              <span className="skill-label">LANGUAGES</span>
              <p>JavaScript · Python · SQL</p>
            </div>
            <div className="skill-group">
              <span className="skill-label">WEB DEVELOPMENT</span>
              <p>React · Node.js · Fastify</p>
            </div>
            <div className="skill-group">
              <span className="skill-label">DATABASES</span>
              <p>PostgreSQL · SQL</p>
            </div>
            <div className="skill-group">
              <span className="skill-label">OTHER INTERESTS</span>
              <p>Android · Game Development · AI</p>
            </div>
          </div>
        </section>

        <section className="building section" id="currently-building">
          <div className="section-heading">
            <span className="section-label">04 / CURRENTLY BUILDING</span>
            <h2>Learning by building.</h2>
          </div>

          <div className="building-content">
            <div className="building-status">
              <span className="status-dot"></span>
              <span>In progress</span>
            </div>

            <h3>AI-powered daily planning</h3>

            <p>
              Improving a task management application with AI-generated daily
              plans, using Gemini and Groq to help users organize their work.
            </p>

            <div className="building-tech">
              <span>AI integration</span>
              <span>API development</span>
              <span>Product thinking</span>
            </div>
          </div>  
        </section>

        <section className="contact section" id="contact">
          <span className="section-index">05 / CONTACT</span>
          <h2>Have something<br />in mind?</h2>
          <p>
            I'm always interested in discussing projects, ideas,
            and opportunities to learn together.
          </p>

          <a
            className="button button-dark"
            href="mailto:dhanraj24beit@student.mes.ac.in"
          >
            <Mail size={16} />
            Send me an email
            <ArrowUpRight size={16} />
          </a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">D</span>
          <span>dhanraj<span className="brand-dot">.</span></span>
        </a>

        <span className="footer-note">
          Designed & built with intention.
        </span>

        <div className="social-links">
  <a
    href="https://github.com/dhanraj24beit-svg/"
    target="_blank"
    rel="noreferrer"
  >
    GitHub <ArrowUpRight size={13} />
  </a>

  <a
    href="https://www.linkedin.com/in/dhanraj-jena-140a3b426/"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn <ArrowUpRight size={13} />
  </a>
</div>
      </footer>
    </div>
  );
}

export default App;
