import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark, DiscordIcon, GitHubIcon } from './Icons';
import { LINKS } from '../data/site';

const NAV_LINKS = [
  { href: '#progress', label: 'Progress' },
  { href: '#remake', label: 'Model Rebuild' },
  { href: '#concepts', label: 'Gallery' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#race', label: 'Crew Race' },
  { href: '#roles', label: 'Open Roles' },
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-[#ffd29e]/14 bg-[#140e0b]/90 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-gradient-to-b from-[#140e0b]/80 via-[#140e0b]/35 to-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#ff8a2b] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#150d09]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff8a2b] rounded-lg"
        >
          <BrandMark className="h-10 w-10 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-script text-lg tracking-[0.02em] text-[#fff6ea]">
              San Andreas
            </span>
            <span className="font-display text-sm uppercase tracking-[0.12em] text-[#ff9a33]">
              NEXTGEN
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.1em] text-[#e4d2bc] transition-colors hover:text-[#ffc45a]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <a
            href={LINKS.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Project SA: NextGen GitHub repository"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ffd29e]/22 bg-[#211612]/65 text-[#fff6ea] backdrop-blur-md transition-colors hover:border-[#ff8a2b] hover:text-[#ffc45a]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="ls-btn-primary inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-bold uppercase tracking-[0.08em]"
          >
            <DiscordIcon className="h-3.5 w-3.5" />
            <span>Join Discord</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#ffd29e]/28 bg-[#211612]/65 text-[#fff6ea] backdrop-blur-md"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-[#ffd29e]/14 bg-[#17100d]/98 backdrop-blur-xl px-5 py-6"
        >
          <nav className="flex flex-col divide-y divide-[#ffd29e]/10" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-[#f2e2ce] hover:text-[#ffc45a]"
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
              className="ls-btn-primary inline-flex h-11 items-center justify-center gap-2 rounded-lg text-xs font-bold uppercase tracking-[0.08em]"
            >
              <DiscordIcon className="h-4 w-4" />
              <span>Discord</span>
            </a>
            <a
              href={LINKS.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#ffd29e]/25 text-xs font-semibold uppercase tracking-[0.08em] text-[#fff6ea]"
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
