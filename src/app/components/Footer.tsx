import { Link } from "react-router";

import { releaseVersion } from "../release";

export function Footer() {
  return (
    <footer className="site-frame site-footer">
      <Link to="/">Logic Pro Tracker</Link>
      <p>Built by Jeremy JX Hsiao &middot; v{releaseVersion}</p>
    </footer>
  );
}
