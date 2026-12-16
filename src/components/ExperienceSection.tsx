import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experience } from "@content/experience/experience";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { SectionTitle } from "./decor";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  return (
    <section className="container-x pt-20" aria-labelledby="exp-title">
      <Reveal>
        <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
          <div>
            <div id="exp-title"><SectionTitle sub="Where I've worked on real systems, from risk analytics to pet-care platforms.">Experience</SectionTitle></div>
            <Link href="/experience" className="btn btn-ghost mt-6">Full experience <ArrowRight size={16} aria-hidden /></Link>
          </div>
          <ExperienceTimeline items={experience} bulletLimit={2} />
        </div>
      </Reveal>
    </section>
  );
}
