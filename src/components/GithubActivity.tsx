import { ArrowUpRight, Star } from "lucide-react";
import { profile } from "@content/profile/profile";
import { projects } from "@content/projects";
import { getContributions, getRepos } from "@/lib/github";
import { GithubIcon, SectionTitle } from "./decor";
import { Reveal } from "./Reveal";

const LEVELS = ["bg-[#E8EFFD]", "bg-[#C3D9F5]", "bg-[#8FB4E6]", "bg-[#3F6FC4]", "bg-[#0F2A6B]"];

export async function GithubActivity() {
  const [contrib, repos] = await Promise.all([getContributions(), getRepos()]);
  // Static fallback: your featured projects' repositories (no API needed).
  const staticRepos = projects.filter((p) => p.githubUrl).map((p) => ({ name: p.name, url: p.githubUrl!, description: p.shortDescription, language: p.technologies[0] ?? null, stars: -1 }));
  const list = repos.length ? repos : staticRepos.slice(0, 4);

  return (
    <section className="container-x pt-20" aria-labelledby="gh-title">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div id="gh-title"><SectionTitle>GitHub Activity</SectionTitle></div>
          <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><GithubIcon className="h-4 w-4" /> @{profile.github.username}</a>
        </div>
        {/* <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]"> */}
        <div className="mt-6 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-5">
          <div className="card min-w-0 p-4 sm:p-6">
            {contrib ? (
              <>
                <p className="font-display text-lg font-bold text-navy">{contrib.total.toLocaleString()} contributions in the last year</p>
                {/* <div className="mt-5 overflow-x-auto pb-2" role="img" aria-label={`GitHub contribution calendar, ${contrib.total} contributions in the last year`}>
                  <div className="flex w-max gap-[3px]">
                    {contrib.weeks.map((w, i) => (
                      <div key={i} className="flex flex-col gap-[3px]">
                        {w.map((d, j) => (
                          <span key={j} title={d.date ? `${d.date}` : undefined} className={`h-[11px] w-[11px] rounded-[3px] ${d.level < 0 ? "opacity-0" : LEVELS[Math.min(d.level, 4)]}`} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div> */}

                <div
                  className="mt-5 w-full"
                  role="img"
                  aria-label={`GitHub contribution calendar, ${contrib.total} contributions in the last year`}
                >
                  <div className="flex w-full gap-[2px]">
                    {contrib.weeks.map((w, i) => (
                      <div key={i} className="flex min-w-0 flex-1 flex-col gap-[2px]">
                        {w.map((d, j) => (
                          <span
                            key={j}
                            title={d.date ? `${d.date}` : undefined}
                            className={`aspect-square w-full rounded-[2px] ${
                              d.level < 0
                                ? "opacity-0"
                                : LEVELS[Math.min(d.level, 4)]
                            }`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-muted">Less {LEVELS.map((l) => <span key={l} className={`h-[11px] w-[11px] rounded-[3px] ${l}`} />)} More</div>
              </>
            ) : (
              <div className="grid h-full place-items-center rounded-2xl bg-mist/60 p-8 text-center">
                <div>
                  <GithubIcon className="mx-auto h-9 w-9 text-royal" />
                  <p className="mt-3 font-display text-lg font-bold text-navy">See my work on GitHub</p>
                  <p className="mt-1 text-sm text-muted">The live contribution calendar isn&apos;t available right now.</p>
                  <a href={profile.github.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5">Open profile <ArrowUpRight size={16} aria-hidden /></a>
                </div>
              </div>
            )}
          </div>
          <div className="card min-w-0 p-4 sm:p-6">
            <h3 className="font-display text-lg font-bold text-navy">Most Recent repositories</h3>
            <ul className="mt-4 grid gap-3">
              {list.map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="group block rounded-2xl border border-line p-4 transition hover:border-royal/40 hover:bg-mist/50">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-medium text-navy">{r.name}</span>
                      <ArrowUpRight size={15} className="text-muted transition group-hover:text-royal" aria-hidden />
                    </div>
                    {r.description && <p className="mt-1 line-clamp-2 text-xs text-muted">{r.description}</p>}
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted">
                      {r.language && <span>{r.language}</span>}
                      {r.stars >= 0 && <span className="inline-flex items-center gap-1"><Star size={12} aria-hidden /> {r.stars}</span>}
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
