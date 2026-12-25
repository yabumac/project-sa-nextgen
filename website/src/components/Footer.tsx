import { ArrowUpRight } from 'lucide-react';
import { BrandMark, DiscordIcon, GitHubIcon } from './Icons';
import { LINKS } from '../data/site';

export function Footer() {
  return (
    <footer
      id="legal"
      className="relative border-t border-[#ffd29e]/12 bg-[#0f0a08]/95 pt-16 pb-12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="ls-panel overflow-hidden rounded-2xl">
          <div className="ls-horizon-bar h-[2.5px] w-full" aria-hidden="true" />
          <div className="grid gap-6 p-6 sm:p-9 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#ffc45a]">
                Legal Disclaimer
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#a38a74]">
                Non-Commercial / Clean-Room
              </p>
            </div>
            <div className="space-y-3 lg:col-span-9">
              <p className="text-sm leading-relaxed text-[#f0dcc2] sm:text-base">
                <strong className="font-semibold text-[#fff6ea]">Project SA: NextGen</strong> is a
                non-commercial, fan-made, open-source project. It does{' '}
                <strong className="font-semibold text-[#fff6ea]">not</strong> host, bundle, or
                distribute any copyrighted Rockstar Games or Take-Two Interactive assets, binaries,
                models, textures, audio banks, or scripts.
              </p>
              <p className="text-sm leading-relaxed text-[#b3987d]">
                Players must supply their own legally purchased copy of{' '}
                <span className="text-[#f0dcc2]">Grand Theft Auto: San Andreas</span> to load
                original voice acting, radio feel, and mission data locally at runtime. All
                trademarks belong to their respective owners; this project is not affiliated with or
                endorsed by Rockstar Games or Take-Two Interactive Software, Inc.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 border-t border-[#ffd29e]/10 pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3.5">
              <BrandMark className="h-12 w-12" />
              <div className="flex flex-col leading-none">
                <span className="font-script text-xl text-[#fff6ea]">San Andreas</span>
                <span className="font-display text-lg uppercase tracking-[0.12em] text-[#ff9a33]">
                  NEXTGEN
                </span>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b3987d]">
              Original voices. Original story. Everything else rebuilt for modern hardware by an
              open-source community.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a38a74]">
                Index
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[#d9c3ac]">
                <li>
                  <a href="#progress" className="hover:text-[#ffc45a]">
                    Progress &amp; Map
                  </a>
                </li>
                <li>
                  <a href="#remake" className="hover:text-[#ffc45a]">
                    Model Rebuild
                  </a>
                </li>
                <li>
                  <a href="#concepts" className="hover:text-[#ffc45a]">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-[#ffc45a]">
                    Roadmap
                  </a>
                </li>
                <li>
                  <a href="#race" className="hover:text-[#ffc45a]">
                    Crew Race
                  </a>
                </li>
                <li>
                  <a href="#roles" className="hover:text-[#ffc45a]">
                    Open Roles
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a38a74]">
                Source
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[#d9c3ac]">
                <li>
                  <a
                    href={LINKS.goodFirstIssues}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ffc45a]"
                  >
                    Starter Issues <ArrowUpRight className="h-3.5 w-3.5 text-[#8a725e]" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.contributing}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ffc45a]"
                  >
                    Contributing <ArrowUpRight className="h-3.5 w-3.5 text-[#8a725e]" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.architectureDocs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ffc45a]"
                  >
                    Docs <ArrowUpRight className="h-3.5 w-3.5 text-[#8a725e]" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a38a74]">
                Community
              </h3>
              <div className="mt-4 flex flex-col gap-3 text-xs font-medium uppercase tracking-[0.08em] text-[#d9c3ac]">
                <a
                  href={LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#ffc45a]"
                >
                  <DiscordIcon className="h-4 w-4" />
                  <span>Discord</span>
                </a>
                <a
                  href={LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#ffc45a]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub Repo</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#ffd29e]/10 pt-6 font-mono text-[10px] uppercase tracking-[0.12em] text-[#947d67] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Project SA: NextGen Contributors</p>
          <p>BYO Legal Copy // Zero Hosted Rockstar Assets</p>
        </div>
      </div>
    </footer>
  );
}
