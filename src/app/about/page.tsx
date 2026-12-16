import type { Metadata } from "next";
import { GraduationCap, Languages, Users } from "lucide-react";
import { profile } from "@content/profile/profile";
import { leadership, achievements } from "@content/experience/experience";
import { getProfileImage, hasResume } from "@/lib/assets";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { GithubIcon, LinkedinIcon, Sparkle, Squiggle, Wave } from "@/components/decor";
import { ResumeButton } from "@/components/ResumeButton";
import { CtaCard } from "@/components/CtaCard";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}: Computer Engineering student at PICT Pune, education, interests, leadership and achievements.`,
  openGraph: { title: `About | ${profile.name}` },
};

export default function AboutPage() {
  return (
    <div className="container-x pt-10">
      <section className="relative overflow-hidden rounded-xl2 border border-white/80 bg-gradient-to-br from-[#CDDFFF] to-[#EEF5FF] p-6 shadow-lift sm:p-12">
        <Wave pos="bl" /><Sparkle className="absolute right-10 top-8" size={26} />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">About Me</h1>
            <span className="mt-3 block h-1 w-14 rounded-full bg-royal" />
            <p className="mt-6 text-lg leading-relaxed text-ink/85">{profile.aboutLong}</p>
            <p className="mt-6 font-script text-4xl text-royal">Let&apos;s create something amazing!</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><GithubIcon className="h-4 w-4" /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><LinkedinIcon className="h-4 w-4" /> LinkedIn</a>
              <ResumeButton available={hasResume()} variant="primary" />
            </div>
          </div>
          <div className="mx-auto w-56 sm:w-64"><ProfileAvatar src={getProfileImage()} name={profile.name} /></div>
        </div>
      </section>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <section className="card p-6 sm:p-8">
          <GraduationCap className="text-royal" aria-hidden />
          <h2 className="mt-3 font-display text-2xl font-bold text-navy">Education</h2>
          <Squiggle className="mt-2" />
          <p className="mt-5 font-semibold text-navy">{profile.education.degree}</p>
          <p className="text-sm text-muted">{profile.education.school}</p>
          <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
            {profile.education.scores.map((s) => (
              <div key={s.label} className="rounded-2xl bg-mist p-4"><dd className="font-display text-2xl font-extrabold text-royal">{s.value}</dd><dt className="mt-1 text-xs text-muted">{s.label}</dt></div>
            ))}
          </dl>
        </section>

        <section className="card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-navy">Engineering interests</h2>
          <Squiggle className="mt-2" />
          <ul className="mt-5 grid gap-3">
            {profile.interests.map((i) => <li key={i} className="flex items-center gap-3"><Sparkle size={14} className="shrink-0" />{i}</li>)}
          </ul>
        </section>

        <section className="card p-6 sm:p-8">
          <Users className="text-royal" aria-hidden />
          <h2 className="mt-3 font-display text-2xl font-bold text-navy">Leadership</h2>
          {leadership.map((l) => (
            <div key={l.id} className="mt-4">
              <p className="font-semibold text-navy">{l.role}, {l.company}</p>
              <ul className="mt-2 grid gap-2 text-sm text-ink/80">{l.bullets.map((b) => <li key={b} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" aria-hidden />{b}</li>)}</ul>
            </div>
          ))}
        </section>

        <section className="card p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-navy">Achievements</h2>
          <ul className="mt-5 grid gap-3 text-sm">
            {achievements.map((a) => <li key={a.title + a.issuer}><strong className="text-navy">{a.title}</strong> <span className="text-muted">{a.issuer}{a.year ? `, ${a.year}` : ""}</span></li>)}
          </ul>
          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-sky p-4 text-sm text-navy"><Languages size={18} className="mt-0.5 shrink-0 text-royal" aria-hidden />{profile.languageLearning}</div>
        </section>
      </div>
      <CtaCard />
    </div>
  );
}
