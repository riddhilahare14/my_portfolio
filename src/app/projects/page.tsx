import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@content/profile/profile";
import { getAllViews } from "@/lib/content";
import { ProjectGrid } from "@/components/ProjectGrid";
import { GithubIcon, Sparkle, SectionTitle, Wave } from "@/components/decor";

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects by ${profile.name}: mobile apps, full-stack platforms and backend systems.`,
  openGraph: { title: `Projects | ${profile.name}` },
};

export default function ProjectsPage() {
  return (
    <div className="container-x pt-10">
      <SectionTitle sub="Case studies of the apps and platforms I've built. Filter by what you're curious about.">Projects</SectionTitle>
      <div className="mt-10"><ProjectGrid views={getAllViews()} githubUrl={profile.github.url} /></div>

      <section aria-labelledby="beyond" className="relative mt-20 overflow-hidden rounded-xl2 bg-navy p-8 text-white shadow-lift sm:p-12">
        <Wave pos="tr" className="opacity-30" /><Sparkle className="absolute bottom-8 right-10 text-accent" size={28} />
        <GithubIcon className="relative h-9 w-9 text-accent" />
        <h2 id="beyond" className="relative mt-4 font-display text-3xl font-bold">Beyond the Featured Projects</h2>
        <p className="relative mt-3 max-w-xl text-white/75">There&apos;s more on GitHub: smaller experiments, coursework and works in progress. Every public repository is one click away.</p>
        <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="btn relative mt-6 bg-white text-navy hover:bg-accent">Explore @{profile.github.username} <ArrowUpRight size={16} aria-hidden /></a>
      </section>
    </div>
  );
}
