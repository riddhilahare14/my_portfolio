// Shape of the data files. You normally never need to edit this file.

export type Category = "web" | "mobile" | "backend" | "other";

export interface Project {
  /** URL slug: the page will live at /projects/<slug>. Must match the asset folder name. */
  slug: string;
  name: string;
  /** One short line under the name. */
  tagline?: string;
  /** 1–2 sentences, shown on cards. */
  shortDescription: string;
  /** Longer paragraph, shown in the case-study "Overview". Leave "" to hide. */
  detailedDescription?: string;
  /** Shown as a small label, e.g. "Live", "On Google Play", "Completed", "In progress". */
  status: string;
  /** Which filters this project appears under. Can have more than one. */
  categories: Category[];
  technologies: string[];
  /** Real links. Use null if you do not have one — the button is hidden automatically. */
  githubUrl: string | null;
  liveUrl: string | null;
  playStoreUrl?: string | null;
  /** Filenames inside portfolio-content/assets/projects/<slug>/ */
  logo?: string;
  cover?: string;
  /** Filenames inside portfolio-content/assets/projects/<slug>/screenshots/ */
  screenshots: string[];
  /** Look of the illustrated placeholder shown until you add real screenshots. */
  theme: { accent: string; soft: string; device: "phone" | "browser" };
  /** Big numbers for the case study header, e.g. { value: "400+", label: "members" } */
  stats?: { value: string; label: string }[];
  /** Each section below is HIDDEN when empty, so nothing fake is ever shown. */
  problem?: string;
  solution?: string;
  features: string[];
  /** Simple left-to-right flow diagram. */
  architecture?: { label: string; detail?: string }[];
  challenges: { title: string; solution: string }[];
  contribution: string[];
  /** true = the case study shows a "draft" reminder while you run it locally (never on the live site). */
  draft?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  summary?: string;
  bullets: string[];
  /** Filename inside portfolio-content/assets/companies/ (optional) */
  logo?: string;
}

export interface Achievement {
  title: string;
  issuer: string;
  year?: string;
  detail?: string;
}

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  location: string;
  email: string;
  heroTitle: string;
  heroIntro: string;
  focus: string[];
  status: string;
  aboutShort: string;
  aboutLong: string;
  siteUrl: string;
  /** Filename inside portfolio-content/assets/profile/ (optional) */
  profilePicture: string;
  resumeFileName: string;
  github: { username: string; url: string; showActivity: boolean; featuredRepos: string[] };
  linkedin: string;
  otherSocials: { label: string; url: string }[];
  highlights: { value: string; label: string; detail: string }[];
  education: { degree: string; school: string; scores: { label: string; value: string }[] };
  interests: string[];
  exploring: string[];
  languageLearning: string;
  skills: Record<string, string[]>;
}
