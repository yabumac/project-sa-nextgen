import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import vehiclePipeline from '../assets/vehicle-pipeline.jpg';
import { CONCEPT_SHOTS, PIPELINE_CALLOUTS } from '../data/site';
import { Reveal } from './Reveal';

export function ConceptGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activePipeline, setActivePipeline] = useState(0);

  const activeShot = CONCEPT_SHOTS[activeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % CONCEPT_SHOTS.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + CONCEPT_SHOTS.length) % CONCEPT_SHOTS.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen]);

  const stepShot = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + CONCEPT_SHOTS.length) % CONCEPT_SHOTS.length);
  };

  return (
    <section
      id="concepts"
      className="relative border-t border-white/[0.08] bg-[#0e1116] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col gap-5 border-b border-white/[0.1] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#d97f36]">
                02 // Concept Screenshots
              </p>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.015em] text-[#f1f3f5] sm:text-6xl lg:text-7xl">
                Visual Target Frames.
              </h2>
            </div>
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#e8964e]">
                [ CONCEPT ART — TARGET LOOKDEV ]
              </span>
              <p className="max-w-md text-xs leading-relaxed text-[#8d96a5] lg:text-right">
                Atmospheric lighting, PBR surface response, and camera framing benchmarks guiding
                Phase 02–04 contributors. Click any frame for fullscreen inspection.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Primary Widescreen Concept Frame */}
        <Reveal delayMs={60} className="mt-10">
          <div className="relative overflow-hidden border border-white/[0.12] bg-[#090b0f]">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={activeShot.image}
                alt={activeShot.alt}
                onClick={() => setLightboxOpen(true)}
                className="h-full w-full cursor-zoom-in object-cover object-center transition-transform duration-700 hover:scale-[1.015]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#090b0f]/95 via-[#090b0f]/45 to-transparent"
              />

              {/* Top Controls Bar */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
                <span className="bg-[#090b0f]/80 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f1f3f5] backdrop-blur-sm border border-white/[0.12]">
                  FRAME {activeShot.index} / 0{CONCEPT_SHOTS.length}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepShot(-1)}
                    aria-label="Previous concept frame"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.18] bg-[#090b0f]/80 text-[#f1f3f5] backdrop-blur-sm transition-colors hover:border-[#d97f36] hover:text-[#e8964e]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepShot(1)}
                    aria-label="Next concept frame"
                    className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.18] bg-[#090b0f]/80 text-[#f1f3f5] backdrop-blur-sm transition-colors hover:border-[#d97f36] hover:text-[#e8964e]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen concept viewer"
                    className="inline-flex h-10 items-center gap-2 border border-white/[0.18] bg-[#090b0f]/80 px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f1f3f5] backdrop-blur-sm transition-colors hover:border-[#d97f36] hover:text-[#e8964e]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Expand</span>
                  </button>
                </div>
              </div>

              {/* Lower Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#e8964e]">
                      {activeShot.location} // {activeShot.lighting}
                    </p>
                    <h3 className="mt-1.5 font-display text-3xl font-extrabold uppercase leading-none tracking-[0.01em] text-[#f1f3f5] sm:text-5xl">
                      {activeShot.title}
                    </h3>
                  </div>
                  <p className="max-w-lg text-xs leading-relaxed text-[#cfd5de] sm:text-sm">
                    {activeShot.caption}
                  </p>
                </div>
              </div>
            </div>

            {/* 4-Frame Sharp Filmstrip Selector */}
            <div
              className="grid grid-cols-2 border-t border-white/[0.1] bg-[#0b0d10] md:grid-cols-4 md:divide-x md:divide-white/[0.08]"
              role="tablist"
              aria-label="Select concept screenshot"
            >
              {CONCEPT_SHOTS.map((shot, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative flex flex-col text-left transition-colors focus:outline-none focus-visible:bg-[#161b24] ${
                      selected ? 'bg-[#14181f]' : 'bg-[#0b0d10] hover:bg-[#11151c]'
                    }`}
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={shot.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className={`h-full w-full object-cover transition-all duration-300 ${
                          selected
                            ? 'opacity-100 scale-100'
                            : 'opacity-45 grayscale-[35%] group-hover:opacity-80 group-hover:grayscale-0'
                        }`}
                      />
                    </div>
                    <div className="px-3.5 py-3">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                        <span className={selected ? 'text-[#e8964e]' : 'text-[#76808f]'}>
                          {shot.index}
                        </span>
                        <span className="truncate pl-2 text-[#76808f]">{shot.lighting.split('/')[0].trim()}</span>
                      </div>
                      <p
                        className={`mt-1 truncate font-display text-base font-bold uppercase tracking-[0.02em] ${
                          selected ? 'text-[#f1f3f5]' : 'text-[#9aa3b2] group-hover:text-[#f1f3f5]'
                        }`}
                      >
                        {shot.title}
                      </p>
                    </div>
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[3px] bg-[#d97f36]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Secondary Split Technical Breakdown: Wireframe-to-PBR Sedan */}
        <Reveal delayMs={100} className="mt-16">
          <div className="grid border border-white/[0.1] bg-[#0b0d10] lg:grid-cols-12">
            <div className="relative lg:col-span-8 border-b border-white/[0.1] lg:border-b-0 lg:border-r">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b0d10]">
                <img
                  src={vehiclePipeline}
                  alt="Split CGI breakdown of an unbadged 1990s sedan showing wireframe topology on the left and satin charcoal PBR bodywork on the right"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute left-4 top-4 bg-[#0b0d10]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d5dae2] border border-white/[0.12]">
                  Vehicle Shader Breakdown // Mesh → PBR
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-4">
              <div className="divide-y divide-white/[0.08]">
                {PIPELINE_CALLOUTS.map((stage, idx) => {
                  const selected = activePipeline === idx;
                  return (
                    <button
                      key={stage.label}
                      type="button"
                      onClick={() => setActivePipeline(idx)}
                      className={`relative block w-full p-6 text-left transition-colors ${
                        selected ? 'bg-[#14181f]' : 'hover:bg-[#10141a]'
                      }`}
                    >
                      {selected && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-[3px] bg-[#d97f36]"
                        />
                      )}
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                          selected ? 'text-[#e8964e]' : 'text-[#76808f]'
                        }`}
                      >
                        {stage.index} / {stage.label}
                      </span>
                      <p className="mt-1.5 font-display text-2xl font-bold uppercase tracking-[0.01em] text-[#f1f3f5]">
                        {stage.value}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#9ca4b1]">{stage.detail}</p>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-white/[0.08] px-6 py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#76808f]">
                Unbadged real-world-inspired concept asset
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Fullscreen Cinema Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#060709]/96 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Concept screenshot ${activeShot.title}`}
        >
          <div className="flex items-center justify-between border-b border-white/[0.1] px-5 py-4 sm:px-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#cfd5de]">
              <span className="text-[#e8964e]">FRAME {activeShot.index}</span> — {activeShot.title}{' '}
              <span className="hidden text-[#76808f] sm:inline">// {activeShot.focus}</span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen viewer"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.2] text-[#f1f3f5] hover:border-[#d97f36] hover:text-[#e8964e]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center p-4 sm:p-10 overflow-hidden">
            <button
              type="button"
              onClick={() => stepShot(-1)}
              aria-label="Previous screenshot"
              className="absolute left-3 sm:left-6 z-10 inline-flex h-12 w-12 items-center justify-center border border-white/[0.2] bg-[#0b0d10]/85 text-[#f1f3f5] hover:border-[#d97f36]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={activeShot.image}
              alt={activeShot.alt}
              className="max-h-[76vh] max-w-full object-contain border border-white/[0.1]"
            />

            <button
              type="button"
              onClick={() => stepShot(1)}
              aria-label="Next screenshot"
              className="absolute right-3 sm:right-6 z-10 inline-flex h-12 w-12 items-center justify-center border border-white/[0.2] bg-[#0b0d10]/85 text-[#f1f3f5] hover:border-[#d97f36]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/[0.1] px-5 py-4 text-xs text-[#a4acb8] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="max-w-3xl">{activeShot.caption}</p>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-[#76808f]">
              Use ← / → keys · Esc to close
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
