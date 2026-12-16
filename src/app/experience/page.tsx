import type { Metadata } from "next";
import { Trophy } from "lucide-react";
import { profile } from "@content/profile/profile";
import { experience, leadership, achievements } from "@content/experience/experience";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SectionTitle, Sparkle } from "@/components/decor";
import { CtaCard } from "@/components/CtaCard";

export const metadata: Metadata = {
  title: "Experience",
  description: `Work experience, leadership and achievements of ${profile.name}: Barclays, Tails & Tales, Pictoreal and hackathons.`,
  openGraph: { title: `Experience | ${profile.name}` },
};

export default function ExperiencePage() {
  return (
    <div className="container-x pt-10">
      <SectionTitle sub="Internships, leadership and recognition so far.">Experience</SectionTitle>
      <div className="mt-10"><ExperienceTimeline items={experience} /></div>

      <h2 className="mt-20 font-display text-2xl font-bold text-navy sm:text-3xl">Leadership</h2>
      <span className="mt-3 block h-1 w-12 rounded-full bg-royal" />
      <div className="mt-8"><ExperienceTimeline items={leadership} /></div>

      <h2 className="mt-20 font-display text-2xl font-bold text-navy sm:text-3xl">Achievements</h2>
      <span className="mt-3 block h-1 w-12 rounded-full bg-royal" />
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {achievements.map((a) => (
          <li key={a.title + a.issuer} className="card relative overflow-hidden p-6">
            <Sparkle className="absolute right-4 top-4 text-accent" size={18} />
            <Trophy className="text-royal" aria-hidden />
            <p className="mt-4 font-display text-lg font-bold text-navy">{a.title}</p>
            <p className="mt-1 text-sm text-muted">{a.issuer}</p>
            {a.year && <p className="mt-3 font-mono text-xs text-royal">{a.year}</p>}
          </li>
        ))}
      </ul>
      <CtaCard />
    </div>
  );
}
