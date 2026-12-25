import { ArrowUpRight } from 'lucide-react';
import { BrandMark, DiscordIcon, GitHubIcon } from './Icons';
import { LINKS } from '../data/site';

export function Footer() {
  return (
    <footer
      id="legal"
      className="relative border-t border-[#ffd8a8]/[0.12] bg-[#0d0906] pt-16 pb-12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="border border-[#ffd8a8]/[0.14] border-l-[3px] border-l-[#f59226] bg-[#150e09] p-6 sm:p-9">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ffbe5c]">
                Legal Disclaimer
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#94816a]">
                Non-Commercial / Clean-Room
              </p>
            </div>
            <div className="space-y-3 lg:col-span-9">
              <p className="text-sm leading-relaxed text-[#e6d6be] sm:text-base">
                <strong className="font-semibold text-[#fbf2e1]">Project SA: NextGen</strong> is a
                non-commercial, fan-made, open-source project. It does{' '}
                <strong className="font-semibold text-[#fbf2e1]">not</strong> host, bundle, or
                distribute any copyrighted Rockstar Games or Take-Two Interactive assets, binaries,
                models, textures, audio banks, or scripts.
              </p>
              <p className="text-sm leading-relaxed text-[#ab977f]">
                Players must supply their own legally purchased copy of{' '}
                <span className="text-[#e6d6be]">Grand Theft Auto: San Andreas</span> to load
                original voice acting, radio feel, and mission data locally at runtime. All
                trademarks belong to their respective owners; this project is not affiliated with or
                endorsed by Rockstar Games or Take-Two Interactive Software, Inc.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-[#ffd8a8]/[0.1] pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandMark className="h-9 w-9" />
              <span className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-[#fbf2e1]">
                PROJECT SA<span className="text-[#f59226]">:</span> NEXTGEN
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#ab977f]">
              Original voices. Original story. Everything else rebuilt for modern hardware by an
              open-source community.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94816a]">
                Index
              </h3>
              <ul className="mt-4 space-y-2.5 font-mono text-xs uppercase tracking-[0.1em] text-[#c9b89f]">
                <li>
                  <a href="#vision" className="hover:text-[#ffbe5c]">
                    Vision
                  </a>
                </li>
                <li>
                  <a href="#concepts" className="hover:text-[#ffbe5c]">
                    Concept Frames
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-[#ffbe5c]">
                    Roadmap
                  </a>
                </li>
                <li>
                  <a href="#roles" className="hover:text-[#ffbe5c]">
                    Open Roles
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94816a]">
                Source
              </h3>
              <ul className="mt-4 space-y-2.5 font-mono text-xs uppercase tracking-[0.1em] text-[#c9b89f]">
                <li>
                  <a
                    href={LINKS.goodFirstIssues}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ffbe5c]"
                  >
                    Starter Issues <ArrowUpRight className="h-3.5 w-3.5 text-[#7c6954]" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.contributing}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ffbe5c]"
                  >
                    Contributing <ArrowUpRight className="h-3.5 w-3.5 text-[#7c6954]" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.architectureDocs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ffbe5c]"
                  >
                    Docs <ArrowUpRight className="h-3.5 w-3.5 text-[#7c6954]" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94816a]">
                Community
              </h3>
              <div className="mt-4 flex flex-col gap-3 font-mono text-xs uppercase tracking-[0.1em] text-[#c9b89f]">
                <a
                  href={LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#ffbe5c]"
                >
                  <DiscordIcon className="h-4 w-4" />
                  <span>Discord</span>
                </a>
                <a
                  href={LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#ffbe5c]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Repo</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#ffd8a8]/[0.08] pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8a7660] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Project SA: NextGen Contributors</p>
          <p>BYO Legal Copy // Zero Hosted Rockstar Assets</p>
        </div>
      </div>
    </footer>
  );
}
