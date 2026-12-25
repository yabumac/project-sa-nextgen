import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckSquare, Flag, Square, Trophy } from 'lucide-react';
import { FOUNDING_SEATS, LINKS, RACE_CHECKPOINTS } from '../data/site';
import { GitHubIcon } from './Icons';
import { Reveal } from './Reveal';

interface GitHubContributor {
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
}

const FALLBACK_CONTRIBUTORS: GitHubContributor[] = [
  {
    login: 'yabumac',
    avatar_url: '',
    html_url: 'https://github.com/yabumac',
    contributions: 4,
  },
];

export function ContributorRace() {
  const [contributors, setContributors] = useState<GitHubContributor[]>(FALLBACK_CONTRIBUTORS);
  const [sourceLabel, setSourceLabel] = useState<'LIVE GITHUB API' | 'FOUNDING ROSTER'>(
    'FOUNDING ROSTER',
  );

  useEffect(() => {
    const controller = new AbortController();
    fetch(LINKS.githubApiContributors, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: unknown) => {
        if (Array.isArray(data) && data.length > 0) {
          const parsed = data
            .filter(
              (item): item is GitHubContributor =>
                typeof item === 'object' &&
                item !== null &&
                typeof item.login === 'string' &&
                typeof item.contributions === 'number' &&
                typeof item.html_url === 'string',
            )
            .slice(0, 8);
          if (parsed.length > 0) {
            setContributors(parsed);
            setSourceLabel('LIVE GITHUB API');
          }
        }
      })
      .catch(() => {
        /* Gracefully fall back to founding roster if rate-limited or offline */
      });
    return () => controller.abort();
  }, []);

  const maxCommits = Math.max(1, ...contributors.map((c) => c.contributions));

  return (
    <section id="race" className="relative border-t border-[#ffd29e]/10 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a33]">
                06 // Crew Race
              </p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-[0.9] tracking-[0.01em] text-[#fff6ea] sm:text-6xl lg:text-7xl">
                Race to the Finish.{' '}
                <span className="text-sunset-gradient">Same Goal.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <span className="rounded-md bg-[#42c272]/18 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#7be6a2] ring-1 ring-[#42c272]/45">
                {sourceLabel}
              </span>
              <p className="max-w-sm text-xs leading-relaxed text-[#d9c3ac] lg:text-right">
                Pulls real merged contributors live from GitHub. Every commit moves the entire crew
                closer to playable Los Santos.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={40} className="mt-8">
          <div className="ls-panel rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ffd29e]/12">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ffc45a]">
                <Flag className="h-4 w-4" aria-hidden="true" />
                Sprint 01 → Ganton Vertical Slice
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#d9c3ac]">
                2 / 5 Checkpoints Cleared
              </span>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {RACE_CHECKPOINTS.map((cp) => (
                <div
                  key={cp.label}
                  className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.06em] ${
                    cp.done
                      ? 'border-[#42c272]/45 bg-[#152b1d]/80 text-[#c9f7da]'
                      : 'border-[#ffd29e]/14 bg-[#160f0c]/75 text-[#d9c3ac]'
                  }`}
                >
                  {cp.done ? (
                    <CheckSquare className="h-4 w-4 shrink-0 text-[#55d988]" aria-hidden="true" />
                  ) : (
                    <Square className="h-4 w-4 shrink-0 text-[#ff9a33]" aria-hidden="true" />
                  )}
                  <span className="leading-tight">{cp.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <Reveal delayMs={70} className="lg:col-span-6">
            <div className="ls-panel h-full overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-[#ffd29e]/12 bg-gradient-to-r from-[#3a2016] to-[#231618] px-6 py-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#ffc45a]">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Merged Contributors
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d9c3ac]">
                  Commits on main
                </span>
              </div>

              <ul className="divide-y divide-[#ffd29e]/10">
                {contributors.map((person, idx) => {
                  const pct = Math.max(14, Math.round((person.contributions / maxCommits) * 100));
                  return (
                    <li key={person.login} className="px-6 py-5">
                      <div className="flex items-center justify-between gap-4">
                        <a
                          href={person.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3.5"
                        >
                          <span className="text-sunset-gradient font-display text-2xl leading-none w-7">
                            0{idx + 1}
                          </span>
                          {person.avatar_url ? (
                            <img
                              src={person.avatar_url}
                              alt=""
                              aria-hidden="true"
                              className="h-10 w-10 rounded-lg border border-[#ffd29e]/25 object-cover"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ffbe5c]/45 bg-[#2a1a13] font-display text-base uppercase text-[#ffc45a]"
                            >
                              {person.login.slice(0, 2)}
                            </span>
                          )}
                          <div>
                            <p className="font-condensed text-xl font-extrabold uppercase tracking-[0.02em] text-[#fff6ea] group-hover:text-[#ffc45a]">
                              @{person.login}
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#a38a74]">
                              {idx === 0 ? 'Founding Lead' : 'Active Contributor'}
                            </p>
                          </div>
                        </a>

                        <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#fff6ea]">
                          {person.contributions}{' '}
                          {person.contributions === 1 ? 'Commit' : 'Commits'}
                        </span>
                      </div>

                      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-sm bg-[#120c09]">
                        <div
                          className={
                            idx === 0
                              ? 'progress-stripe-fill h-full rounded-sm'
                              : 'progress-green-fill h-full rounded-sm'
                          }
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-[#ffd29e]/10 bg-[#150e0b]/70 px-6 py-4 text-xs text-[#cbb69f]">
                Merge a clean-room PR on GitHub to appear here automatically—code, 3D rigs, audio
                stems, docs, or QA checklists all count.
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={110} className="lg:col-span-6">
            <div className="ls-panel h-full overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-[#ffd29e]/12 bg-gradient-to-r from-[#183022] to-[#1e1d19] px-6 py-4">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#7be6a2]">
                  Open Founding Seats
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#d9c3ac]">
                  Claim Your Spot
                </span>
              </div>

              <ul className="divide-y divide-[#ffd29e]/10">
                {FOUNDING_SEATS.map((seat) => (
                  <li
                    key={seat.rank}
                    className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-display text-2xl leading-none text-[#ffd29e]/30 w-7">
                        {seat.rank}
                      </span>
                      <div>
                        <p className="font-condensed text-xl font-extrabold uppercase leading-none text-[#fff6ea]">
                          {seat.role}
                        </p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#b3987d]">
                          {seat.track} // {seat.target}
                        </p>
                      </div>
                    </div>

                    <a
                      href={seat.claimUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#ffd29e]/22 bg-[#160f0c] px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#fff6ea] transition-colors hover:border-[#ff8a2b] hover:bg-[#ff8a2b] hover:text-[#150d09]"
                    >
                      <GitHubIcon className="h-3 w-3" />
                      <span>Claim Slot</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
