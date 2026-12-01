import { Download as DownloadIcon } from "lucide-react";
import { releaseVersion } from "../release";

const dmgUrl = import.meta.env.VITE_DMG_URL?.trim() ||
  `/downloads/v${releaseVersion}/Logic_Pro_Tracker.dmg`;

export function Download() {
  return (
    <div className="site-frame content-page download-page">
      <h1>Download Logic Pro Tracker</h1>
      <div className="download-release">
        <img src="/tracker-icon.png" width="96" height="96" alt="" />
        <div>
          <h2>Version {releaseVersion}</h2>
          <p>Apple silicon · DMG</p>
          <small>Built for macOS 11 and later. Tested on macOS 26.</small>
        </div>
        <a className="action download-action" href={dmgUrl} download="Logic_Pro_Tracker.dmg">
          <DownloadIcon size={16} aria-hidden="true" /> Download for macOS
        </a>
      </div>
      <div className="installation">
        <section aria-labelledby="install-title">
          <h2 id="install-title">Installation</h2>
          <ol>
            <li>Open the disk image and drag Logic Pro Tracker to Applications.</li>
            <li>Launch the app and choose your Logic projects folder. Allow Automation access if macOS asks.</li>
          </ol>
          <p>This release is ad-hoc signed. Apple hasn’t notarized it. If macOS can’t verify the developer, follow <a href="https://support.apple.com/en-us/102445">Apple’s instructions for opening downloaded apps</a>.</p>
          <p>Your sessions are stored on your Mac. The app is free. <a href="https://ko-fi.com/jeremyhsiao">Support development on Ko-fi</a>.</p>
        </section>
        <figure className="screen">
          <a className="screen-link" href="/images/overview-dashboard-dark.png" aria-label="Open full-size screenshot of the Mac app">
            <img src="/images/overview-dashboard-dark.png" width="2200" height="1442" alt="The macOS app in dark mode with report filters and daily work time in a sample workspace." />
          </a>
        </figure>
      </div>
    </div>
  );
}
