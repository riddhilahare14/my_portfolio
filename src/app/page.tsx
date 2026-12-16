import { hasResume } from "@/lib/assets";
import { Hero } from "@/components/Hero";
import { Bento } from "@/components/Bento";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Toolkit } from "@/components/Toolkit";
import { GithubActivity } from "@/components/GithubActivity";
import { Exploring } from "@/components/Exploring";
import { CtaCard } from "@/components/CtaCard";

export const revalidate = 3600;

export default function Home() {
  return (
    <>
      <Hero resumeAvailable={hasResume()} />
      <Bento />
      <FeaturedProjects />
      <ExperienceSection />
      <Toolkit />
      <GithubActivity />
      <Exploring />
      <CtaCard />
    </>
  );
}
