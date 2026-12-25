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
    <section id="concepts" className="relative border-t border-[#ffd29e]/10 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a33]">
                04 // Concept Gallery
              </p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-[0.9] tracking-[0.01em] text-[#fff6ea] sm:text-6xl lg:text-7xl">
                Visual Target Frames.
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#d9c3ac] lg:text-right sm:text-sm">
              Lighting, PBR surface response, and camera benchmarks guiding Phase 02–04. Click any
              frame to expand fullscreen.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60} className="mt-10">
          <div className="ls-panel overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={activeShot.image}
                alt={activeShot.alt}
                onClick={() => setLightboxOpen(true)}
                className="h-full w-full cursor-zoom-in object-cover object-center transition-transform duration-700 hover:scale-[1.015]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#140d0a]/95 via-[#140d0a]/45 to-transparent"
              />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
                <span className="rounded-lg border border-[#ffd29e]/22 bg-[#160f0c]/82 px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fff6ea] backdrop-blur-md">
                  FRAME {activeShot.index} / 0{CONCEPT_SHOTS.length}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepShot(-1)}
                    aria-label="Previous concept frame"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ffd29e]/22 bg-[#160f0c]/82 text-[#fff6ea] backdrop-blur-md hover:border-[#ff8a2b] hover:text-[#ffc45a]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepShot(1)}
                    aria-label="Next concept frame"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ffd29e]/22 bg-[#160f0c]/82 text-[#fff6ea] backdrop-blur-md hover:border-[#ff8a2b] hover:text-[#ffc45a]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen concept viewer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#ffd29e]/22 bg-[#160f0c]/82 px-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#fff6ea] backdrop-blur-md hover:border-[#ff8a2b] hover:text-[#ffc45a]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Expand</span>
                  </button>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ffc45a]">
                      {activeShot.location} // {activeShot.lighting}
                    </p>
                    <h3 className="mt-1 font-display text-3xl uppercase leading-none text-[#fff6ea] sm:text-5xl">
                      {activeShot.title}
                    </h3>
                  </div>
                  <p className="max-w-lg text-xs leading-relaxed text-[#ecdcc6] sm:text-sm">
                    {activeShot.caption}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="grid grid-cols-2 border-t border-[#ffd29e]/12 bg-[#140e0b]/90 md:grid-cols-4 md:divide-x md:divide-[#ffd29e]/10"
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
                    className={`group relative flex flex-col text-left transition-colors ${
                      selected ? 'bg-[#281a14]' : 'hover:bg-[#1e1410]'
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
                            ? 'opacity-100'
                            : 'opacity-45 grayscale-[30%] group-hover:opacity-85 group-hover:grayscale-0'
                        }`}
                      />
                    </div>
                    <div className="px-3.5 py-3">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em]">
                        <span className={selected ? 'text-[#ffc45a]' : 'text-[#a38a74]'}>
                          {shot.index}
                        </span>
                        <span className="truncate pl-2 text-[#a38a74]">
                          {shot.lighting.split('/')[0].trim()}
                        </span>
                      </div>
                      <p
                        className={`mt-1 truncate font-condensed text-base font-bold uppercase tracking-[0.02em] ${
                          selected ? 'text-[#fff6ea]' : 'text-[#c9b49c] group-hover:text-[#fff6ea]'
                        }`}
                      >
                        {shot.title}
                      </p>
                    </div>
                    {selected && (
                      <span
                        aria-hidden="true"
                        className="ls-horizon-bar absolute inset-x-0 bottom-0 h-[3px]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={100} className="mt-8">
          <div className="ls-panel overflow-hidden rounded-2xl">
            <div className="grid lg:grid-cols-12">
              <div className="relative lg:col-span-8 border-b border-[#ffd29e]/12 lg:border-b-0 lg:border-r">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0e0a08]">
                  <img
                    src={vehiclePipeline}
                    alt="Split CGI breakdown of an unbadged 1990s sedan showing wireframe topology on the left and satin charcoal PBR bodywork on the right"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute left-4 top-4 rounded-lg border border-[#ffd29e]/20 bg-[#160f0c]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f0dcc2] backdrop-blur-md">
                    Vehicle Shader Breakdown // Mesh → PBR
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-4">
                <div className="divide-y divide-[#ffd29e]/10">
                  {PIPELINE_CALLOUTS.map((stage, idx) => {
                    const selected = activePipeline === idx;
                    return (
                      <button
                        key={stage.label}
                        type="button"
                        onClick={() => setActivePipeline(idx)}
                        className={`relative block w-full p-6 text-left transition-colors ${
                          selected ? 'bg-[#2a1a14]' : 'hover:bg-[#1e1410]'
                        }`}
                      >
                        {selected && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#ffc45a] via-[#ff8a2b] to-[#c95674]"
                          />
                        )}
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                            selected ? 'text-[#ffc45a]' : 'text-[#a38a74]'
                          }`}
                        >
                          {stage.index} / {stage.label}
                        </span>
                        <p className="mt-1 font-condensed text-2xl font-extrabold uppercase tracking-[0.02em] text-[#fff6ea]">
                          {stage.value}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#d9c3ac]">
                          {stage.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
                <div className="border-t border-[#ffd29e]/10 px-6 py-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#a38a74]">
                  Unbadged real-world-inspired concept asset
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#0d0806]/96 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={`Concept screenshot ${activeShot.title}`}
        >
          <div className="flex items-center justify-between border-b border-[#ffd29e]/14 px-5 py-4 sm:px-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0dcc2]">
              <span className="text-[#ffc45a]">FRAME {activeShot.index}</span> — {activeShot.title}{' '}
              <span className="hidden text-[#a38a74] sm:inline">// {activeShot.focus}</span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffd29e]/24 text-[#fff6ea] hover:border-[#ff8a2b] hover:text-[#ffc45a]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center p-4 sm:p-10 overflow-hidden">
            <button
              type="button"
              onClick={() => stepShot(-1)}
              aria-label="Previous screenshot"
              className="absolute left-3 sm:left-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#ffd29e]/25 bg-[#160f0c]/85 text-[#fff6ea] hover:border-[#ff8a2b]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={activeShot.image}
              alt={activeShot.alt}
              className="max-h-[76vh] max-w-full rounded-xl object-contain border border-[#ffd29e]/16"
            />

            <button
              type="button"
              onClick={() => stepShot(1)}
              aria-label="Next screenshot"
              className="absolute right-3 sm:right-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#ffd29e]/25 bg-[#160f0c]/85 text-[#fff6ea] hover:border-[#ff8a2b]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2 border-t border-[#ffd29e]/14 px-5 py-4 text-xs text-[#d9c3ac] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="max-w-3xl">{activeShot.caption}</p>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-[#a38a74]">
              Use ← / → keys · Esc to close
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
