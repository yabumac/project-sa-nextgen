import { ArrowUpRight, MapPin } from 'lucide-react';
import { OVERALL_SLICE_PERCENT, PROGRESS_TRACKS, LINKS } from '../data/site';
import { Reveal } from './Reveal';
import { SectorMap } from './SectorMap';

export function ProgressTracker() {
  return (
    <section
      id="progress"
      className="relative border-t-[3px] border-[#f58a1f] bg-[#f5ebd7] py-20 text-[#1b1109] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Row: Vibrant Title + Overall Vertical Slice Bar */}
        <Reveal>
          <div className="grid gap-10 border-b-2 border-[#1b1109]/15 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#c94a14]">
                01 // Live Rebuild Progress
              </p>
              <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[#1b1109] sm:text-6xl lg:text-7xl">
                Built in the open. Track every block.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4f3b2b] sm:text-base">
                Every merged pull request moves the needle forward. We measure progress honestly
                against our first gate: one unmistakable, fully rebuilt playable block in Ganton.
              </p>
            </div>

            {/* Hero Overall Progress Meter */}
            <div className="lg:col-span-6 border-2 border-[#1b1109] bg-[#fff9ef] p-6 sm:p-7 shadow-[6px_6px_0_#1b1109]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c94a14]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Phase 02 Vertical Slice Completion
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6b5340]">
                  [ Pre-Alpha Snapshot ]
                </span>
              </div>

              <div className="mt-4 flex items-end justify-between gap-4">
                <span className="font-display text-6xl font-extrabold leading-none tracking-[-0.03em] text-[#1b1109] sm:text-7xl">
                  {OVERALL_SLICE_PERCENT}%
                </span>
                <a
                  href={LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#1b1109] bg-[#1b1109] px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#fbf3e4] transition-colors hover:bg-[#d94e14] hover:border-[#d94e14]"
                >
                  <span>Push This Higher</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Thick vibrant progress track */}
              <div
                className="mt-5 h-6 w-full overflow-hidden border-2 border-[#1b1109] bg-[#e6d5b8]"
                role="progressbar"
                aria-valuenow={OVERALL_SLICE_PERCENT}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Phase 02 vertical slice overall completion"
              >
                <div
                  className="progress-stripe-fill h-full transition-all duration-700"
                  style={{ width: `${OVERALL_SLICE_PERCENT}%` }}
                />
              </div>

              <div className="mt-3 flex justify-between font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#5e4735]">
                <span>0% Day 1 Repo</span>
                <span>50% Cars &amp; Physics</span>
                <span>100% Playable Block</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 6 Subsystem Progress Bars */}
        <Reveal delayMs={60} className="mt-12">
          <div className="grid gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
            {PROGRESS_TRACKS.map((track) => (
              <div key={track.id} className="border-t-2 border-[#1b1109]/20 pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-[0.01em] text-[#1b1109]">
                    {track.label}
                  </h3>
                  <span
                    className={`font-mono text-sm font-semibold ${
                      track.accent === 'green' ? 'text-[#216338]' : 'text-[#c94a14]'
                    }`}
                  >
                    {track.percent}%
                  </span>
                </div>
                <div
                  className="mt-2.5 h-3 w-full border border-[#1b1109]/40 bg-[#e5d4b6]"
                  role="progressbar"
                  aria-valuenow={track.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${track.label} completion`}
                >
                  <div
                    className={`h-full ${
                      track.accent === 'green' ? 'progress-green-fill' : 'bg-[#e05a14]'
                    }`}
                    style={{ width: `${track.percent}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#5c4534]">
                  <span className="truncate">{track.detail}</span>
                  <span className="shrink-0 font-semibold text-[#1b1109]">[{track.status}]</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Embedded Interactive Sector Map */}
        <Reveal delayMs={100} className="mt-16">
          <SectorMap />
        </Reveal>
      </div>
    </section>
  );
}
