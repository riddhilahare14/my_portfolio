// "use client";
// import { useState } from "react";
// import { ArrowUpRight } from "lucide-react";
// import type { Category } from "@content/types";
// import { ProjectCard, type ProjectView } from "./ProjectCard";
// import { cn } from "@/lib/utils";

// const FILTERS: { id: "all" | Category; label: string }[] = [
//   { id: "all", label: "All Projects" },
//   { id: "web", label: "Web Development" },
//   { id: "mobile", label: "Mobile Applications" },
//   { id: "backend", label: "Backend & Systems" },
//   { id: "other", label: "Other Experiments" },
// ];

// export function ProjectGrid({ views, githubUrl }: { views: ProjectView[]; githubUrl: string }) {
//   const [active, setActive] = useState<"all" | Category>("all");
//   const shown = active === "all" ? views : views.filter((v) => v.project.categories.includes(active));
//   const count = (id: "all" | Category) => (id === "all" ? views.length : views.filter((v) => v.project.categories.includes(id)).length);

//   return (
//     <div>
//       <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
//         {FILTERS.map((f) => (
//           <button key={f.id} type="button" aria-pressed={active === f.id} onClick={() => setActive(f.id)}
//             className={cn("rounded-full border px-4 py-2 font-display text-sm font-semibold transition",
//               active === f.id ? "border-royal bg-royal text-white shadow-soft" : "border-line bg-white text-navy hover:border-royal/40")}>
//             {f.label} <span className={cn("ml-1 font-mono text-xs", active === f.id ? "text-white/70" : "text-muted")}>{count(f.id)}</span>
//           </button>
//         ))}
//       </div>

//       <div aria-live="polite" className="mt-8">
//         {shown.length ? (
//           <div className="grid gap-5 md:grid-cols-2">
//             {shown.map((v, i) => <ProjectCard key={v.project.slug} {...v} priority={i < 2} />)}
//           </div>
//         ) : (
//           <div className="card grid place-items-center p-12 text-center">
//             <p className="font-display text-xl font-bold text-navy">Nothing in this category yet</p>
//             <p className="mt-2 max-w-sm text-sm text-muted">Smaller experiments and everything else I build live on GitHub.</p>
//             <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5">Browse GitHub <ArrowUpRight size={16} aria-hidden /></a>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@content/types";
import { ProjectCard, type ProjectView } from "./ProjectCard";
import { cn } from "@/lib/utils";

const FILTERS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web Development" },
  { id: "mobile", label: "Mobile Applications" },
  { id: "backend", label: "Backend & Systems" },
  { id: "other", label: "Other Experiments" },
];

export function ProjectGrid({
  views,
  githubUrl,
}: {
  views: ProjectView[];
  githubUrl: string;
}) {
  const [active, setActive] = useState<"all" | Category>("all");

  const shown =
    active === "all"
      ? views
      : views.filter((v) => v.project.categories.includes(active));

  const count = (id: "all" | Category) =>
    id === "all"
      ? views.length
      : views.filter((v) => v.project.categories.includes(id)).length;

  return (
    <div>
      {/* Category filters */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
            className={cn(
              "rounded-full border px-4 py-2 font-display text-sm font-semibold transition duration-200",
              active === f.id
                ? "border-royal bg-royal text-white shadow-soft"
                : "border-line bg-white text-navy hover:border-royal/50 hover:bg-mist"
            )}
          >
            {f.label}
            <span
              className={cn(
                "ml-1.5 font-mono text-xs",
                active === f.id ? "text-white/70" : "text-muted"
              )}
            >
              {count(f.id)}
            </span>
          </button>
        ))}
      </div>

      {/* Project cards */}
      <div aria-live="polite" className="mt-8">
        {shown.length ? (
          <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((v, i) => (
              <div
                key={v.project.slug}
                className="animate-fade-in"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <ProjectCard {...v} priority={i < 3} />
              </div>
            ))}
          </div>
        ) : (
          <div className="card grid place-items-center p-12 text-center">
            <p className="font-display text-xl font-bold text-navy">
              Nothing in this category yet
            </p>

            <p className="mt-2 max-w-sm text-sm text-muted">
              Smaller experiments and everything else I build live on GitHub.
            </p>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-5"
            >
              Browse GitHub <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
