"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkle } from "./decor";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ name, resumeAvailable, resumeFileName }: { name: string; resumeAvailable: boolean; resumeFileName: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/80 bg-white/80 px-4 py-2.5 shadow-soft backdrop-blur-md sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 font-display text-base font-bold text-navy" aria-label={`${name} – home`}>
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-royal text-white">
            {name[0]}
            <Sparkle size={11} className="absolute -right-1 -top-1 text-accent" />
          </span>
          <span className="hidden sm:inline">{name}</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={active(l.href) ? "page" : undefined}
              className={cn("rounded-full px-4 py-2 text-sm font-medium transition", active(l.href) ? "bg-mist text-royal" : "text-muted hover:bg-mist/70 hover:text-navy")}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {resumeAvailable ? (
            <a href="/resume.pdf" download={resumeFileName} className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              <Download size={15} aria-hidden /> Resume
            </a>
          ) : (
            <span aria-disabled="true" title="Resume will be available soon" className="btn hidden cursor-not-allowed bg-mist !px-5 !py-2.5 text-muted sm:inline-flex">Resume soon</span>
          )}
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"} className="grid h-10 w-10 place-items-center rounded-full bg-mist text-navy md:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="card mx-auto mt-2 max-w-6xl p-3 md:hidden">
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={active(l.href) ? "page" : undefined}
                  className={cn("block rounded-2xl px-4 py-3 font-display font-semibold", active(l.href) ? "bg-mist text-royal" : "text-navy")}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              {resumeAvailable ? (
                <a href="/resume.pdf" download={resumeFileName} className="btn btn-primary mt-1 w-full"><Download size={16} aria-hidden /> Download Resume</a>
              ) : (
                <span aria-disabled="true" className="btn mt-1 w-full bg-mist text-muted">Resume coming soon</span>
              )}
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
