import { Compass } from "lucide-react";
import { profile } from "@content/profile/profile";
import { Sparkle } from "./decor";
import { Reveal } from "./Reveal";

export function Exploring() {
  return (
    <section className="container-x pt-20" aria-labelledby="explore-title">
      <Reveal>
        <div className="relative overflow-hidden rounded-xl2 bg-navy p-8 text-white shadow-lift sm:p-10">
          <Sparkle className="absolute right-8 top-8 text-accent" size={28} />
          <div className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:items-center">
            <div>
              <Compass className="text-accent" aria-hidden />
              <h2 id="explore-title" className="mt-3 font-display text-3xl font-bold">Currently exploring</h2>
              <p className="mt-2 text-white/70">What I&apos;m reading, practicing and building toward right now.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {profile.exploring.map((x) => (
                <li key={x} className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 font-display font-semibold">{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
