import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { profile } from "@content/profile/profile";
import { ContactForm } from "@/components/ContactForm";
import { GithubIcon, LinkedinIcon, SectionTitle, Sparkle } from "@/components/decor";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} about projects, internships or collaboration.`,
  openGraph: { title: `Contact | ${profile.name}` },
};

export default function ContactPage() {
  const links = [
    { icon: <Mail size={20} aria-hidden />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <LinkedinIcon className="h-5 w-5" />, label: "LinkedIn", value: "riddhi-lahare", href: profile.linkedin },
    { icon: <GithubIcon className="h-5 w-5" />, label: "GitHub", value: `@${profile.github.username}`, href: profile.github.url },
    ...profile.otherSocials.map((s) => ({ icon: <Sparkle size={18} />, label: s.label, value: s.url.replace(/^https?:\/\//, ""), href: s.url })),
  ];
  return (
    <div className="container-x pt-10">
      <SectionTitle sub="Have a project, an opportunity or a question? Send a note. I read everything.">Let&apos;s Work Together</SectionTitle>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <ul className="grid content-start gap-4">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target={l.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer" className="card group flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:border-royal/40 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mist text-royal">{l.icon}</span>
                <span className="min-w-0"><span className="block text-xs text-muted">{l.label}</span><span className="block truncate font-display font-semibold text-navy">{l.value}</span></span>
              </a>
            </li>
          ))}
        </ul>
        <ContactForm email={profile.email} />
      </div>
    </div>
  );
}
