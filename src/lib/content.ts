import { projects, featuredSlugs } from "@content/projects";
import { getLogo } from "./assets";
import type { ProjectView } from "@/components/ProjectCard";

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const toView = (p: (typeof projects)[number]): ProjectView => ({
  project: p,
  cover: null,
  logo: getLogo(p),
});

export const getAllViews = () => projects.map(toView);

export const getFeaturedViews = () =>
  featuredSlugs
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => !!p)
    .map(toView);
