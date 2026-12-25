import { ArrowRight } from 'lucide-react';
import roadmapOverlook from '../assets/roadmap-overlook.jpg';
import { ROADMAP_PHASES, type RoadmapPhase } from '../data/site';
import { Reveal } from './Reveal';

function statusColor(status: RoadmapPhase['status']) {
  switch (status) {
    case 'ACTIVE FOCUS':
      return 'text-[#ffbe5c] border-[#f59226] bg-[#f59226]/16';
    case 'FOUNDATION':
      return 'text-[#fbf2e1] border-[#ffd8a8]/[0.28] bg-[#ffd8a8]/[0.06]';
    case 'PLANNED':
      return 'text-[#c9b89f] border-[#ffd8a8]/[0.16] bg-transparent';
    case 'FUTURE':
      return 'text-[#94816a] border-[#ffd8a8]/[0.1] bg-transparent';
  }
}

export function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative border-t border-[#ffd8a8]/[0.12] bg-[#120d09] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-6 border-b border-[#ffd8a8]/[0.12] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f59226]">
                03 // Roadmap
              </p>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.015em] text-[#fbf2e1] sm:text-6xl lg:text-7xl">
                Vertical Slice First.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#c9b89f] sm:text-base">
              Open-world remakes die when they try to build the whole map on day one. We prove
              driving weight, golden-hour lighting, and spatial audio on one Ganton block before
              scaling the state.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={50} className="mt-10">
          <div className="relative aspect-[21/7] min-h-[200px] w-full overflow-hidden border border-[#ffd8a8]/[0.14] bg-[#0e0a07]">
            <img
              src={roadmapOverlook}
              alt="Nocturnal canyon overlook looking across a coastal metropolitan grid of muted amber streetlights"
              loading="lazy"
              className="h-full w-full object-cover object-center sepia-[0.18] saturate-[1.2]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#120d09]/90 via-[#1a1008]/32 to-[#120d09]/90"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#ffbe5c]">
                  Current Gate // Phase 02
                </span>
                <p className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.02em] text-[#fbf2e1] sm:text-3xl">
                  1 Playable Block — 3–5 Remade Cars — 60+ FPS @ 1440p
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e6d6be]">
                PHASE 01 → PHASE 04
              </span>
            </div>
          </div>
        </Reveal>

        <ol className="mt-10 border-t border-[#ffd8a8]/[0.12] divide-y divide-[#ffd8a8]/[0.12]">
          {ROADMAP_PHASES.map((item, idx) => (
            <Reveal key={item.phase} delayMs={idx * 60}>
              <li
                className={`relative grid gap-6 py-9 transition-colors lg:grid-cols-12 lg:gap-8 lg:py-11 ${
                  item.isActive
                    ? 'border-l-[3px] border-l-[#f59226] bg-gradient-to-r from-[#28180c]/95 via-[#1c130c]/80 to-transparent pl-5 pr-4 sm:pl-7'
                    : 'hover:bg-[#ffd8a8]/[0.02]'
                }`}
              >
                <div className="flex flex-row items-baseline justify-between gap-4 lg:col-span-3 lg:flex-col lg:justify-start">
                  <span
                    className={`font-display text-6xl font-extrabold leading-none tracking-[-0.03em] sm:text-7xl ${
                      item.isActive ? 'text-sunset-gradient' : 'text-[#ffbe5c]/[0.18]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span
                    className={`inline-block border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] ${statusColor(item.status)}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="lg:col-span-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94816a]">
                    {item.phase}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-extrabold uppercase leading-[1.0] tracking-[0.01em] text-[#fbf2e1] sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.06em] text-[#f0dec1]">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#c9b89f]">{item.summary}</p>
                </div>

                <div className="lg:col-span-5 lg:border-l lg:border-[#ffd8a8]/[0.1] lg:pl-8">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#94816a]">
                    Deliverables
                  </span>
                  <ul className="mt-4 space-y-3">
                    {item.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-start gap-3 text-sm leading-snug text-[#e6d6be]"
                      >
                        <ArrowRight
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            item.isActive ? 'text-[#f59226]' : 'text-[#7c6954]'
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
