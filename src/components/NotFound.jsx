import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <div className="not-found-code">
          <Terminal size={18} />
          <span>HTTP 404 · ROUTE NOT FOUND</span>
        </div>
        <h1>This route doesn&apos;t exist.</h1>
        <p>
          The page you requested could not be found. Return to the main
          portfolio to explore my projects, engineering lab, and resume.
        </p>
        <a className="btn btn-primary" href="/">
          <ArrowLeft size={15} /> Back to Portfolio
        </a>
      </div>
    </main>
  );
}
