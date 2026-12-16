// import Link from "next/link";
// import Image from "next/image";
// import { ArrowUpRight } from "lucide-react";
// import type { Project } from "@content/types";
// import { GithubIcon } from "./decor";

// export interface ProjectView {
//   project: Project;
//   cover: string | null;
//   logo: string | null;
// }

// export function ProjectCard({
//   project,
//   logo,
// }: ProjectView & { priority?: boolean }) {
//   const tech = project.technologies.slice(0, 4);
//   const extra = project.technologies.length - tech.length;

//   const extLink = project.liveUrl
//     ? { href: project.liveUrl, label: "Live" }
//     : project.playStoreUrl
//       ? { href: project.playStoreUrl, label: "Play Store" }
//       : null;

//   return (
//     <article className="group card relative flex h-full flex-col p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift">

//       <div className="flex items-start gap-4">
//         {logo ? (
//           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-mist p-2">
//             <Image
//               src={logo}
//               alt={`${project.name} logo`}
//               width={80}
//               height={80}
//               className="h-full w-full object-contain"
//             />
//           </div>
//         ) : (
//           <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-mist font-display text-xl font-bold text-royal">
//             {project.name.charAt(0)}
//           </div>
//         )}

//         <div className="min-w-0 flex-1">
//           <h3 className="font-display text-xl font-bold text-navy">
//             <Link
//               href={`/projects/${project.slug}`}
//               className="after:absolute after:inset-0 after:rounded-card after:content-['']"
//             >
//               {project.name}
//             </Link>
//           </h3>
//           <span className="mt-1 inline-block rounded-full bg-mist px-2.5 py-1 font-mono text-xs text-navy">
//             {project.status}
//           </span>
//         </div>

//         <ArrowUpRight
//           size={19}
//           className="shrink-0 text-royal transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//         />
//       </div>

//       <p className="mt-5 flex-1 text-sm leading-relaxed text-muted">
//         {project.shortDescription}
//       </p>

//       <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
//         {tech.map((t) => (
//           <li
//             key={t}
//             className="rounded-md bg-mist px-2 py-1 font-mono text-xs text-navy"
//           >
//             {t}
//           </li>
//         ))}
//         {extra > 0 && (
//           <li className="rounded-md px-2 py-1 font-mono text-xs text-muted">
//             +{extra}
//           </li>
//         )}
//       </ul>

//       <div className="relative z-10 mt-5 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-royal">
//         <span>View case study</span>

//         <span className="flex items-center gap-3">
//           {project.githubUrl && (
//             <a
//               href={project.githubUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               aria-label={`${project.name} on GitHub`}
//               className="text-navy/70 hover:text-royal"
//             >
//               <GithubIcon className="h-5 w-5" />
//             </a>
//           )}

//           {extLink && (
//             <a
//               href={extLink.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-navy/70 hover:text-royal"
//             >
//               {extLink.label}
//             </a>
//           )}
//         </span>
//       </div>
//     </article>
//   );
// }



import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@content/types";
import { GithubIcon } from "./decor";

export interface ProjectView {
  project: Project;
  cover: string | null;
  logo: string | null;
}

export function ProjectCard({
  project,
  logo,
}: ProjectView & { priority?: boolean }) {
  const tech = project.technologies.slice(0, 4);
  const extra = project.technologies.length - tech.length;

  const extLink = project.liveUrl
    ? { href: project.liveUrl, label: "Live" }
    : project.playStoreUrl
      ? { href: project.playStoreUrl, label: "Play Store" }
      : null;

  return (
    <article className="group card relative flex h-full flex-col p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift">

      {/* Logo */}
      <div className="flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-line bg-white p-5">
        {logo ? (
          <Image
            src={logo}
            alt={`${project.name} logo`}
            width={240}
            height={120}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="font-display text-5xl font-extrabold text-royal">
            {project.name.charAt(0)}
          </span>
        )}
      </div>

      {/* Project title and status */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <h3 className="min-w-0 font-display text-xl font-bold text-navy">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-card after:content-['']"
          >
            {project.name}
          </Link>
        </h3>

        <span className="shrink-0 rounded-full bg-mist px-2.5 py-1 font-mono text-xs text-navy">
          {project.status}
        </span>
      </div>

      {/* Description */}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {project.shortDescription}
      </p>

      {/* Technologies */}
      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        {tech.map((t) => (
          <li
            key={t}
            className="rounded-md bg-mist px-2 py-1 font-mono text-xs text-navy"
          >
            {t}
          </li>
        ))}
        {extra > 0 && (
          <li className="rounded-md px-2 py-1 font-mono text-xs text-muted">
            +{extra}
          </li>
        )}
      </ul>

      {/* Links */}
      <div className="relative z-10 mt-5 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-royal">
        <span className="inline-flex items-center gap-1">
          View case study
          <ArrowUpRight size={15} />
        </span>

        <span className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} on GitHub`}
              className="text-navy/70 hover:text-royal"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          )}

          {extLink && (
            <a
              href={extLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy/70 hover:text-royal"
            >
              {extLink.label}
            </a>
          )}
        </span>
      </div>
    </article>
  );
}
