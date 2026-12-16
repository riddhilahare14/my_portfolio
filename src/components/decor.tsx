import { cn } from "@/lib/utils";

export function Sparkle({ className, size = 22 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} className={cn("twinkle text-royal", className)}>
      <path fill="currentColor" d="M12 0c.6 6.3 5.7 11.4 12 12-6.3.6-11.4 5.7-12 12-.6-6.3-5.7-11.4-12-12C6.3 11.4 11.4 6.3 12 0Z" />
    </svg>
  );
}

/** Soft wavy corner shapes, like the template. pos = which corner of the parent they hug. */
export function Wave({ pos, className }: { pos: "tr" | "bl" | "br" | "tl"; className?: string }) {
  const paths = {
    tr: { d1: "M400 0H110c40 50 95 20 150 70s90 70 140 55Z", d2: "M400 0H200c30 40 80 30 130 60 30 18 50 20 70 14Z", box: "right-0 top-0" },
    bl: { d1: "M0 220V90c50-40 110 10 170-10s110-40 150 20 50 90 80 120Z", d2: "M0 220V150c40-30 90 10 140 0s90-30 130 20 40 40 60 50Z", box: "left-0 bottom-0" },
    br: { d1: "M400 220V100c-50-30-100 20-160 0S130 80 90 140s-30 60-50 80Z", d2: "M400 220V150c-40-20-90 20-140 10s-70-10-110 30l-20 30Z", box: "right-0 bottom-0" },
    tl: { d1: "M0 0h290c-40 50-95 20-150 70S50 140 0 125Z", d2: "M0 0h200c-30 40-80 30-130 60C40 78 20 80 0 74Z", box: "left-0 top-0" },
  }[pos];
  return (
    <svg aria-hidden viewBox="0 0 400 220" preserveAspectRatio="none"
      className={cn("pointer-events-none absolute h-[38%] w-[46%] max-w-[420px]", paths.box, className)}>
      <path d={paths.d1} fill="#A9C9E8" fillOpacity=".55" />
      <path d={paths.d2} fill="#1B3F9B" />
    </svg>
  );
}

export function Squiggle({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 14" className={cn("h-3 w-28 text-royal", className)} fill="none">
      <path d="M2 9c12-9 18 4 30-2s18-5 28 0 20 5 32-1 18-3 26 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
    </svg>
  );
}

export function SectionTitle({ children, sub, className }: { children: React.ReactNode; sub?: string; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">{children}</h2>
      <span className="mt-3 block h-1 w-14 rounded-full bg-royal" />
      {sub && <p className="mt-4 max-w-xl text-muted">{sub}</p>}
    </div>
  );
}
