import { ArrowDown, ArrowUpRight } from 'lucide-react';
import heroSunset from '../assets/hero-sunset.jpg';
import { DiscordIcon, GitHubIcon } from './Icons';
import { HERO_META, LINKS } from '../data/site';

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#2b170b]"
    >
      {/* Full-bleed vibrant California golden-hour backdrop — minimal dimming */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={heroSunset}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="h-full w-full object-cover object-center scale-[1.01] saturate-[1.18] contrast-[1.04] brightness-[1.06]"
        />
        {/* Crisp lower-third gradient ONLY so sky & palms stay bright and alive */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[#1a0f08]/92 via-[#241309]/48 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[55%] bg-gradient-to-r from-[#1a0f08]/58 via-[#1a0f08]/20 to-transparent"
        />
      </div>
      <div aria-hidden="true" className="film-grain absolute inset-0 z-0" />

      {/* Poster-style lower-third hero */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-32 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-[clamp(4.2rem,12vw,10rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.025em] drop-shadow-[0_10px_28px_rgba(12,6,2,0.72)]">
              <span className="text-[#fff8ec]">PROJECT SA</span>
              <span className="text-[#ffbe4d]">:</span>
              <span className="block text-sunset-gradient">NEXTGEN</span>
            </h1>

            <p className="mt-5 max-w-2xl font-display text-2xl font-bold uppercase leading-[1.12] tracking-[0.02em] text-[#fff3df] drop-shadow-[0_4px_16px_rgba(12,6,2,0.82)] sm:text-3xl lg:text-4xl">
              Original voices. Original story. Everything else rebuilt for modern hardware.
            </p>
          </div>

          <div className="lg:col-span-4 lg:pb-1">
            <div className="sunset-rule h-[3px] w-16" aria-hidden="true" />
            <p className="mt-3.5 text-sm font-medium leading-relaxed text-[#f5e5cc] drop-shadow-[0_2px_10px_rgba(12,6,2,0.85)] sm:text-[15px]">
              Non-commercial, open-source total remake. 64-bit engine, rebuilt 3D models, PBR
              worlds, modern physics, and spatial foley—zero copyrighted assets hosted.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-between bg-gradient-to-r from-[#e05a14] via-[#f58a1f] to-[#ffbe4d] px-5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1a110a] shadow-[0_10px_28px_-8px_rgba(245,138,31,0.55)] transition-all hover:brightness-110"
              >
                <span className="inline-flex items-center gap-2.5">
                  <DiscordIcon className="h-4 w-4" />
                  <span>Join on Discord</span>
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#roles"
                className="group inline-flex h-12 items-center justify-between border-2 border-[#fff0d6]/70 bg-[#1b1109]/68 px-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#fff8ec] backdrop-blur-sm transition-colors hover:border-[#ffbe4d] hover:bg-[#1b1109]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <GitHubIcon className="h-4 w-4 text-[#ffbe4d]" />
                  <span>Explore GitHub / Open Roles</span>
                </span>
                <ArrowDown className="h-4 w-4 text-[#f0dec1] transition-colors group-hover:text-[#ffbe4d]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp bright cream transition metadata strip */}
      <div className="relative z-10 border-t-2 border-[#1b1109] bg-[#1a110a]/92 backdrop-blur-sm">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#ffd8a8]/15">
          {HERO_META.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-4 sm:px-8 lg:px-12 ${
                idx >= 2 ? 'border-t border-[#ffd8a8]/12 lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'border-l border-[#ffd8a8]/12 lg:border-l-0' : ''}`}
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#c9b89f]">
                {item.label}
              </span>
              <span className="mt-1 block font-display text-lg font-extrabold uppercase tracking-[0.04em] text-[#ffbe4d]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
