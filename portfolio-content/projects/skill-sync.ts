import type { Project } from "../types";

// DRAFT: the basics below come from the folder names and tech in your SkillSync_FB repository.
// Please edit them so they describe exactly what the app does.
export const skillSync: Project = {
  slug: "skill-sync",
  name: "Skill Sync",
  tagline: "Where skills meet collaboration",
  shortDescription:
    "A mobile app where skills meet collaboration, built with React Native (Expo), Node.js and MongoDB.",
  detailedDescription: "", // ← write 2–4 sentences about what Skill Sync does
  status: "Completed",
  categories: ["mobile", "backend"],
  technologies: ["React Native", "Expo", "Node.js", "Express.js", "MongoDB", "Socket.io", "Firebase"],
  githubUrl: "https://github.com/rvvPICT/SkillSync_FB",
  liveUrl: null,

  logo: "logo.png",
  // cover: "cover.png",
  screenshots: [],

  theme: { accent: "#7E6FDB", soft: "#ECE8FF", device: "phone" },

  // Based on the screens/folders in the repository — edit to match the real app.
  features: [
    "Sign in and sign up",
    "Choose your skills and domains",
    "Browse project listings",
    "Q&A page",
    "Search",
    "User profiles with avatars",
  ],
  architecture: [
    { label: "React Native (Expo) app" },
    { label: "Node.js + Express API" },
    { label: "MongoDB" },
  ],
  challenges: [],
  contribution: [],
  draft: true,
};
