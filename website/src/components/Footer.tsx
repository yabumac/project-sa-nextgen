import { ArrowUpRight } from 'lucide-react';
import { BrandMark, DiscordIcon, GitHubIcon } from './Icons';
import { LINKS } from '../data/site';

export function Footer() {
  return (
    <footer
      id="legal"
      className="relative border-t border-white/[0.1] bg-[#080a0d] pt-16 pb-12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Sharp Legal Manifesto Band */}
        <div className="border border-white/[0.12] border-l-[3px] border-l-[#d97f36] bg-[#0d1015] p-6 sm:p-9">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#e8964e]">
                Legal Disclaimer
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#76808f]">
                Non-Commercial / Clean-Room
              </p>
            </div>
            <div className="space-y-3 lg:col-span-9">
              <p className="text-sm leading-relaxed text-[#d5dae2] sm:text-base">
                <strong className="font-semibold text-[#f1f3f5]">Project SA: NextGen</strong> is a
                non-commercial, fan-made, open-source project. It does{' '}
                <strong className="font-semibold text-[#f1f3f5]">not</strong> host, bundle, or
                distribute any copyrighted Rockstar Games or Take-Two Interactive assets, binaries,
                models, textures, audio banks, or scripts.
              </p>
              <p className="text-sm leading-relaxed text-[#8d96a5]">
                Players must supply their own legally purchased copy of{' '}
                <span className="text-[#cfd5de]">Grand Theft Auto: San Andreas</span> to load
                original voice acting, radio feel, and mission data locally at runtime. All
                trademarks belong to their respective owners; this project is not affiliated with or
                endorsed by Rockstar Games or Take-Two Interactive Software, Inc.
              </p>
            </div>
          </div>
        </div>

        {/* Directory Row */}
        <div className="mt-14 grid gap-10 border-t border-white/[0.08] pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandMark className="h-8 w-8" />
              <span className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-[#f1f3f5]">
                PROJECT SA<span className="text-[#d97f36]">:</span> NEXTGEN
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#8d96a5]">
              Original voices. Original story. Everything else rebuilt for modern hardware by an
              open-source community.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#76808f]">
                Index
              </h3>
              <ul className="mt-4 space-y-2.5 font-mono text-xs uppercase tracking-[0.1em] text-[#a4acb8]">
                <li>
                  <a href="#vision" className="hover:text-[#f1f3f5]">
                    Vision
                  </a>
                </li>
                <li>
                  <a href="#concepts" className="hover:text-[#f1f3f5]">
                    Concept Frames
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-[#f1f3f5]">
                    Roadmap
                  </a>
                </li>
                <li>
                  <a href="#roles" className="hover:text-[#f1f3f5]">
                    Open Roles
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#76808f]">
                Source
              </h3>
              <ul className="mt-4 space-y-2.5 font-mono text-xs uppercase tracking-[0.1em] text-[#a4acb8]">
                <li>
                  <a
                    href={LINKS.goodFirstIssues}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#f1f3f5]"
                  >
                    Starter Issues <ArrowUpRight className="h-3.5 w-3.5 text-[#5b6472]" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.contributing}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#f1f3f5]"
                  >
                    Contributing <ArrowUpRight className="h-3.5 w-3.5 text-[#5b6472]" />
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.architectureDocs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#f1f3f5]"
                  >
                    Docs <ArrowUpRight className="h-3.5 w-3.5 text-[#5b6472]" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#76808f]">
                Community
              </h3>
              <div className="mt-4 flex flex-col gap-3 font-mono text-xs uppercase tracking-[0.1em] text-[#a4acb8]">
                <a
                  href={LINKS.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#e8964e]"
                >
                  <DiscordIcon className="h-4 w-4" />
                  <span>Discord</span>
                </a>
                <a
                  href={LINKS.githubOrg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#f1f3f5]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/[0.06] pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6d7685] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Project SA: NextGen Contributors</p>
          <p>BYO Legal Copy // Zero Hosted Rockstar Assets</p>
        </div>
      </div>
    </footer>
  );
}
