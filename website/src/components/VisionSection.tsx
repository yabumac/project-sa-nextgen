import { VISION_PILLARS } from '../data/site';
import { Reveal } from './Reveal';

export function VisionSection() {
  return (
    <section
      id="vision"
      className="relative border-t border-[#ffd8a8]/[0.12] bg-[#120d09] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-6 border-b border-[#ffd8a8]/[0.12] pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f59226]">
                01 // The Vision
              </p>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.015em] text-[#fbf2e1] sm:text-6xl lg:text-7xl">
                Keep the soul. Rebuild the machine.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-[#c9b89f] sm:text-base">
              We do not re-record iconic voices or rewrite story beats. We rip out the 2004 runtime
              around them and construct a modern 64-bit engine capable of real weight, warm
              California light, spatial acoustics, and deep mechanical tuning.
            </p>
          </div>
        </Reveal>

        <div className="grid divide-y divide-[#ffd8a8]/[0.12] md:grid-cols-3 md:divide-x md:divide-y-0">
          {VISION_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.id} delayMs={idx * 70} className="h-full">
              <article className="group relative flex h-full flex-col py-10 md:px-8 md:first:pl-0 md:last:pr-0">
                <div className="flex items-baseline justify-between border-b border-[#ffd8a8]/[0.1] pb-5 transition-colors group-hover:border-[#f59226]/70">
                  <span className="font-display text-6xl font-extrabold leading-none text-[#ffbe5c]/[0.2] transition-colors group-hover:text-[#f59226]">
                    {pillar.index}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94816a]">
                    PILLAR {pillar.index}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-3xl font-bold uppercase leading-[1.0] tracking-[0.01em] text-[#fbf2e1] sm:text-4xl">
                  {pillar.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#c9b89f] sm:text-[15px]">
                  {pillar.description}
                </p>

                <p className="mt-8 flex min-h-[3.25rem] items-start border-t border-[#ffd8a8]/[0.1] pt-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.09em] text-[#f0dec1]">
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
