import Image from "next/image";
import { getCompanyLogo } from "@/lib/assets";
import type { ExperienceItem } from "@content/types";

export function ExperienceTimeline({ items, bulletLimit }: { items: ExperienceItem[]; bulletLimit?: number }) {
  return (
    <ol className="relative ml-2 border-l-2 border-royal/20">
      {items.map((e) => {
        const logo = getCompanyLogo(e.logo);
        const bullets = bulletLimit ? e.bullets.slice(0, bulletLimit) : e.bullets;
        return (
          <li key={e.id} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-[3px] border-white bg-royal shadow-soft" aria-hidden />
            <div className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-4">
                  {logo ? (
                    <Image src={logo} alt={`${e.company} logo`} width={48} height={48} className="h-12 w-12 rounded-xl border border-line bg-white object-contain p-1.5" />
                  ) : (
                    <span aria-hidden className="grid h-12 w-12 place-items-center rounded-xl bg-mist font-display text-lg font-bold text-royal">{e.company[0]}</span>
                  )}
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">{e.role}</h3>
                    <p className="text-sm font-medium text-royal">{e.company}</p>
                  </div>
                </div>
                <p className="rounded-full bg-mist px-3 py-1 font-mono text-xs text-navy">{e.period}</p>
              </div>
              {e.summary && <p className="mt-4 text-sm text-muted">{e.summary}</p>}
              <ul className="mt-4 grid gap-2.5 text-sm leading-relaxed text-ink/85">
                {bullets.map((b) => (
                  <li key={b} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal" aria-hidden />{b}</li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
