import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark, DiscordIcon, GitHubIcon } from './Icons';
import { LINKS } from '../data/site';

const NAV_LINKS = [
  { href: '#progress', label: 'Progress' },
  { href: '#remake', label: 'Model Rebuild' },
  { href: '#concepts', label: 'Concepts' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#race', label: 'Race' },
  { href: '#roles', label: 'Roles' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-[#ffbe4d]/30 bg-[#1a110a]/96 backdrop-blur-md shadow-[0_6px_24px_rgba(0,0,0,0.28)]'
          : 'border-b border-white/15 bg-gradient-to-b from-[#1e1007]/72 to-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#f58a1f] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[#1a110a]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffbe4d]"
        >
          <BrandMark className="h-9 w-9 shrink-0 shadow-[0_2px_12px_rgba(245,138,31,0.35)]" />
          <span className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-[#fbf3e4] leading-none">
            SA<span className="text-[#ffbe4d]">:</span>NEXTGEN
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#f5e4ca] transition-colors hover:text-[#ffbe4d] focus:outline-none focus-visible:text-[#ffbe4d]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={LINKS.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Project SA: NextGen GitHub repository"
            className="inline-flex h-9 w-9 items-center justify-center border border-[#ffd8a8]/40 bg-[#1a110a]/45 text-[#fbf3e4] transition-colors hover:border-[#ffbe4d] hover:bg-[#1a110a]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 bg-gradient-to-r from-[#e05a14] to-[#ffae38] px-4 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#1a110a] transition-all hover:brightness-110"
          >
            <DiscordIcon className="h-3.5 w-3.5" />
            <span>Discord</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden h-9 w-9 items-center justify-center border border-[#ffd8a8]/40 bg-[#1a110a]/50 text-[#fbf3e4]"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-[#ffbe4d]/25 bg-[#1a110a] px-5 py-6"
        >
          <nav className="flex flex-col divide-y divide-[#ffd8a8]/12" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f0dec1] hover:text-[#ffbe4d]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <a
              href={LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 bg-gradient-to-r from-[#e05a14] to-[#ffae38] font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#1a110a]"
            >
              <DiscordIcon className="h-4 w-4" />
              <span>Discord</span>
            </a>
            <a
              href={LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 border border-[#ffd8a8]/30 font-mono text-xs uppercase tracking-[0.1em] text-[#fbf3e4]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
