import Link from "next/link";
import { ArrowRight, Briefcase, Mail, MapPin, Sparkles } from "lucide-react";
import { profile } from "@content/profile/profile";
import { GithubIcon, LinkedinIcon, Sparkle, Wave } from "./decor";
import { ResumeButton } from "./ResumeButton";

export function Hero({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <section className="container-x pt-4 sm:pt-6" aria-label="Introduction">
      <div className="relative overflow-hidden rounded-xl2 border border-white/80 bg-gradient-to-br from-[#CDDFFF] via-[#DCE9FF] to-[#EEF5FF] px-5 pb-6 pt-6 shadow-lift sm:px-10 sm:pt-8">
        <Wave pos="tr" /><Wave pos="bl" className="!h-[20%] !w-[30%]" />
        <Sparkle className="absolute left-[4%] top-[34%]" size={26} />
        <Sparkle className="absolute right-[30%] top-6 text-royal" size={20} />
        <Sparkle className="absolute right-[6%] top-[52%] text-accent" size={30} />

        <div className="relative flex items-center justify-between font-display text-sm">
          <div className="flex items-center gap-4 font-medium leading-tight text-navy">
            <span>{profile.role}</span><span className="hidden h-px w-16 bg-navy/40 sm:block" />
          </div>
          <Link href="/projects" className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 font-semibold text-navy transition hover:gap-3 sm:bg-transparent sm:text-white">
            {new Date().getFullYear()} Portfolio <ArrowRight size={16} aria-hidden />
          </Link>
        </div>

        <div className="relative mt-6 select-none pb-6 text-center sm:mt-10 sm:pb-10" aria-hidden>
          <p className="hero-word font-display font-extrabold lowercase text-navy">portfolio</p>
          <p className="hero-script wipe absolute inset-x-0 top-1/2 -translate-y-[46%] -rotate-[6deg] font-script text-white">{profile.name}</p>
        </div>

        <div className="relative mt-8 grid items-end gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="max-w-xl font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">{profile.heroTitle}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80">{profile.heroIntro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/projects" className="btn btn-primary">Explore Projects <ArrowRight size={16} aria-hidden /></Link>
              <ResumeButton available={resumeAvailable} />
            </div>
          </div>
          <ul className="grid gap-2.5 rounded-card bg-white/65 p-5 text-sm font-medium text-navy backdrop-blur-sm">
            {profile.focus.map((f) => (
              <li key={f} className="flex items-center gap-2.5"><Sparkles size={15} className="text-royal" aria-hidden /> {f}</li>
            ))}
            <li className="flex items-center gap-2.5"><MapPin size={15} className="text-royal" aria-hidden /> {profile.location}</li>
            <li className="flex items-center gap-2.5"><Briefcase size={15} className="text-royal" aria-hidden /> {profile.status}</li>
          </ul>
        </div>

        <ul className="relative mt-8 grid divide-y divide-navy/15 rounded-2xl bg-white/80 px-2 text-sm font-medium text-navy backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 px-4 py-4 hover:text-royal"><LinkedinIcon className="h-5 w-5" /> {profile.name}</a></li>
          <li><a href={`mailto:${profile.email}`} className="flex items-center justify-center gap-3 px-4 py-4 hover:text-royal"><Mail size={19} aria-hidden /> <span className="truncate">{profile.email}</span></a></li>
          <li><a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 px-4 py-4 hover:text-royal"><GithubIcon className="h-5 w-5" /> @{profile.github.username}</a></li>
        </ul>
      </div>
    </section>
  );
}
