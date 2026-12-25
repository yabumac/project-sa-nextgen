import { ArrowDown, ArrowUpRight } from 'lucide-react';
import heroCuldesac from '../assets/hero-culdesac.jpg';
import { DiscordIcon, GitHubIcon } from './Icons';
import { HERO_META, LINKS } from '../data/site';

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      {/* Full-bleed atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={heroCuldesac}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
        {/* Heavy lower-third and left editorial scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b0d10] via-[#0b0d10]/55 to-[#0b0d10]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0b0d10]/92 via-[#0b0d10]/50 to-transparent"
        />
      </div>
      <div aria-hidden="true" className="film-grain absolute inset-0 z-0" />

      {/* Poster-style lower-third hero composition — no pill bar, no dots */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-32 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(4.1rem,11.5vw,9.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.025em] text-[#f1f3f5]">
              PROJECT SA<span className="text-[#d97f36]">:</span>
              <span className="block">NEXTGEN</span>
            </h1>

            <p className="mt-6 max-w-2xl font-display text-2xl font-semibold uppercase leading-[1.15] tracking-[0.02em] text-[#e5e8ed] sm:text-3xl lg:text-4xl">
              Original voices. Original story. Everything else rebuilt for modern hardware.
            </p>
          </div>

          <div className="lg:col-span-4 lg:pb-1.5">
            <div className="h-[2px] w-12 bg-[#d97f36]" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-[#b4bcc8] sm:text-[15px]">
              Non-commercial, open-source total remake. 64-bit engine, PBR surfaces, real-world
              inspired vehicles, tactile physics, and spatial foley—zero copyrighted assets hosted.
            </p>

            {/* Two sharp flat rectangular CTAs */}
            <div className="mt-7 flex flex-col gap-3">
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-between bg-[#d97f36] px-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0b0d10] transition-colors hover:bg-[#e8964e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1f3f5]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <DiscordIcon className="h-4 w-4" />
                  <span>Join on Discord</span>
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#roles"
                className="group inline-flex h-12 items-center justify-between border border-white/[0.28] bg-[#0b0d10]/70 px-5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#f1f3f5] backdrop-blur-sm transition-colors hover:border-[#d97f36] hover:bg-[#14181f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d97f36]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4" />
                  <span>Explore GitHub / Open Roles</span>
                </span>
                <ArrowDown className="h-4 w-4 text-[#a4acb8] transition-colors group-hover:text-[#d97f36]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom razor-thin hairline metadata strip */}
      <div className="relative z-10 border-t border-white/[0.12] bg-[#0b0d10]/88 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.1]">
          {HERO_META.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-4 sm:px-8 lg:px-12 ${
                idx >= 2 ? 'border-t border-white/[0.08] lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'border-l border-white/[0.08] lg:border-l-0' : ''}`}
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#76808f]">
                {item.label}
              </span>
              <span className="mt-1 block font-display text-lg font-bold uppercase tracking-[0.04em] text-[#f1f3f5]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
