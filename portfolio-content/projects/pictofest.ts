import type { Project } from "../types";

export const pictofest: Project = {
  slug: "pictofest",
  name: "Pictofest",
  tagline: "The website for Pictoreal's annual art festival",
  shortDescription:
    "Full-stack platform for Pictoreal's annual art festival, used by 2,500+ people to explore exhibitions, events and workshops.",
  detailedDescription:
    "Pictofest is the full-stack platform for Pictoreal's annual art festival. More than 2,500 users use it to explore exhibitions, events, and workshops. It combines a responsive Next.js interface with backend APIs and optimized image storage on AWS.",
  status: "Live",
  categories: ["web", "backend"],
  technologies: ["Next.js", "Express.js", "PostgreSQL", "Tailwind CSS", "AWS EC2", "AWS S3"],
  githubUrl: "https://github.com/Pictoreal-Organization/Pictofest_Frontend_Live",
  liveUrl: "https://pictofest.in",

  logo: "logo.png",
  // cover: "cover.png",
  screenshots: [],

  theme: { accent: "#F2994A", soft: "#FFF1DC", device: "browser" },
  stats: [{ value: "2,500+", label: "users" }],

  features: [
    "Explore exhibitions, events, and workshops",
    "Responsive UI for phones, tablets, and desktops",
    "Backend APIs",
    "Optimized image storage on AWS S3",
  ],
  architecture: [
    { label: "Next.js frontend" },
    { label: "Express.js APIs", detail: "on AWS EC2" },
    { label: "PostgreSQL" },
    { label: "Images on AWS S3" },
  ],
  challenges: [],
  contribution: [
    "Implemented the responsive UI",
    "Built backend APIs",
    "Set up optimized image storage using AWS EC2 and S3",
  ],
};
