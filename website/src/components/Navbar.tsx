import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark, DiscordIcon, GitHubIcon } from './Icons';
import { LINKS } from '../data/site';

const NAV_LINKS = [
  { href: '#vision', label: 'Vision' },
  { href: '#concepts', label: 'Concepts' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#roles', label: 'Open Roles' },
  { href: '#legal', label: 'Legal' },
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
          ? 'border-b border-white/[0.12] bg-[#0b0d10]/95 backdrop-blur-md'
          : 'border-b border-white/[0.06] bg-gradient-to-b from-[#0b0d10]/90 to-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#d97f36] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-[#0b0d10]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d97f36]"
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-[#f1f3f5] leading-none">
            SA<span className="text-[#d97f36]">:</span>NEXTGEN
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#a4acb8] transition-colors hover:text-[#f1f3f5] focus:outline-none focus-visible:text-[#e8964e]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a
            href={LINKS.githubOrg}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub organization"
            className="inline-flex h-9 w-9 items-center justify-center border border-white/[0.14] text-[#a4acb8] transition-colors hover:border-white/40 hover:text-[#f1f3f5]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-2 bg-[#d97f36] px-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0b0d10] transition-colors hover:bg-[#e8964e]"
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
          className="inline-flex md:hidden h-9 w-9 items-center justify-center border border-white/[0.18] text-[#f1f3f5]"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden border-t border-white/[0.1] bg-[#0b0d10] px-5 py-6"
        >
          <nav className="flex flex-col divide-y divide-white/[0.08]" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#d5dae2] hover:text-[#e8964e]"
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
              className="inline-flex h-11 items-center justify-center gap-2 bg-[#d97f36] font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#0b0d10]"
            >
              <DiscordIcon className="h-4 w-4" />
              <span>Discord</span>
            </a>
            <a
              href={LINKS.githubOrg}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 items-center justify-center gap-2 border border-white/[0.2] font-mono text-xs uppercase tracking-[0.1em] text-[#f1f3f5]"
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
