import { Link, NavLink } from "react-router";

export function Navigation() {
  return (
    <header className="site-frame site-header">
      <Link className="brand" to="/"><img src="/tracker-icon.png" width="96" height="96" alt="" />Logic Pro Tracker</Link>
      <nav aria-label="Main">
        <NavLink to="/features">Features</NavLink>
        <NavLink to="/download">Download</NavLink>
      </nav>
    </header>
  );
}
