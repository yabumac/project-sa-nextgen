import { ArrowUpRight, MapPin } from 'lucide-react';
import { OVERALL_SLICE_PERCENT, PROGRESS_TRACKS, LINKS } from '../data/site';
import { Reveal } from './Reveal';
import { SectorMap } from './SectorMap';

export function ProgressTracker() {
  return (
    <section id="progress" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a33]">
                01 // Live Rebuild Progress
              </p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-[0.9] tracking-[0.01em] text-[#fff6ea] sm:text-6xl lg:text-7xl">
                Track Every Block.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#d9c3ac] sm:text-base">
                Every merged pull request moves the needle forward. Progress is tracked honestly
                against our first gate: one fully rebuilt, playable block in Ganton.
              </p>
            </div>

            <div className="ls-panel-active rounded-2xl p-6 sm:p-7 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffc45a]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Phase 02 Vertical Slice
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d9c3ac]">
                  [ Pre-Alpha Snapshot ]
                </span>
              </div>

              <div className="mt-4 flex items-end justify-between gap-4">
                <span className="text-sunset-gradient font-display text-6xl leading-none sm:text-7xl">
                  {OVERALL_SLICE_PERCENT}%
                </span>
                <a
                  href={LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ls-btn-primary inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[11px] font-bold uppercase tracking-[0.08em]"
                >
                  <span>Push It Higher</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div
                className="mt-5 h-4 w-full overflow-hidden rounded-md border border-[#ffd29e]/20 bg-[#120c09]"
                role="progressbar"
                aria-valuenow={OVERALL_SLICE_PERCENT}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Phase 02 vertical slice overall completion"
              >
                <div
                  className="progress-stripe-fill h-full rounded-sm transition-all duration-700"
                  style={{ width: `${OVERALL_SLICE_PERCENT}%` }}
                />
              </div>

              <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#b3987d]">
                <span>0% Repo Setup</span>
                <span>50% Cars &amp; Physics</span>
                <span>100% Playable Block</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={60} className="mt-10">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROGRESS_TRACKS.map((track) => (
              <div key={track.id} className="ls-panel rounded-xl p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-condensed text-xl font-extrabold uppercase tracking-[0.02em] text-[#fff6ea]">
                    {track.label}
                  </h3>
                  <span
                    className={`font-mono text-sm font-bold ${
                      track.accent === 'green' ? 'text-[#55d988]' : 'text-[#ff9a33]'
                    }`}
                  >
                    {track.percent}%
                  </span>
                </div>
                <div
                  className="mt-3 h-2.5 w-full overflow-hidden rounded-sm bg-[#120c09]"
                  role="progressbar"
                  aria-valuenow={track.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${track.label} completion`}
                >
                  <div
                    className={`h-full rounded-sm ${
                      track.accent === 'green'
                        ? 'progress-green-fill'
                        : 'bg-gradient-to-r from-[#c95674] via-[#e85d22] to-[#ff9a33]'
                    }`}
                    style={{ width: `${track.percent}%` }}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#a38a74]">
                  <span className="truncate">{track.detail}</span>
                  <span className="shrink-0 text-[#e4d2bc]">[{track.status}]</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delayMs={100} className="mt-10">
          <SectorMap />
        </Reveal>
      </div>
    </section>
  );
}
