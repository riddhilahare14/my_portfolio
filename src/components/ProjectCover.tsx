import Image from "next/image";
import type { Project } from "@content/types";
import { ProjectArt } from "./ProjectArt";
import { cn } from "@/lib/utils";

/** Real cover/screenshot if you added one, otherwise a themed illustration (plus your logo if provided). */
export function ProjectCover({
  project, cover, logo, className, priority,
}: { project: Project; cover: string | null; logo: string | null; className?: string; priority?: boolean }) {
  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden rounded-2xl bg-mist", className)}>
      {cover ? (
        <Image src={cover} alt={`${project.name} preview`} fill priority={priority}
          sizes="(max-width: 768px) 100vw, 560px" className="object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
      ) : (
        <ProjectArt theme={project.theme} label={project.name} />
      )}
      {logo && !cover && (
        <div className="absolute bottom-3 left-3 rounded-xl bg-white/95 px-3 py-2 shadow-soft">
          <Image src={logo} alt={`${project.name} logo`} width={220} height={80} className="h-8 w-auto object-contain" />
        </div>
      )}
    </div>
  );
}
