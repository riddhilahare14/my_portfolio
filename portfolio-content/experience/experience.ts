import type { Achievement, ExperienceItem } from "../types";

// ── Work experience (newest first) ──
export const experience: ExperienceItem[] = [
  {
    id: "barclays",
    role: "Technology Intern",
    company: "Barclays",
    period: "June 2026 – August 2026",
    summary: "Automation and monitoring tools for end-of-day (EOD) risk workflows.",
    bullets: [
      "Automated data analysis for end-of-day (EOD) risk workflows by extracting and processing context-comparison metrics across books, instruments, trades, and positions.",
      "Developed EOD trend analysis and garbage collection (GC) health analysis utilities across Hong Kong, London, and New York trading regions.",
      "Implemented retry handling for transient failures and automated result distribution through email-based reporting.",
      "Built a Streamlit dashboard with anomaly detection and risk-scoring for proactive production monitoring.",
    ],
    // logo: "barclays.png",   // put the file in portfolio-content/assets/companies/
  },
  {
    id: "tails-and-tales",
    role: "Tech Lead Intern",
    company: "Tails & Tales Pvt. Ltd.",
    period: "December 2025 – February 2026",
    summary: "Backend lead for the Eternal Pet Care platform.",
    bullets: [
      "Led backend development for the Eternal Pet Care platform using REST APIs.",
      "Designed a 45+ table PostgreSQL schema using Prisma ORM.",
      "Built OTP authentication, subscription management, and Razorpay payment workflows.",
      "Configured AWS EC2 and S3 infrastructure.",
    ],
  },
];

// ── Leadership ──
export const leadership: ExperienceItem[] = [
  {
    id: "pictoreal",
    role: "Technical Head",
    company: "Pictoreal Volume 28",
    period: "Pictoreal, PICT",
    summary: "Led the technical team of the club.",
    bullets: [
      "Led a technical team of 100+ members.",
      "Organized development workflows.",
      "Worked on event websites and internal club platforms.",
    ],
  },
];

// ── Achievements ──
export const achievements: Achievement[] = [
  { title: "Second Runner-up", issuer: "Hack the Flame, Ignite Room", year: "2025" },
  { title: "Finalist", issuer: "Innovation Software Hackathon, Cummins", year: "2025" },
  { title: "JLPT N5", issuer: "Japanese Language Proficiency Test" },
];
