import fs from "node:fs";
import path from "node:path";
import type { Project } from "@content/types";
import { profile } from "@content/profile/profile";

// Server-only helpers
const contentRoot = path.join(process.cwd(), "portfolio-content");
const IMAGE_EXT = /\.(png|jpe?g|webp|avif|gif|svg)$/i;

const exists = (...p: string[]) =>
  fs.existsSync(path.join(contentRoot, ...p));

export const hasResume = () => exists("profile", "resume.pdf");

export const RESUME_URL = "/resume.pdf";

export function getProfileImage(): string | null {
  return exists("assets", "profile", profile.profilePicture)
    ? `/content-assets/profile/${profile.profilePicture}`
    : null;
}

export function getCompanyLogo(file?: string): string | null {
  return file && exists("assets", "companies", file)
    ? `/content-assets/companies/${file}`
    : null;
}

const projectFile = (slug: string, file?: string) =>
  file && exists("assets", "projects", slug, file)
    ? `/content-assets/projects/${slug}/${file}`
    : null;

export const getLogo = (p: Project) => projectFile(p.slug, p.logo);

export function getScreenshots(p: Project): { src: string; alt: string }[] {
  const dir = path.join(
    contentRoot,
    "assets",
    "projects",
    p.slug,
    "screenshots"
  );

  let files = p.screenshots.filter((f) =>
    fs.existsSync(path.join(dir, f))
  );

  if (p.screenshots.length === 0 && fs.existsSync(dir)) {
    files = fs.readdirSync(dir).filter((f) => IMAGE_EXT.test(f)).sort();
  }

  return files.map((f) => ({
    src: `/content-assets/projects/${p.slug}/screenshots/${f}`,
    alt: `${p.name} screenshot: ${f
      .replace(/\.[^.]+$/, "")
      .replace(/[-_]+/g, " ")}`,
  }));
}
