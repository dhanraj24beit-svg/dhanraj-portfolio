import { ArrowUpRight, FileText, Menu, Terminal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Arsenal", href: "#arsenal" },
  { label: "Projects", href: "#projects" },
  { label: "Lab", href: "#lab" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onToggleTerminal, terminalOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
      setScrollPct(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="navbar-wrap">
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />
      <div className="container navbar">
        <a className="brand" href="#home" aria-label="Dhanraj Jena home">
          <span className="brand-mark">D</span>
          <span className="brand-name">
            Dhanraj Jena<span className="brand-dot">.</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className={`nav-icon-btn ${terminalOpen ? "is-active" : ""}`}
            onClick={onToggleTerminal}
            aria-expanded={terminalOpen}
            aria-label="Toggle developer terminal"
            title="Toggle developer terminal"
          >
            <Terminal size={15} />
            <span className="hide-sm">Shell</span>
          </button>

          <a
            className="nav-resume-btn hide-sm"
            href={PROFILE.resumePath}
            target="_blank"
            rel="noreferrer"
          >
            <FileText size={14} />
            Resume
          </a>

          <a className="nav-cta hide-sm" href="#contact">
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <nav className="mobile-nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
