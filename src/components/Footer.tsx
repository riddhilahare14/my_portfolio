import Link from "next/link";
import { Mail } from "lucide-react";
import { profile } from "@content/profile/profile";
import { hasResume } from "@/lib/assets";
import { GithubIcon, LinkedinIcon } from "./decor";
import { ResumeButton } from "./ResumeButton";

export function Footer() {
  return (
    <footer className="container-x pb-8 pt-16">
      <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
        <div>
          <p className="font-display text-lg font-bold text-navy">{profile.name}</p>
          <p className="text-sm text-muted">{profile.role}, {profile.location}</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-navy">
          <li><a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-royal"><Mail size={16} aria-hidden /> Email</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-royal"><LinkedinIcon className="h-4 w-4" /> LinkedIn</a></li>
          <li><a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-royal"><GithubIcon className="h-4 w-4" /> GitHub</a></li>
          <li><ResumeButton available={hasResume()} variant="plain" className="inline-flex items-center gap-2 hover:text-royal">Resume</ResumeButton></li>
        </ul>
      </div>
      <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Built with Next.js. <Link href="/contact" className="underline decoration-accent underline-offset-4 hover:text-royal">Say hello</Link></p>
      </div>
    </footer>
  );
}
