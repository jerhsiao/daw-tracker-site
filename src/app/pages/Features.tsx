import { ZoomIn } from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";

type FeatureHighlight = {
  title: string;
  description: string;
  image?: string;
};

type FeatureTab = {
  value: string;
  label: string;
  title: string;
  description: string;
  imagePath: string;
  highlights: FeatureHighlight[];
};

const featureTabs: FeatureTab[] = [
  {
    value: "overview",
    label: "Overview",
    title: "Overview Dashboard",
    description:
      "Filter your sessions by date, folder, or project stage. Switch between work time, idle time, and total time.",
    imagePath: "/images/overview-dashboard.png",
    highlights: [
      {
        title: "Time Tracking",
        description:
          "Track work time and idle time per session. Set the idle threshold in seconds or minutes.",
      },
      {
        title: "Progress Charts",
        description:
          "Visualize project growth over time with charts for tracks, audio files, and bounces.",
      },
      {
        title: "Activity Heatmap",
        image: "/images/activity-heatmap-dark.png",
        description:
          "See tracked time by when sessions started, from individual hours to a full year. Totals include idle time.",
      },
      {
        title: "Billing Export",
        description:
          "Export session timesheets to CSV with duration, active time, project stage, and notes for easy invoicing.",
      },
    ],
  },
  {
    value: "plugins",
    label: "Plugins",
    title: "Plugin Analytics",
    description:
      "Discover which plugins you use most across your projects. Analyze usage by folder, stage, and date range.",
    imagePath: "/images/plugins-analytics.png",
    highlights: [
      {
        title: "Auto-Categorization",
        description:
          "Plugins are grouped by type (Instrument, Audio FX, MIDI FX) and can be re-assigned when auto-detection is wrong.",
      },
      {
        title: "Usage Charts",
        description:
          "Rank plugins by how many projects use them, or compare counts by folder and stage.",
      },
    ],
  },
  {
    value: "library",
    label: "Library",
    title: "Project Library",
    description:
      "Browse your Logic projects by tempo, key, time signature, track count, or file size.",
    imagePath: "/images/project-library.png",
    highlights: [
      {
        title: "Rich Metadata",
        description:
          "Review BPM, key, time signature, and track count for every project at a glance.",
      },
      {
        title: "Advanced Filtering",
        description:
          "Filter by stage, key, time signature, BPM range, and search text to find projects fast.",
      },
      {
        title: "Distribution Charts",
        description:
          "Understand your catalog with charts showing BPM, key, and time signature distributions.",
      },
    ],
  },
  {
    value: "deliverables",
    label: "Deliverables",
    title: "Bounce Deliverables",
    description:
      "Manage bounce files in one place with inline playback, custom tags, and project-linked metadata.",
    imagePath: "/images/bounce-deliverables.png",
    highlights: [
      {
        title: "Audio Playback",
        description:
          "Preview bounce files directly in the app with quick play and stop controls.",
      },
      {
        title: "Custom Tags",
        description:
          "Tag bounces to organize versions, stems, and final mixes, then filter by tag.",
      },
    ],
  },
  {
    value: "projects",
    label: "Projects",
    title: "Project Detail",
    description:
      "Pick up where you left off with the latest session, bounce, and pinned note. Project totals and history follow below.",
    imagePath: "/images/project-detail.png",
    highlights: [
      {
        title: "Session History",
        description:
          "See timestamps and duration for every session to understand your time investment.",
      },
      {
        title: "Progress Tracking",
        description:
          "Review how track and audio file counts evolve over time for each project.",
      },
      {
        title: "Project Notes",
        description:
          "Capture version notes, client requests, and production ideas alongside your project data.",
      },
    ],
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Add Your Projects",
    description:
      "Launch Logic Pro Tracker and point it at your Logic projects folder. A quick scan imports all your project metadata.",
  },
  {
    step: "2",
    title: "Work as Usual",
    description:
      "Open Logic Pro and produce normally. Tracker detects your active project and logs sessions automatically in the background.",
  },
  {
    step: "3",
    title: "Review Your Data",
    description:
      "Open Overview for session hours, or select a project for its plugins, recent saves, and bounces.",
  },
];

function FeatureSection({ tab }: { tab: FeatureTab }) {
  return (
    <TabsContent value={tab.value} className="feature-panel">
      <div className="feature-detail">
        <h2>{tab.title}</h2>
        <p className="intro">{tab.description}</p>
        <dl className="feature-details-list">
          {tab.highlights.map((item) => (
            <div key={item.title}><dt>{item.image ? <a className="text-link" href={item.image} aria-label="Open full-size activity heatmap">{item.title}</a> : item.title}</dt><dd>{item.description}</dd></div>
          ))}
        </dl>
      </div>
      <figure className="screen">
        <a href={tab.imagePath} className="screen-link" aria-label={`Open full-size ${tab.title} screenshot`}>
          <img src={tab.imagePath} alt={`${tab.title} in Logic Pro Tracker`} />
          <span className="zoom-mark" aria-hidden="true"><ZoomIn size={17} /></span>
        </a>
        <figcaption>Sample workspace</figcaption>
      </figure>
    </TabsContent>
  );
}

export function Features() {
  return (
    <div className="site-frame content-page">
      <h1>Features</h1>
      <Tabs defaultValue="overview">
        <TabsList className="feature-tabs" aria-label="App features">
          {featureTabs.map((tab) => <TabsTrigger key={tab.value} value={tab.value}>{tab.label}</TabsTrigger>)}
        </TabsList>
        {featureTabs.map((tab) => <FeatureSection key={tab.value} tab={tab} />)}
      </Tabs>
      <section className="feature-index">
        <h2>How It Works</h2>
        <ol className="item-list steps">
          {howItWorks.map((item) => (
            <li key={item.step}><h3>{item.title}</h3><p>{item.description}</p></li>
          ))}
        </ol>
      </section>
    </div>
  );
}
