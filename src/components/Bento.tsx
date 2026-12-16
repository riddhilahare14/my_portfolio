import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import { profile } from "@content/profile/profile";
import { achievements } from "@content/experience/experience";
import { getProfileImage } from "@/lib/assets";
import { ProfileAvatar } from "./ProfileAvatar";
import { Sparkle, Squiggle, Wave } from "./decor";
import { Reveal } from "./Reveal";

export function Bento() {
  const [cgpa, picto, fest, lead, barclays] = profile.highlights;
  const bars = [30, 52, 40, 68, 58, 84, 100];
  return (
    <section className="container-x pt-10" aria-label="Highlights">
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[auto_auto_auto]">
          {/* About */}
          <article className="card relative overflow-hidden p-6 sm:col-span-2 lg:row-span-2 sm:p-8">
            <Wave pos="bl" className="!h-[16%] !w-[30%] opacity-60" />
            <div className="relative grid items-center gap-6 sm:grid-cols-[1fr_190px]">
              <div>
                <h2 className="font-display text-3xl font-bold text-navy">About Me</h2>
                <span className="mt-2 block h-1 w-14 rounded-full bg-royal" />
                <p className="mt-5 leading-relaxed text-ink/80">{profile.aboutShort}</p>
                <Link href="/about" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-royal hover:gap-2">More about me <ArrowUpRight size={16} aria-hidden /></Link>
                <p className="mt-6 font-script text-3xl text-royal">Let&apos;s create something amazing!</p>
              </div>
              <div className="relative mx-auto w-44 sm:w-full">
                <ProfileAvatar src={getProfileImage()} name={profile.name} />
                <Sparkle className="absolute -right-2 -top-3" size={26} />
              </div>
            </div>
          </article>

          {/* CGPA */}
          <article className="relative overflow-hidden rounded-card bg-royal p-6 text-white shadow-lift">
            <Sparkle className="absolute right-4 top-4 text-accent" size={22} />
            <p className="font-display text-6xl font-extrabold tracking-tight">{cgpa.value}</p>
            <p className="mt-1 font-display text-lg font-semibold">{cgpa.label}</p>
            <p className="mt-2 text-sm text-white/75">{cgpa.detail}</p>
          </article>

          {/* PictoCreds */}
          <article className="card p-6">
            <p className="font-display text-4xl font-extrabold tracking-tight text-navy">{picto.value}</p>
            <p className="mt-1 font-semibold text-royal">{picto.label}</p>
            <p className="mt-2 text-sm text-muted">{picto.detail}</p>
            <div className="mt-4 grid grid-cols-10 gap-1" aria-hidden>
              {Array.from({ length: 30 }).map((_, i) => <span key={i} className={`h-2 rounded-full ${i % 7 === 3 ? "bg-royal" : "bg-accent/60"}`} />)}
            </div>
          </article>

          {/* Pictofest */}
          <article className="rounded-card border border-line bg-sky p-6 shadow-soft">
            <p className="font-display text-4xl font-extrabold tracking-tight text-navy">{fest.value}</p>
            <p className="mt-1 font-semibold text-royal">{fest.label}</p>
            <p className="mt-2 text-sm text-ink/70">{fest.detail}</p>
            <div className="mt-4 flex h-12 items-end gap-1.5" aria-hidden>
              {bars.map((h, i) => <span key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t-md bg-royal/80" />)}
            </div>
          </article>

          {/* Team led */}
          <article className="rounded-card bg-accent/70 p-6 shadow-soft">
            <p className="font-display text-4xl font-extrabold tracking-tight text-navy">{lead.value}</p>
            <p className="mt-1 font-semibold text-navy">{lead.label}</p>
            <p className="mt-2 text-sm text-navy/70">{lead.detail}</p>
            <div className="mt-4 flex -space-x-2" aria-hidden>
              {["#1B3F9B", "#3B82C4", "#7E6FDB", "#0F2A6B", "#fff", "#DCF1FF"].map((c, i) => (
                <span key={i} className="h-8 w-8 rounded-full border-2 border-accent" style={{ background: c }} />
              ))}
              <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-accent bg-white font-mono text-[10px] text-navy">+</span>
            </div>
          </article>

          {/* Barclays */}
          <article className="relative overflow-hidden rounded-card bg-navy p-6 text-white shadow-lift sm:col-span-2">
            <Wave pos="tr" className="opacity-30" />
            <p className="font-display text-4xl font-extrabold tracking-tight">{barclays.value}</p>
            <p className="mt-1 font-semibold text-accent">{barclays.label}</p>
            <p className="mt-2 max-w-sm text-sm text-white/75">{barclays.detail}. EOD risk analytics, monitoring dashboards and automated reporting.</p>
            <Link href="/experience" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white hover:gap-2">See experience <ArrowUpRight size={16} aria-hidden /></Link>
          </article>

          {/* Achievements */}
          <article className="card p-6 sm:col-span-2">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-navy"><Trophy size={18} className="text-royal" aria-hidden /> Achievements</div>
            <Squiggle className="mt-2" />
            <ul className="mt-4 grid gap-3 text-sm">
              {achievements.map((a) => (
                <li key={a.title + a.issuer} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-royal" aria-hidden />
                  <span><strong className="font-semibold text-navy">{a.title}</strong> <span className="text-muted">{a.issuer}{a.year ? `, ${a.year}` : ""}</span></span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Reveal>
    </section>
  );
}
