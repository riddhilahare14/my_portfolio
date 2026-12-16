import Image from "next/image";
import { ImagePlus } from "lucide-react";

export function ScreenshotGallery({ shots, slug }: { shots: { src: string; alt: string }[]; slug: string }) {
  if (shots.length === 0) {
    const dev = process.env.NODE_ENV !== "production";
    return (
      <div className="grid place-items-center rounded-card border-2 border-dashed border-accent bg-white/60 p-10 text-center">
        <ImagePlus className="text-royal" aria-hidden />
        <p className="mt-3 font-display text-lg font-bold text-navy">Screenshots coming soon</p>
        {dev && (
          <p className="mt-2 max-w-md text-sm text-muted">
            Add images (png, jpg, webp) to <code className="rounded bg-mist px-1.5 py-0.5 font-mono text-xs">portfolio-content/assets/projects/{slug}/screenshots/</code> and they will appear here automatically. (This tip is only visible while running locally.)
          </p>
        )}
      </div>
    );
  }
  return (
    <ul className="columns-2 gap-4 md:columns-3">
      {shots.map((s) => (
        <li key={s.src} className="mb-4 break-inside-avoid">
          <a href={s.src} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition hover:shadow-lift">
            <Image src={s.src} alt={s.alt} width={900} height={900} sizes="(max-width: 768px) 50vw, 360px" className="h-auto w-full" loading="lazy" />
          </a>
        </li>
      ))}
    </ul>
  );
}
