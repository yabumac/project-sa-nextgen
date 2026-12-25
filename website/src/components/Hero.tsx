import { ArrowDown, ArrowUpRight } from 'lucide-react';
import heroSunset from '../assets/hero-sunset.jpg';
import { DiscordIcon, GitHubIcon } from './Icons';
import { HERO_META, LINKS } from '../data/site';

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#140d08]"
    >
      {/* Full-bleed blazing golden-hour Los Santos backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={heroSunset}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="h-full w-full object-cover object-center scale-[1.01] saturate-[1.08] contrast-[1.03]"
        />
        {/* Warm espresso-amber editorial scrims keeping sunlight vibrant on top-right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#110c08] via-[#1a1009]/48 to-[#241309]/22"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#110c08]/92 via-[#191009]/45 to-transparent"
        />
        {/* Rich golden-hour atmospheric glaze */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_72%_28%,rgba(245,146,38,0.22),transparent_68%)] mix-blend-screen"
        />
      </div>
      <div aria-hidden="true" className="film-grain absolute inset-0 z-0" />

      {/* Poster-style lower-third hero composition — zero pill bars, zero dots */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-32 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(4.2rem,11.8vw,9.8rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.025em] drop-shadow-[0_10px_30px_rgba(10,6,3,0.72)]">
              <span className="text-[#fbf2e1]">PROJECT SA</span>
              <span className="text-[#f59226]">:</span>
              <span className="block text-sunset-gradient">NEXTGEN</span>
            </h1>

            <p className="mt-6 max-w-2xl font-display text-2xl font-semibold uppercase leading-[1.14] tracking-[0.02em] text-[#f5e7cf] drop-shadow-[0_4px_16px_rgba(10,6,3,0.7)] sm:text-3xl lg:text-4xl">
              Original voices. Original story. Everything else rebuilt for modern hardware.
            </p>
          </div>

          <div className="lg:col-span-4 lg:pb-1.5">
            <div className="sunset-rule h-[3px] w-16" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-[#e0cfb7] drop-shadow-[0_2px_10px_rgba(10,6,3,0.65)] sm:text-[15px]">
              Non-commercial, open-source total remake. 64-bit engine, PBR surfaces, real-world
              inspired vehicles, tactile physics, and spatial foley—zero copyrighted assets hosted.
            </p>

            {/* Two sharp flat rectangular CTAs */}
            <div className="mt-7 flex flex-col gap-3">
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-between bg-gradient-to-r from-[#e0611b] via-[#f59226] to-[#ffbe5c] px-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#110c08] shadow-[0_10px_30px_-10px_rgba(245,146,38,0.45)] transition-all hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fbf2e1]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <DiscordIcon className="h-4 w-4" />
                  <span>Join on Discord</span>
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#roles"
                className="group inline-flex h-12 items-center justify-between border border-[#ffd8a8]/[0.35] bg-[#140d08]/72 px-5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#fbf2e1] backdrop-blur-sm transition-colors hover:border-[#f59226] hover:bg-[#1e140c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f59226]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-[#ffbe5c]" />
                  <span>Explore GitHub / Open Roles</span>
                </span>
                <ArrowDown className="h-4 w-4 text-[#c9b89f] transition-colors group-hover:text-[#ffbe5c]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom warm hairline metadata strip */}
      <div className="relative z-10 border-t border-[#ffd8a8]/[0.16] bg-[#110c08]/90 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#ffd8a8]/[0.12]">
          {HERO_META.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-4 sm:px-8 lg:px-12 ${
                idx >= 2 ? 'border-t border-[#ffd8a8]/[0.1] lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'border-l border-[#ffd8a8]/[0.1] lg:border-l-0' : ''}`}
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#94816a]">
                {item.label}
              </span>
              <span className="mt-1 block font-display text-lg font-bold uppercase tracking-[0.04em] text-[#fbf2e1]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
