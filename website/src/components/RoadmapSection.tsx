import { ArrowRight } from 'lucide-react';
import roadmapOverlook from '../assets/roadmap-overlook.jpg';
import { ROADMAP_PHASES, type RoadmapPhase } from '../data/site';
import { Reveal } from './Reveal';

function statusColor(status: RoadmapPhase['status']) {
  switch (status) {
    case 'ACTIVE FOCUS':
      return 'text-[#1b1109] border-[#1b1109] bg-[#f58a1f]';
    case 'FOUNDATION':
      return 'text-[#fbf3e4] border-[#1b1109] bg-[#2c7a47]';
    case 'PLANNED':
      return 'text-[#1b1109] border-[#1b1109]/35 bg-[#ecdec2]';
    case 'FUTURE':
      return 'text-[#6b5340] border-[#1b1109]/20 bg-transparent';
  }
}

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative border-t-2 border-[#1b1109] bg-[#f5ebd7] py-20 text-[#1b1109] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-6 border-b-2 border-[#1b1109]/15 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#c94a14]">
                05 // Roadmap
              </p>
              <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[#1b1109] sm:text-6xl lg:text-7xl">
                Vertical Slice First.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#4f3b2b] sm:text-base">
              Open-world remakes stall when they chase the entire map on day one. We prove driving
              weight, golden-hour lighting, and spatial audio on one Ganton block before scaling.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={50} className="mt-10">
          <div className="relative aspect-[21/7] min-h-[200px] w-full overflow-hidden border-2 border-[#1b1109] bg-[#1a110a] shadow-[6px_6px_0_#1b1109]">
            <img
              src={roadmapOverlook}
              alt="Nocturnal canyon overlook looking across a coastal metropolitan grid of muted amber streetlights"
              loading="lazy"
              className="h-full w-full object-cover object-center sepia-[0.14] saturate-[1.25] brightness-[1.08]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#1a110a]/88 via-[#1a110a]/30 to-[#1a110a]/85"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#ffbe4d]">
                  Current Gate // Phase 02
                </span>
                <p className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.02em] text-[#fbf3e4] sm:text-3xl">
                  1 Playable Block — 3–5 Remade Cars — 60+ FPS @ 1440p
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f0dec1]">
                PHASE 01 → PHASE 04
              </span>
            </div>
          </div>
        </Reveal>

        <ol className="mt-10 border-t-2 border-[#1b1109] divide-y divide-[#1b1109]/15">
          {ROADMAP_PHASES.map((item, idx) => (
            <Reveal key={item.phase} delayMs={idx * 60}>
              <li
                className={`relative grid gap-6 py-9 lg:grid-cols-12 lg:gap-8 lg:py-11 ${
                  item.isActive
                    ? 'border-l-4 border-l-[#e05a14] bg-[#fff9ef] pl-5 pr-5 sm:pl-7 border-r border-[#1b1109]/15'
                    : ''
                }`}
              >
                <div className="flex flex-row items-baseline justify-between gap-4 lg:col-span-3 lg:flex-col lg:justify-start">
                  <span
                    className={`font-display text-6xl font-extrabold leading-none tracking-[-0.03em] sm:text-7xl ${
                      item.isActive ? 'text-[#e05a14]' : 'text-[#1b1109]/20'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span
                    className={`inline-block border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${statusColor(item.status)}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b5340]">
                    {item.phase} · {item.percent}% COMPLETE
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-extrabold uppercase leading-[1.0] tracking-[0.01em] text-[#1b1109] sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#c94a14]">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4f3b2b]">{item.summary}</p>
                  <div className="mt-4 h-2.5 w-full border border-[#1b1109]/40 bg-[#e5d4b6]">
                    <div
                      className={
                        item.percent >= 50 ? 'progress-green-fill h-full' : 'bg-[#e05a14] h-full'
                      }
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-[#1b1109]/15 lg:pl-8">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b5340]">
                    Deliverables
                  </span>
                  <ul className="mt-4 space-y-3">
                    {item.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-3 text-sm leading-snug text-[#2a1d13]"
                      >
                        <ArrowRight
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            item.isActive ? 'text-[#e05a14]' : 'text-[#6b5340]'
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
