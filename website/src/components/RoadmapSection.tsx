import { ArrowRight } from 'lucide-react';
import roadmapOverlook from '../assets/roadmap-overlook.jpg';
import { ROADMAP_PHASES, type RoadmapPhase } from '../data/site';
import { Reveal } from './Reveal';

function statusBadge(status: RoadmapPhase['status']) {
  switch (status) {
    case 'ACTIVE FOCUS':
      return 'bg-[#ff8a2b]/20 text-[#ffc45a] ring-1 ring-[#ff8a2b]/55';
    case 'FOUNDATION':
      return 'bg-[#42c272]/18 text-[#7be6a2] ring-1 ring-[#42c272]/45';
    case 'PLANNED':
      return 'bg-[#ffd29e]/8 text-[#d9c3ac] ring-1 ring-[#ffd29e]/20';
    case 'FUTURE':
      return 'bg-transparent text-[#a38a74] ring-1 ring-[#ffd29e]/14';
  }
}

export function RoadmapSection() {
  return (
    <section id="roadmap" className="relative border-t border-[#ffd29e]/10 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a33]">
                05 // Roadmap
              </p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-[0.9] tracking-[0.01em] text-[#fff6ea] sm:text-6xl lg:text-7xl">
                Vertical Slice First.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#d9c3ac] sm:text-base">
              Open-world remakes stall when they chase the entire map on day one. We prove driving
              weight, golden-hour lighting, and spatial audio on one Ganton block before scaling.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={50} className="mt-10">
          <div className="ls-panel relative aspect-[21/7] min-h-[190px] w-full overflow-hidden rounded-2xl">
            <img
              src={roadmapOverlook}
              alt="Nocturnal canyon overlook looking across a coastal metropolitan grid of muted amber streetlights"
              loading="lazy"
              className="h-full w-full object-cover object-center sepia-[0.14] saturate-[1.2]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#140e0b]/90 via-[#1a110e]/32 to-[#140e0b]/90"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ffc45a]">
                  Current Gate // Phase 02
                </span>
                <p className="mt-1 font-condensed text-2xl font-extrabold uppercase tracking-[0.02em] text-[#fff6ea] sm:text-3xl">
                  1 Playable Block — 3–5 Remade Cars — 60+ FPS @ 1440p
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#f0dcc2]">
                Phase 01 → Phase 04
              </span>
            </div>
          </div>
        </Reveal>

        <ol className="mt-8 space-y-4">
          {ROADMAP_PHASES.map((item, idx) => (
            <Reveal key={item.phase} delayMs={idx * 60}>
              <li
                className={`grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-12 lg:gap-8 ${
                  item.isActive ? 'ls-panel-active' : 'ls-panel'
                }`}
              >
                <div className="flex flex-row items-baseline justify-between gap-4 lg:col-span-3 lg:flex-col lg:justify-start">
                  <span
                    className={`font-display text-6xl leading-none ${
                      item.isActive ? 'text-sunset-gradient' : 'text-[#ffd29e]/22'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] ${statusBadge(item.status)}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b3987d]">
                    {item.phase} · {item.percent}% COMPLETE
                  </span>
                  <h3 className="mt-1.5 font-condensed text-3xl font-extrabold uppercase leading-none text-[#fff6ea]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.06em] text-[#ffc45a]">
                    {item.subtitle}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#d9c3ac]">{item.summary}</p>
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-sm bg-[#120c09]">
                    <div
                      className={
                        item.percent >= 50
                          ? 'progress-green-fill h-full rounded-sm'
                          : 'progress-stripe-fill h-full rounded-sm'
                      }
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-[#ffd29e]/12 lg:pl-8">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a38a74]">
                    Deliverables
                  </span>
                  <ul className="mt-4 space-y-3">
                    {item.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-3 text-sm leading-snug text-[#f0dcc2]"
                      >
                        <ArrowRight
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            item.isActive ? 'text-[#ff9a33]' : 'text-[#8f7964]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
