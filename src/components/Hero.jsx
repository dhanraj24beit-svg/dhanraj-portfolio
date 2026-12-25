import { ArrowDown, ArrowUpRight, Download, Terminal } from "lucide-react";
import { lazy, Suspense } from "react";
import { PROFILE } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import DeveloperTerminal from "./DeveloperTerminal";

const AmbientField = lazy(() => import("./AmbientField"));

export default function Hero({ terminalOpen, onToggleTerminal }) {
  return (
    <section className="hero-section" id="home">
      <Suspense fallback={null}>
        <AmbientField />
      </Suspense>
      <div className="hero-grid-overlay" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="pulse-dot" aria-hidden="true" />
            <span>B.TECH IT · PILLAI COLLEGE OF ENGINEERING · CLASS OF 2028</span>
          </div>

          <p className="hero-identity">{PROFILE.name}</p>

          <h1 className="hero-headline">
            Building Intelligent{" "}
            <span className="hero-headline-accent">Digital Experiences</span>{" "}
            Through Code.
          </h1>

          <p className="hero-description">{PROFILE.subheadline}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore My Work <ArrowUpRight size={16} />
            </a>

            <a
              className="btn btn-secondary"
              href={PROFILE.resumePath}
              download="Dhanraj_Jena_Resume.pdf"
            >
              <Download size={15} />
              Download Resume
            </a>

            <button
              type="button"
              className={`btn btn-ghost ${terminalOpen ? "is-active" : ""}`}
              onClick={onToggleTerminal}
            >
              <Terminal size={15} />
              {terminalOpen ? "Close Terminal" : "Developer Shell"}
            </button>
          </div>

          {terminalOpen && (
            <div className="hero-terminal-wrap">
              <DeveloperTerminal compact />
            </div>
          )}

          <div className="hero-socials">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-pill"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
              <ArrowUpRight size={13} />
            </a>
            <span className="hero-location">{PROFILE.location}</span>
          </div>
        </div>

        <div className="hero-portrait-col">
          <div className="portrait-frame">
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-border-accent" aria-hidden="true" />
            <img
              src={PROFILE.heroPortrait}
              alt="Dhanraj Laxman Jena portrait"
              className="portrait-img"
              width="480"
              height="600"
              loading="eager"
              fetchPriority="high"
            />
            <div className="portrait-caption">
              <span className="caption-mono">01 / IDENTITY</span>
              <span className="caption-text">Full-Stack · AI/ML · Systems</span>
            </div>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll to About section">
        <ArrowDown size={14} />
        <span>SCROLL TO EXPLORE</span>
      </a>
    </section>
  );
}
