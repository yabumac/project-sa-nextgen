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
    contributions: 3,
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
    <section
      id="race"
      className="relative border-t-2 border-[#1b1109] bg-[#ecdec2] py-20 text-[#1b1109] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 border-b-2 border-[#1b1109]/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#216338]">
                06 // Contributor Race
              </p>
              <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[#1b1109] sm:text-6xl lg:text-7xl">
                Race to the finish. Same goal.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <span className="border border-[#1b1109] bg-[#2c7a47] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#fbf3e4]">
                {sourceLabel}
              </span>
              <p className="max-w-sm text-xs leading-relaxed text-[#4f3b2b] lg:text-right">
                Pulls real merged contributors directly from GitHub. Every commit pushes the same
                community finish line closer.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Sprint Checkpoints Bar */}
        <Reveal delayMs={40} className="mt-8">
          <div className="border-2 border-[#1b1109] bg-[#1b1109] p-5 text-[#fbf3e4] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ffd8a8]/[0.14]">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ffbe4d]">
                <Flag className="h-4 w-4" aria-hidden="true" />
                Sprint 01 → Ganton Vertical Slice
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#e0cfb7]">
                2 / 5 Checkpoints Cleared
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {RACE_CHECKPOINTS.map((cp) => (
                <div
                  key={cp.label}
                  className={`flex items-center gap-2.5 border px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.06em] ${
                    cp.done
                      ? 'border-[#46a868] bg-[#2c7a47]/25 text-[#c8f5d6]'
                      : 'border-[#ffd8a8]/[0.18] bg-[#261a11] text-[#c9b89f]'
                  }`}
                >
                  {cp.done ? (
                    <CheckSquare className="h-4 w-4 shrink-0 text-[#59d081]" aria-hidden="true" />
                  ) : (
                    <Square className="h-4 w-4 shrink-0 text-[#f58a1f]" aria-hidden="true" />
                  )}
                  <span className="leading-tight">{cp.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Real GitHub Leaderboard */}
          <Reveal delayMs={70} className="lg:col-span-6">
            <div className="h-full border-2 border-[#1b1109] bg-[#fff9ef] shadow-[6px_6px_0_#1b1109]">
              <div className="flex items-center justify-between border-b-2 border-[#1b1109] bg-[#f58a1f] px-5 py-3.5 text-[#1b1109]">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em]">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Merged Contributors
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
                  Commits on main
                </span>
              </div>

              <ul className="divide-y divide-[#1b1109]/15">
                {contributors.map((person, idx) => {
                  const pct = Math.max(12, Math.round((person.contributions / maxCommits) * 100));
                  return (
                    <li key={person.login} className="px-5 py-4">
                      <div className="flex items-center justify-between gap-4">
                        <a
                          href={person.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-3.5"
                        >
                          <span className="font-display text-2xl font-extrabold leading-none text-[#c94a14] w-7">
                            0{idx + 1}
                          </span>
                          {person.avatar_url ? (
                            <img
                              src={person.avatar_url}
                              alt=""
                              aria-hidden="true"
                              className="h-9 w-9 border border-[#1b1109] object-cover"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="inline-flex h-9 w-9 items-center justify-center border border-[#1b1109] bg-[#1b1109] font-display text-base font-extrabold uppercase text-[#ffbe4d]"
                            >
                              {person.login.slice(0, 2)}
                            </span>
                          )}
                          <div>
                            <p className="font-display text-xl font-extrabold uppercase tracking-[0.01em] text-[#1b1109] group-hover:text-[#c94a14]">
                              @{person.login}
                            </p>
                            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6b5340]">
                              {idx === 0 ? 'Founding Lead' : 'Active Contributor'}
                            </p>
                          </div>
                        </a>

                        <span className="font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#1b1109]">
                          {person.contributions}{' '}
                          {person.contributions === 1 ? 'Commit' : 'Commits'}
                        </span>
                      </div>

                      <div className="mt-3 h-2.5 w-full border border-[#1b1109]/35 bg-[#e6d5b8]">
                        <div
                          className={
                            idx === 0 ? 'progress-stripe-fill h-full' : 'progress-green-fill h-full'
                          }
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t-2 border-[#1b1109] bg-[#efe1c8] px-5 py-4 text-xs text-[#4f3b2b]">
                Merge a clean-room PR on GitHub to appear here automatically—code, 3D rigs, audio
                stems, docs, or QA checklists all count.
              </div>
            </div>
          </Reveal>

          {/* Right: Open Claimable Founding Seats */}
          <Reveal delayMs={110} className="lg:col-span-6">
            <div className="h-full border-2 border-[#1b1109] bg-[#fff9ef] shadow-[6px_6px_0_#1b1109]">
              <div className="flex items-center justify-between border-b-2 border-[#1b1109] bg-[#2c7a47] px-5 py-3.5 text-[#fbf3e4]">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em]">
                  Open Founding Seats
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
                  Claim Your Spot
                </span>
              </div>

              <ul className="divide-y divide-[#1b1109]/15">
                {FOUNDING_SEATS.map((seat) => (
                  <li
                    key={seat.rank}
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-display text-2xl font-extrabold leading-none text-[#1b1109]/35 w-7">
                        {seat.rank}
                      </span>
                      <div>
                        <p className="font-display text-xl font-extrabold uppercase leading-none text-[#1b1109]">
                          {seat.role}
                        </p>
                        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6b5340]">
                          {seat.track} // {seat.target}
                        </p>
                      </div>
                    </div>

                    <a
                      href={seat.claimUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 border border-[#1b1109] bg-[#1b1109] px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#fbf3e4] transition-colors hover:bg-[#f58a1f] hover:text-[#1b1109]"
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
