import Image from "next/image";
import { cn } from "@/lib/utils";

/** Arched photo frame (like the template). Shows a friendly illustration until you add a photo. */
export function ProfileAvatar({ src, name, className }: { src: string | null; name: string; className?: string }) {
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] border-[6px] border-white bg-sky shadow-soft", className)}>
      {src ? (
        <Image src={src} alt={`Portrait of ${name}`} fill sizes="(max-width: 768px) 60vw, 280px" className="object-cover" priority />
      ) : (
        <svg role="img" aria-label="Profile photo placeholder" viewBox="0 0 200 250" className="h-full w-full">
          <defs>
            <linearGradient id="av" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#DCF1FF" /><stop offset="1" stopColor="#A9C9E8" />
            </linearGradient>
          </defs>
          <rect width="200" height="250" fill="url(#av)" />
          <circle cx="100" cy="98" r="40" fill="#1B3F9B" />
          <path d="M20 250c0-52 36-88 80-88s80 36 80 88Z" fill="#0F2A6B" />
          <path d="M70 90c6-30 54-36 62-2-18-8-44-10-62 2Z" fill="#0F2A6B" />
          <path d="M150 40l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#fff" />
        </svg>
      )}
    </div>
  );
}
