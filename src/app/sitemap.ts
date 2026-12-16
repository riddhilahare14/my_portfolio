import type { MetadataRoute } from "next";
import { profile } from "@content/profile/profile";
import { projects } from "@content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.siteUrl.replace(/\/$/, "");
  const pages = ["", "/projects", "/experience", "/about", "/contact", ...projects.map((p) => `/projects/${p.slug}`)];
  return pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date(), priority: p === "" ? 1 : p.startsWith("/projects/") ? 0.7 : 0.8 }));
}
