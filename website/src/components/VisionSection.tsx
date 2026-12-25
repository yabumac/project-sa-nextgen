import { VISION_PILLARS } from '../data/site';
import { Reveal } from './Reveal';

export function VisionSection() {
  return (
    <section id="vision" className="relative border-t border-[#ffd29e]/10 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a33]">
                03 // The Vision
              </p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-[0.9] tracking-[0.01em] text-[#fff6ea] sm:text-6xl lg:text-7xl">
                Keep the Soul.{' '}
                <span className="text-sunset-gradient">Rebuild the Machine.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#d9c3ac] sm:text-base">
              We do not re-record iconic voices or rewrite story beats. We rip out the 2004 runtime
              around them and construct a modern 64-bit engine capable of real weight, sunlit
              California materials, spatial acoustics, and deep mechanical tuning.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {VISION_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.id} delayMs={idx * 70} className="h-full">
              <article className="ls-panel group flex h-full flex-col rounded-2xl p-7 sm:p-8">
                <div className="flex items-baseline justify-between border-b border-[#ffd29e]/12 pb-5">
                  <span className="text-sunset-gradient font-display text-5xl leading-none">
                    {pillar.index}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a38a74]">
                    Pillar {pillar.index}
                  </span>
                </div>

                <h3 className="mt-6 font-condensed text-3xl font-extrabold uppercase leading-none tracking-[0.015em] text-[#fff6ea]">
                  {pillar.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#d9c3ac] sm:text-[15px]">
                  {pillar.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-[#ffd29e]/12 pt-5">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#ffd29e]/16 bg-[#160f0c]/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#f0dcc2]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
