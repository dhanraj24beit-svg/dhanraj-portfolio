import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "", website: "" });
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot spam check
    if (form.website.trim()) {
      setStatus({ type: "success", text: "Message received." });
      return;
    }

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (name.length < 2) {
      setStatus({ type: "error", text: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (message.length < 10) {
      setStatus({ type: "error", text: "Please write a message of at least 10 characters." });
      return;
    }

    setStatus({ type: "submitting", text: "Sending message..." });

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio Inquiry from ${name}`,
        }),
      });

      if (!res.ok) throw new Error("Submission failed");
      setStatus({
        type: "success",
        text: "Thanks for reaching out! Your message has been sent.",
      });
      setForm({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus({
        type: "error",
        text: "Direct form relay is unavailable right now. Use the email button on the left to send directly.",
      });
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-index">07 / CONTACT</span>
            <h2>Let&apos;s build something meaningful.</h2>
            <p className="contact-lead">
              Open to software engineering internships, hackathon
              collaborations, and full-stack or AI/ML project discussions.
            </p>

            <div className="contact-channels">
              <div className="email-box">
                <a href={`mailto:${PROFILE.email}`} className="email-link">
                  <Mail size={16} />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="contact-socials">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <GitHubIcon size={15} />
                  GitHub <ArrowUpRight size={14} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <LinkedInIcon size={15} />
                  LinkedIn <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              name="website"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
              className="hp-field"
              aria-hidden="true"
            />

            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell me about your project, role, or idea..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>

            {status.text && (
              <p
                className={`form-status ${
                  status.type === "error"
                    ? "is-error"
                    : status.type === "success"
                    ? "is-success"
                    : ""
                }`}
                role="status"
              >
                {status.text}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary submit-btn"
              disabled={status.type === "submitting"}
            >
              <Send size={15} />
              {status.type === "submitting" ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
