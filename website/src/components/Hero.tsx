import { ArrowDown, ArrowUpRight } from 'lucide-react';
import heroSunset from '../assets/hero-sunset.jpg';
import logoNextgen from '../assets/logo-nextgen.jpg';
import { DiscordIcon, GitHubIcon } from './Icons';
import { HERO_META, LINKS } from '../data/site';

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      {/* Full-bleed vibrant California sunset backdrop + logo-matched rose/amber bounce */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src={heroSunset}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="h-full w-full object-cover object-center saturate-[1.15] brightness-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#140e0b] via-[#1c120e]/50 to-[#1c1110]/24"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#160f0c]/88 via-[#1a110e]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_58%_50%_at_18%_62%,rgba(201,86,116,0.2),transparent_68%)]"
        />
      </div>
      <div aria-hidden="true" className="film-grain absolute inset-0 z-0" />

      {/* Main Key-Art Lockup */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-28 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left: Authentic GTA-inspired dual-font typographic title */}
          <div className="lg:col-span-8">
            <p className="font-script text-3xl tracking-[0.02em] text-[#ffe1a6] drop-shadow-[0_4px_18px_rgba(12,6,2,0.85)] sm:text-4xl lg:text-5xl">
              San Andreas
            </p>

            <h1 className="mt-1 font-display uppercase leading-[0.88] tracking-[0.015em]">
              <span className="gta-stroke-word block text-[clamp(2.4rem,5.4vw,4.5rem)] text-[#fff6ea]">
                PROJECT SA
              </span>
              <span className="relative mt-0.5 inline-block text-[clamp(4.4rem,12.2vw,10.2rem)] leading-[0.84]">
                {/* Underlay black GTA ink outline & drop shadow */}
                <span
                  aria-hidden="true"
                  className="gta-stroke-word pointer-events-none select-none block text-[#120b07]"
                >
                  NEXTGEN
                </span>
                {/* Clean clipped sunset-gold gradient fill directly on top */}
                <span className="text-sunset-gradient absolute inset-0 block">
                  NEXTGEN
                </span>
              </span>
            </h1>

            <p className="mt-6 max-w-2xl font-condensed text-xl font-bold uppercase tracking-[0.03em] text-[#fff1dc] drop-shadow-[0_4px_16px_rgba(12,6,2,0.85)] sm:text-2xl lg:text-3xl">
              Original voices. Original story. Everything else rebuilt for modern hardware.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="ls-btn-primary group inline-flex h-12 items-center justify-center gap-2.5 rounded-xl px-7 text-xs font-bold uppercase tracking-[0.1em]"
              >
                <DiscordIcon className="h-4 w-4" />
                <span>Join on Discord</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#roles"
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-[#ffd8a8]/38 bg-[#211612]/72 px-7 text-xs font-semibold uppercase tracking-[0.1em] text-[#fff6ea] backdrop-blur-md transition-colors hover:border-[#ff9a33] hover:bg-[#2c1c16]"
              >
                <GitHubIcon className="h-4 w-4 text-[#ffc45a]" />
                <span>Explore GitHub / Open Roles</span>
                <ArrowDown className="h-4 w-4 text-[#d9c3ac] transition-colors group-hover:text-[#ffc45a]" />
              </a>
            </div>
          </div>

          {/* Right: Illustrated NextGen Character Portrait Logo Showcase */}
          <div className="hidden lg:flex lg:col-span-4 lg:justify-end">
            <div className="group relative w-[290px] overflow-hidden rounded-2xl border border-[#ffbe5c]/45 bg-[#1b120e] shadow-[0_28px_70px_-16px_rgba(0,0,0,0.8),0_0_42px_-18px_rgba(255,138,43,0.45)]">
              <img
                src={logoNextgen}
                alt="Project SA: NextGen official community emblem"
                className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="ls-horizon-bar h-[3px] w-full" aria-hidden="true" />
              <div className="flex items-center justify-between px-4 py-3 text-[11px] font-mono uppercase tracking-[0.1em]">
                <span className="text-[#ffc45a] font-semibold">Los Santos // 1992</span>
                <span className="text-[#d9c3ac]">Open Remake</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Floating-Glass Status Dock */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-8 sm:px-8 lg:px-12">
        <div className="ls-panel grid grid-cols-2 overflow-hidden rounded-2xl lg:grid-cols-4 lg:divide-x lg:divide-[#ffd29e]/12">
          {HERO_META.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-4 sm:px-6 ${
                idx >= 2 ? 'border-t border-[#ffd29e]/10 lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'border-l border-[#ffd29e]/10 lg:border-l-0' : ''}`}
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#a38a74]">
                {item.label}
              </span>
              <span className="mt-1 block font-condensed text-xl font-extrabold uppercase tracking-[0.04em] text-[#ffc45a]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
