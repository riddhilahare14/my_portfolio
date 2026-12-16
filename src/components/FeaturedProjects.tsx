import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedViews } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";
import { SectionTitle } from "./decor";
import { Reveal } from "./Reveal";

export function FeaturedProjects() {
  const views = getFeaturedViews();
  return (
    <section id="projects" className="container-x pt-20" aria-labelledby="featured-title">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div id="featured-title"><SectionTitle sub="Four projects I'm proud of, from mobile apps to full-stack platforms.">My Projects</SectionTitle></div>
          <Link href="/projects" className="btn btn-ghost">All projects <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {views.map((v, i) => <ProjectCard key={v.project.slug} {...v} priority={i < 2} />)}
        </div>
      </Reveal>
    </section>
  );
}
