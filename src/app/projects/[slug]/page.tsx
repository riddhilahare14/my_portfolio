// import type { Metadata } from "next";
// import type { ReactNode } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import { notFound } from "next/navigation";
// import {
//   ArrowLeft,
//   ArrowRight,
//   ArrowUpRight,
//   Check,
//   Play,
//   Code2,
//   Layers3,
//   Lightbulb,
//   Wrench,
// } from "lucide-react";

// import { projects } from "@content/projects";
// import { profile } from "@content/profile/profile";
// import { getProject } from "@/lib/content";
// import { getLogo } from "@/lib/assets";
// import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
// import { GithubIcon, Sparkle } from "@/components/decor";
// import { Reveal } from "@/components/Reveal";
// import { CtaCard } from "@/components/CtaCard";

// export const dynamicParams = false;

// export function generateStaticParams() {
//   return projects.map((p) => ({ slug: p.slug }));
// }

// export async function generateMetadata({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }): Promise<Metadata> {
//   const p = getProject((await params).slug);
//   if (!p) return {};

//   return {
//     title: `${p.name} case study`,
//     description: p.shortDescription,
//     openGraph: {
//       title: `${p.name} | ${profile.name}`,
//       description: p.shortDescription,
//     },
//   };
// }

// function Block({
//   title,
//   subtitle,
//   icon: Icon,
//   children,
// }: {
//   title: string;
//   subtitle?: string;
//   icon: React.ElementType;
//   children: ReactNode;
// }) {
//   return (
//     <Reveal>
//       <section className="pt-16">
//         <div className="mb-7 flex items-start gap-4">
//           <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-mist text-royal">
//             <Icon size={21} />
//           </div>
//           <div>
//             <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
//               {title}
//             </h2>
//             {subtitle && (
//               <p className="mt-1 text-sm text-muted">{subtitle}</p>
//             )}
//           </div>
//         </div>
//         {children}
//       </section>
//     </Reveal>
//   );
// }

// export default async function ProjectPage({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }) {
//   const p = getProject((await params).slug);
//   if (!p) notFound();

//   const logo = getLogo(p);

//   const idx = projects.findIndex((x) => x.slug === p.slug);
//   const next = projects[(idx + 1) % projects.length];
//   const prev = projects[(idx - 1 + projects.length) % projects.length];

//   const overview = p.detailedDescription?.trim();

//   return (
//     <article className="container-x pt-8 pb-16">
//       <Link
//         href="/projects"
//         className="inline-flex items-center gap-2 text-sm font-semibold text-royal transition hover:gap-3"
//       >
//         <ArrowLeft size={16} aria-hidden />
//         All projects
//       </Link>

//       {p.draft && process.env.NODE_ENV !== "production" && (
//         <p className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
//           Draft reminder: open portfolio-content/projects/{p.slug}.ts and
//           check/fill in the details.
//         </p>
//       )}

//       {/* Project introduction */}
//       <header className="relative mt-7 overflow-hidden rounded-[28px] border border-line bg-white p-6 shadow-soft sm:p-10">
//         <Sparkle
//           className="absolute right-8 top-8 text-royal/30"
//           size={28}
//         />

//         <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_220px]">
//           <div>
//             <span className="inline-flex rounded-full bg-mist px-3 py-1.5 font-mono text-xs font-semibold text-navy">
//               {p.status}
//             </span>

//             <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-navy sm:text-6xl">
//               {p.name}
//             </h1>

//             {p.tagline && (
//               <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
//                 {p.tagline}
//               </p>
//             )}

//             <div className="mt-7 flex flex-wrap gap-3">
//               {p.liveUrl && (
//                 <a
//                   href={p.liveUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="btn btn-primary"
//                 >
//                   Live demo <ArrowUpRight size={16} aria-hidden />
//                 </a>
//               )}

//               {p.playStoreUrl && (
//                 <a
//                   href={p.playStoreUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="btn btn-primary"
//                 >
//                   <Play size={15} aria-hidden /> Google Play
//                 </a>
//               )}

//               {p.githubUrl && (
//                 <a
//                   href={p.githubUrl}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="btn btn-ghost"
//                 >
//                   <GithubIcon className="h-4 w-4" /> View code
//                 </a>
//               )}
//             </div>
//           </div>

//           <div className="mx-auto grid h-48 w-full max-w-[220px] place-items-center rounded-[26px] border border-line bg-white p-7 shadow-soft">
//             {logo ? (
//               <Image
//                 src={logo}
//                 alt={`${p.name} logo`}
//                 width={200}
//                 height={150}
//                 className="h-full w-full object-contain"
//               />
//             ) : (
//               <span className="font-display text-7xl font-extrabold text-royal">
//                 {p.name.charAt(0)}
//               </span>
//             )}
//           </div>
//         </div>

//         {p.stats && p.stats.length > 0 && (
//           <dl className="mt-10 grid grid-cols-2 gap-3 border-t border-line pt-7 sm:grid-cols-3">
//             {p.stats.map((s) => (
//               <div
//                 key={s.label}
//                 className="rounded-2xl bg-mist/60 p-4"
//               >
//                 <dt className="text-sm text-muted">{s.label}</dt>
//                 <dd className="mt-1 font-display text-2xl font-extrabold text-navy">
//                   {s.value}
//                 </dd>
//               </div>
//             ))}
//           </dl>
//         )}
//       </header>

//       {/* Overview */}
//       {overview && (
//         <Block
//           title="Overview"
//           subtitle="A quick introduction to the project"
//           icon={Lightbulb}
//         >
//           <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
//             <p className="max-w-4xl text-base leading-8 text-ink/85">
//               {overview}
//             </p>
//           </div>
//         </Block>
//       )}

//       {/* Problem and solution */}
//       {(p.problem?.trim() || p.solution?.trim()) && (
//         <Reveal>
//           <div className="grid gap-5 pt-16 md:grid-cols-2">
//             {p.problem?.trim() && (
//               <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-7">
//                 <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
//                   The challenge
//                 </span>
//                 <h2 className="mt-3 font-display text-2xl font-bold text-navy">
//                   The problem
//                 </h2>
//                 <p className="mt-4 leading-7 text-ink/80">{p.problem}</p>
//               </div>
//             )}

//             {p.solution?.trim() && (
//               <div className="rounded-2xl bg-navy p-6 text-white shadow-soft sm:p-7">
//                 <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white/60">
//                   The approach
//                 </span>
//                 <h2 className="mt-3 font-display text-2xl font-bold">
//                   The solution
//                 </h2>
//                 <p className="mt-4 leading-7 text-white/80">{p.solution}</p>
//               </div>
//             )}
//           </div>
//         </Reveal>
//       )}

//       {/* Key features */}
//       {p.features.length > 0 && (
//         <Block
//           title="Key features"
//           subtitle="What the project can do"
//           icon={Layers3}
//         >
//           <div className="grid gap-4 sm:grid-cols-2">
//             {p.features.map((feature, i) => (
//               <div
//                 key={feature}
//                 className="group flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft transition hover:-translate-y-1 hover:border-royal/30 hover:shadow-lift"
//               >
//                 <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mist font-mono text-sm font-bold text-royal">
//                   {String(i + 1).padStart(2, "0")}
//                 </div>
//                 <p className="pt-1 text-sm leading-6 text-ink/85">
//                   {feature}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </Block>
//       )}

//       {/* Technology stack */}
//       {p.technologies.length > 0 && (
//         <Block
//           title="Technology stack"
//           subtitle="Tools and technologies used to build this project"
//           icon={Code2}
//         >
//           <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
//             <div className="flex flex-wrap gap-3">
//               {p.technologies.map((tech) => (
//                 <span
//                   key={tech}
//                   className="rounded-xl border border-line bg-mist/60 px-4 py-3 font-mono text-sm font-medium text-navy transition hover:border-royal/40 hover:bg-mist"
//                 >
//                   {tech}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </Block>
//       )}

//       {/* Architecture */}
//       {p.architecture && p.architecture.length > 1 && (
//         <Block
//           title="Architecture & data flow"
//           subtitle="How the different parts of the system work together"
//           icon={Layers3}
//         >
//           <div className="overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-soft sm:p-8">
//             <ArchitectureDiagram steps={p.architecture} />
//           </div>
//         </Block>
//       )}

//       {/* Engineering challenges */}
//       {p.challenges.length > 0 && (
//         <Block
//           title="Engineering challenges"
//           subtitle="Interesting problems and how they were addressed"
//           icon={Wrench}
//         >
//           <div className="grid gap-4">
//             {p.challenges.map((challenge, i) => (
//               <div
//                 key={challenge.title}
//                 className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-7"
//               >
//                 <div className="flex items-start gap-4">
//                   <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mist font-mono text-sm font-bold text-royal">
//                     {String(i + 1).padStart(2, "0")}
//                   </span>
//                   <div>
//                     <h3 className="font-display text-lg font-bold text-navy">
//                       {challenge.title}
//                     </h3>
//                     <p className="mt-3 leading-7 text-ink/80">
//                       {challenge.solution}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </Block>
//       )}

//       {/* My contribution */}
//       {p.contribution.length > 0 && (
//         <Block
//           title="My contribution"
//           subtitle="What I worked on and implemented"
//           icon={Check}
//         >
//           <div className="rounded-2xl border border-line bg-white p-6 shadow-soft sm:p-8">
//             <ul className="grid gap-4 sm:grid-cols-2">
//               {p.contribution.map((item) => (
//                 <li key={item} className="flex items-start gap-3">
//                   <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mist text-royal">
//                     <Check size={14} />
//                   </span>
//                   <span className="text-sm leading-7 text-ink/85">
//                     {item}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </Block>
//       )}

//       {/* Project navigation */}
//       <nav aria-label="More projects" className="mt-20 grid gap-4 sm:grid-cols-2">
//         <Link
//           href={`/projects/${prev.slug}`}
//           className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition hover:border-royal/40 hover:shadow-soft"
//         >
//           <ArrowLeft className="text-royal transition group-hover:-translate-x-1" />
//           <span>
//             <span className="block text-xs text-muted">Previous project</span>
//             <span className="font-display font-bold text-navy">
//               {prev.name}
//             </span>
//           </span>
//         </Link>

//         <Link
//           href={`/projects/${next.slug}`}
//           className="group flex items-center justify-end gap-4 rounded-2xl border border-line bg-white p-5 text-right transition hover:border-royal/40 hover:shadow-soft"
//         >
//           <span>
//             <span className="block text-xs text-muted">Next project</span>
//             <span className="font-display font-bold text-navy">
//               {next.name}
//             </span>
//           </span>
//           <ArrowRight className="text-royal transition group-hover:translate-x-1" />
//         </Link>
//       </nav>

//       <div className="mt-12">
//         <CtaCard />
//       </div>
//     </article>
//   );
// }



import type { Metadata } from "next";
import type { ReactNode, ElementType } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Play,
  Code2,
  Layers3,
  Lightbulb,
  Wrench,
} from "lucide-react";

import { projects } from "@content/projects";
import { profile } from "@content/profile/profile";
import { getProject } from "@/lib/content";
import { getLogo } from "@/lib/assets";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { GithubIcon, Sparkle } from "@/components/decor";
import { Reveal } from "@/components/Reveal";
import { CtaCard } from "@/components/CtaCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};

  return {
    title: `${p.name} case study`,
    description: p.shortDescription,
    openGraph: {
      title: `${p.name} | ${profile.name}`,
      description: p.shortDescription,
    },
  };
}

function Block({
  title,
  subtitle,
  icon: Icon,
  children,
}: {
  title: string;
  subtitle?: string;
  icon: ElementType;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <section className="pt-11">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mist text-royal">
            <Icon size={18} />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy sm:text-2xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-xs text-muted sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {children}
      </section>
    </Reveal>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const logo = getLogo(p);
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const overview = p.detailedDescription?.trim();

  return (
    <article className="container-x pb-12 pt-7">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-royal transition hover:gap-3"
      >
        <ArrowLeft size={15} /> All projects
      </Link>

      {p.draft && process.env.NODE_ENV !== "production" && (
        <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
          Draft reminder: check portfolio-content/projects/{p.slug}.ts
        </p>
      )}

      {/* Project header */}
      <header className="relative mt-5 overflow-hidden rounded-3xl border border-line bg-white p-5 shadow-soft sm:p-7">
        <Sparkle
          className="absolute right-6 top-6 text-royal/30"
          size={22}
        />

        <div className="grid items-center gap-5 sm:grid-cols-[1fr_145px]">
          <div>
            <span className="inline-flex rounded-full bg-mist px-3 py-1 font-mono text-xs font-semibold text-navy">
              {p.status}
            </span>

            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-5xl">
              {p.name}
            </h1>

            {p.tagline && (
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                {p.tagline}
              </p>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              {p.liveUrl && (
                <a
                  href={p.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Live demo <ArrowUpRight size={15} />
                </a>
              )}

              {p.playStoreUrl && (
                <a
                  href={p.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <Play size={14} /> Google Play
                </a>
              )}

              {p.githubUrl && (
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <GithubIcon className="h-4 w-4" /> View code
                </a>
              )}
            </div>
          </div>

          <div className="mx-auto grid h-32 w-32 place-items-center rounded-2xl border border-line bg-white p-4 sm:h-36 sm:w-36">
            {logo ? (
              <Image
                src={logo}
                alt={`${p.name} logo`}
                width={140}
                height={140}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="font-display text-6xl font-extrabold text-royal">
                {p.name.charAt(0)}
              </span>
            )}
          </div>
        </div>

        {p.stats && p.stats.length > 0 && (
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5">
            {p.stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-xl font-extrabold text-navy">
                  {s.value}
                </dd>
                <dt className="text-xs text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}
      </header>

      {/* Overview */}
      {overview && (
        <Block title="Overview" subtitle="About this project" icon={Lightbulb}>
          <div className="rounded-2xl border border-line bg-white p-5">
            <p className="max-w-4xl text-sm leading-7 text-ink/85">
              {overview}
            </p>
          </div>
        </Block>
      )}

      {/* Problem and solution */}
      {(p.problem?.trim() || p.solution?.trim()) && (
        <Reveal>
          <div className="grid gap-3 pt-11 md:grid-cols-2">
            {p.problem?.trim() && (
              <div className="rounded-2xl border border-line bg-white p-5">
                <h2 className="font-display text-lg font-bold text-navy">
                  The problem
                </h2>
                <p className="mt-2 text-sm leading-6 text-ink/80">
                  {p.problem}
                </p>
              </div>
            )}

            {p.solution?.trim() && (
              <div className="rounded-2xl bg-navy p-5 text-white">
                <h2 className="font-display text-lg font-bold">
                  The solution
                </h2>
                <p className="mt-2 text-sm leading-6 text-white/80">
                  {p.solution}
                </p>
              </div>
            )}
          </div>
        </Reveal>
      )}

      {/* Key features */}
      {p.features.length > 0 && (
        <Block title="Key features" subtitle="What it can do" icon={Layers3}>
          <div className="grid gap-2 sm:grid-cols-2">
            {p.features.map((feature, i) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-line bg-white p-3.5 transition hover:border-royal/30"
              >
                <span className="font-mono text-xs font-bold text-royal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-6 text-ink/85">{feature}</p>
              </div>
            ))}
          </div>
        </Block>
      )}

      {/* Technology stack */}
      {p.technologies.length > 0 && (
        <Block
          title="Technology stack"
          subtitle="Tools and technologies used"
          icon={Code2}
        >
          <div className="flex flex-wrap gap-2">
            {p.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-line bg-white px-3 py-2 font-mono text-xs font-medium text-navy transition hover:border-royal/40 hover:bg-mist"
              >
                {tech}
              </span>
            ))}
          </div>
        </Block>
      )}

      {/* Architecture */}
      {p.architecture && p.architecture.length > 1 && (
        <Block
          title="Architecture & data flow"
          subtitle="How the system works"
          icon={Layers3}
        >
          <div className="rounded-2xl border border-line bg-white p-4 sm:p-5">
            <ArchitectureDiagram steps={p.architecture} />
          </div>
        </Block>
      )}

      {/* Engineering challenges */}
      {p.challenges.length > 0 && (
        <Block
          title="Engineering challenges"
          subtitle="Problems solved during development"
          icon={Wrench}
        >
          <div className="grid gap-2">
            {p.challenges.map((challenge, i) => (
              <div
                key={challenge.title}
                className="rounded-xl border border-line bg-white p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs font-bold text-royal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-navy">
                      {challenge.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-ink/80">
                      {challenge.solution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Block>
      )}

      {/* My contribution */}
      {p.contribution.length > 0 && (
        <Block
          title="My contribution"
          subtitle="What I worked on"
          icon={Check}
        >
          <div className="rounded-2xl border border-line bg-white p-5">
            <ul className="grid gap-3 sm:grid-cols-2">
              {p.contribution.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mist text-royal">
                    <Check size={12} />
                  </span>
                  <span className="text-sm leading-6 text-ink/85">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Block>
      )}

      {/* Project navigation */}
      <nav
        aria-label="More projects"
        className="mt-12 grid gap-3 sm:grid-cols-2"
      >
        <Link
          href={`/projects/${prev.slug}`}
          className="group flex items-center gap-3 rounded-xl border border-line bg-white p-4 transition hover:border-royal/40"
        >
          <ArrowLeft size={18} className="text-royal transition group-hover:-translate-x-1" />
          <span>
            <span className="block text-xs text-muted">Previous project</span>
            <span className="font-display text-sm font-bold text-navy">
              {prev.name}
            </span>
          </span>
        </Link>

        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center justify-end gap-3 rounded-xl border border-line bg-white p-4 text-right transition hover:border-royal/40"
        >
          <span>
            <span className="block text-xs text-muted">Next project</span>
            <span className="font-display text-sm font-bold text-navy">
              {next.name}
            </span>
          </span>
          <ArrowRight size={18} className="text-royal transition group-hover:translate-x-1" />
        </Link>
      </nav>

      <div className="mt-8">
        <CtaCard />
      </div>
    </article>
  );
}
