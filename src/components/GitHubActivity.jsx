import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { FALLBACK_GITHUB_REPOS, PROFILE } from "../data/portfolioData";
import { GitHubIcon } from "./BrandIcons";

const CACHE_KEY = "dhanraj_github_repos_v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

export default function GitHubActivity() {
  const [repos, setRepos] = useState(FALLBACK_GITHUB_REPOS);
  const [sourceState, setSourceState] = useState("loading");

  useEffect(() => {
    let active = true;

    async function loadRepos() {
      try {
        const cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.data)) {
            if (active) {
              setRepos(cached.data);
              setSourceState("cached");
            }
            return;
          }
        }
      } catch {
        // Ignore storage read errors
      }

      try {
        const res = await fetch(
          `https://api.github.com/users/${PROFILE.handle}/repos?sort=updated&per_page=6`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) throw new Error("Empty");

        if (active) {
          setRepos(data);
          setSourceState("live");
        }
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ ts: Date.now(), data })
          );
        } catch {
          // Ignore storage write errors
        }
      } catch {
        if (active) {
          setRepos(FALLBACK_GITHUB_REPOS);
          setSourceState("fallback");
        }
      }
    }

    loadRepos();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="section" id="github">
      <div className="container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-index">06 / GITHUB ACTIVITY</span>
            <h2>Public repositories &amp; open-source code.</h2>
          </div>

          <div className="github-head-right">
            <span className="cache-pill">
              {sourceState === "live"
                ? "Live GitHub API"
                : sourceState === "cached"
                ? "Cached GitHub API"
                : "Verified Snapshot"}
            </span>
            <a
              className="btn btn-secondary"
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon size={15} />
              @{PROFILE.handle}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="github-grid">
          {repos.slice(0, 6).map((repo) => (
            <a
              className="github-card"
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
            >
              <div className="github-card-top">
                <span className="github-repo-name">{repo.name}</span>
                <ArrowUpRight size={14} className="github-arrow" />
              </div>
              <p className="github-repo-desc">
                {repo.description || "Public repository on GitHub."}
              </p>
              <div className="github-card-meta">
                <span>{repo.language || "Code"}</span>
                <span className="github-stat">
                  <Star size={12} /> {repo.stargazers_count ?? 0}
                </span>
                <span className="github-stat">
                  <GitFork size={12} /> {repo.forks_count ?? 0}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
