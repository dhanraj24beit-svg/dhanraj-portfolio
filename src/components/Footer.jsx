import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand" href="#home">
          <span className="brand-mark">D</span>
          <span className="brand-name">
            Dhanraj Jena<span className="brand-dot">.</span>
          </span>
        </a>

        <p className="footer-note">
          Built with React, Vite &amp; Three.js · Pillai College of Engineering
        </p>

        <div className="footer-links">
          <a href={PROFILE.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={13} />
          </a>
          <a href={PROFILE.resumePath} target="_blank" rel="noreferrer">
            Resume <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
