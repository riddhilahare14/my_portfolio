import Link from "next/link";
import { Mail } from "lucide-react";
import { profile } from "@content/profile/profile";
import { Sparkle, Squiggle, Wave, GithubIcon, LinkedinIcon } from "./decor";

export function CtaCard() {
  return (
    <section className="container-x pt-20" aria-labelledby="cta-title">
      <div className="relative overflow-hidden rounded-xl2 border border-white/80 bg-gradient-to-br from-[#E4EDFF] to-[#F4F8FF] px-6 py-14 shadow-lift sm:px-12">
        <Wave pos="br" /><Wave pos="tl" className="opacity-70" />
        <Sparkle className="absolute right-[12%] top-8" size={26} />
        <Sparkle className="absolute bottom-10 left-[8%] text-accent" size={18} />
        <div className="relative grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="cta-title" className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-6xl">
              Let&apos;s build<br /><span className="text-royal">something useful.</span>
            </h2>
            <Squiggle className="mt-4" />
            <p className="mt-5 max-w-md text-muted">Have a project, an internship opportunity, or just want to talk engineering? My inbox is open.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">Get in touch</Link>
              <a href={`mailto:${profile.email}`} className="btn btn-ghost"><Mail size={16} aria-hidden /> {profile.email}</a>
            </div>
          </div>
          <ul className="relative z-10 grid gap-3 text-sm font-medium text-navy md:justify-self-end">
            <li><a className="card flex items-center gap-3 px-4 py-3 hover:border-royal/40" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="h-5 w-5 text-royal" /> LinkedIn</a></li>
            <li><a className="card flex items-center gap-3 px-4 py-3 hover:border-royal/40" href={profile.github.url} target="_blank" rel="noopener noreferrer"><GithubIcon className="h-5 w-5 text-royal" /> @{profile.github.username}</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
