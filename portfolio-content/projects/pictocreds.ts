import type { Project } from "../types";

export const pictocreds: Project = {
  slug: "pictocreds",
  name: "PictoCreds",
  tagline: "CCA tracking for a 400+ member club",
  shortDescription:
    "A CCA tracking app that manages attendance and contribution records for 400+ club members.",
  detailedDescription:
    "PictoCreds is a mobile application for tracking CCA participation. It manages attendance and contribution records for 400+ club members, with real-time updates, team-wise activity logs, and centralized management for the people running the club.",
  status: "On Google Play",
  categories: ["mobile", "backend"],
  technologies: ["Flutter", "Firebase", "Node.js", "Express.js", "MongoDB"],
  githubUrl: null, // ← paste your repository link here, e.g. "https://github.com/you/repo"
  liveUrl: null,
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.pictoreal.pictocreds",

  // Files you drop into portfolio-content/assets/projects/pictocreds/
  // cover: "cover.png",            // optional wide image for cards (16:10)
  logo: "logo.png",              // optional logo
  // Files you drop into portfolio-content/assets/projects/pictocreds/screenshots/
  // Leave [] to show every image found in that folder automatically.
  screenshots: [],

  theme: { accent: "#1B3F9B", soft: "#DCE8FF", device: "phone" },
  stats: [
    { value: "400+", label: "club members tracked" },
  ],

  features: [
    "Attendance and contribution records for 400+ members",
    "Real-time updates",
    "Team-wise activity logs",
    "Centralized management",
  ],

  // Simple flow diagram. Edit the labels to match your real architecture.
  architecture: [
    { label: "Flutter app" },
    { label: "Firebase" },
    { label: "Node.js + Express API" },
    { label: "MongoDB" },
  ],

  // ── Add these when you want them to appear (empty = section hidden) ──
  // problem: "What problem did the club have before this app?",
  // solution: "How does PictoCreds solve it?",
  challenges: [
    // { title: "A hard problem you hit", solution: "How you solved it" },
  ],
  contribution: [
    // "What you built, in one line each",
  ],
};
