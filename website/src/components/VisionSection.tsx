import { VISION_PILLARS } from '../data/site';
import { Reveal } from './Reveal';

export function VisionSection() {
  return (
    <section
      id="vision"
      className="relative border-t-2 border-[#1b1109] bg-[#ecdec2] py-20 text-[#1b1109] sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-6 border-b-2 border-[#1b1109]/15 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#c94a14]">
                03 // The Vision
              </p>
              <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[#1b1109] sm:text-6xl lg:text-7xl">
                Keep the soul. Rebuild the machine.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#4f3b2b] sm:text-base">
              We do not re-record iconic voices or rewrite story beats. We rip out the 2004 runtime
              around them and construct a modern 64-bit engine capable of real weight, sunlit
              California materials, spatial acoustics, and deep mechanical tuning.
            </p>
          </div>
        </Reveal>

        <div className="grid divide-y divide-[#1b1109]/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {VISION_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.id}
              delayMs={idx * 70}
              className="h-full md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <article className="group relative flex h-full flex-col py-10">
                <div className="flex items-baseline justify-between border-b-2 border-[#1b1109]/15 pb-5 transition-colors group-hover:border-[#d94e14]">
                  <span className="font-display text-6xl font-extrabold leading-none text-[#1b1109]/20 transition-colors group-hover:text-[#d94e14]">
                    {pillar.index}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b5340]">
                    PILLAR {pillar.index}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-3xl font-extrabold uppercase leading-[1.0] tracking-[0.01em] text-[#1b1109] sm:text-4xl">
                  {pillar.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#4f3b2b] sm:text-[15px]">
                  {pillar.description}
                </p>

                <p className="mt-8 flex min-h-[3.25rem] items-start border-t border-[#1b1109]/20 pt-4 font-mono text-[11px] font-semibold uppercase leading-relaxed tracking-[0.08em] text-[#2a1d13]">
                  {pillar.tags.join('  /  ')}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
