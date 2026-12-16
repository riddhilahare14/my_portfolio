import { profile } from "@content/profile/profile";
import { skillBadge } from "@/lib/utils";
import { Sparkle, SectionTitle, Squiggle, Wave } from "./decor";
import { Reveal } from "./Reveal";

export function Toolkit() {
  const groups = Object.entries(profile.skills);
  return (
    <section className="container-x pt-20" aria-labelledby="tk-title">
      <Reveal>
        <div className="relative overflow-hidden rounded-xl2 border border-line bg-white/80 p-6 shadow-soft sm:p-10">
          <Wave pos="br" className="opacity-60" />
          <div className="relative flex flex-wrap items-start justify-between gap-6">
            <div id="tk-title"><SectionTitle sub="Tools I reach for when building and shipping software.">Technical Toolkit</SectionTitle></div>
            <div className="hidden text-right sm:block">
              <p className="font-display text-3xl font-extrabold leading-tight text-navy">Build.<br />Ship.<br />Learn.</p>
              <Squiggle className="ml-auto mt-3" />
              <Sparkle className="ml-auto mt-2" />
            </div>
          </div>
          <div className="relative mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2">
            {groups.map(([group, items]) => (
              <div key={group}>
                <h3 className="font-display text-base font-bold text-navy">{group}</h3>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-4">
                  {items.map((name) => {
                    const { abbr, color } = skillBadge(name);
                    return (
                      <li key={name} className="flex w-[76px] flex-col items-center gap-2 text-center">
                        <span aria-hidden className="grid h-14 w-14 place-items-center rounded-full font-display text-sm font-bold text-white shadow-soft" style={{ background: color }}>{abbr}</span>
                        <span className="text-xs font-medium leading-tight text-ink/80">{name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
