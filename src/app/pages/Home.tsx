import { Link } from "react-router";
import { Download, ZoomIn } from "lucide-react";

const featureCards = [
  {
    title: "Session Tracking",
    description:
      "Automatically log work time, total time, and inactive time across all your Logic Pro projects.",
  },
  {
    title: "Plugin Analytics",
    description:
      "See which plugins you reach for most, organized by category and weighted by session time.",
  },
  {
    title: "Project Library",
    description:
      "Browse every project with BPM, key, time signature, track count, and modification dates at a glance.",
  },
  {
    title: "Bounce Management",
    description:
      "Preview, tag, and organize bounce files across all your projects in one place.",
  },
  {
    title: "Insights & Export",
    description:
      "Heatmaps, progress charts, and time breakdowns. Export session timesheets to CSV for easy invoicing.",
  },
  {
    title: "Completely Private",
    description:
      "Everything stays on your Mac. No cloud, no telemetry, no account required.",
  },
];

export function Home() {
  return (
    <div className="site-frame">
      <section className="overview">
        <div className="overview-copy">
          <h1>Logic Pro Tracker</h1>
          <p className="intro">Track your Logic Pro sessions, project progress, plugins, and bounces on your Mac.</p>
          <Link className="action download-action" to="/download"><Download size={16} aria-hidden="true" /> Download for macOS</Link>
        </div>
        <img className="reel" src="/tracker-reel.webp" width="768" height="768" alt="A clear glass tape reel with an oxide-red cue mark" />
      </section>
      <figure className="screen product-screen">
        <a href="/images/overview-dashboard-dark.png" className="screen-link" aria-label="Open full-size overview dashboard screenshot">
          <img src="/images/overview-dashboard-dark.png" width="2200" height="1442"
          alt="The dark Overview in Logic Pro Tracker showing report filters, work and idle time, sessions, and daily activity" />
          <span className="zoom-mark" aria-hidden="true"><ZoomIn size={17} /></span>
        </a>
        <figcaption>Overview dashboard · sample workspace</figcaption>
      </figure>
      <section className="feature-index">
        <div className="section-header">
          <h2>Features</h2>
          <Link className="text-link" to="/features">Explore features</Link>
        </div>
        <div className="item-list">
          {featureCards.map((feature) => (
            <div key={feature.title}>
              <h3>{feature.title}</h3><p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
