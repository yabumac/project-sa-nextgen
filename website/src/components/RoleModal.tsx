import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { LINKS, type ContributorRole } from '../data/site';
import { DiscordIcon, GitHubIcon } from './Icons';

interface RoleModalProps {
  role: ContributorRole | null;
  onClose: () => void;
}

function difficultyStyle(difficulty: 'Good First Issue' | 'Intermediate' | 'Core System') {
  switch (difficulty) {
    case 'Good First Issue':
      return 'bg-[#ff8a2b]/18 text-[#ffc45a] ring-1 ring-[#ff8a2b]/50';
    case 'Intermediate':
      return 'bg-[#ffd29e]/10 text-[#f0dcc2] ring-1 ring-[#ffd29e]/25';
    case 'Core System':
      return 'bg-transparent text-[#b3987d] ring-1 ring-[#ffd29e]/16';
  }
}

export function RoleModal({ role, onClose }: RoleModalProps) {
  useEffect(() => {
    if (!role) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [role, onClose]);

  if (!role) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-modal-title"
    >
      <button
        type="button"
        aria-label="Close role details"
        onClick={onClose}
        className="absolute inset-0 bg-[#0b0705]/86 backdrop-blur-md"
      />

      <div className="ls-panel relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl">
        <div className="ls-horizon-bar h-[3px] w-full" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4 border-b border-[#ffd29e]/12 px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ffc45a]">
              {role.category} // {role.openIssuesCount} Open Issues
            </p>
            <h3
              id="role-modal-title"
              className="mt-1 font-condensed text-3xl font-extrabold uppercase leading-none text-[#fff6ea]"
            >
              {role.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#ffd29e]/22 text-[#d9c3ac] hover:border-[#ff8a2b] hover:text-[#fff6ea]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[68vh] overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
          <p className="text-sm leading-relaxed text-[#ecdcc6] sm:text-base">{role.fullDesc}</p>

          <div className="grid gap-6 border-t border-[#ffd29e]/12 pt-5 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a38a74]">
                Focus Tags
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-[#ff8a2b]/16 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#ffc45a] ring-1 ring-[#ff8a2b]/40"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a38a74]">
                Toolchain
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {role.stack.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-[#ffd29e]/18 px-2.5 py-1 font-mono text-[11px] text-[#f0dcc2]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#ffd29e]/12 pt-5">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a38a74]">
              Sample Starter Tasks
            </h4>
            <ul className="mt-3 space-y-2.5">
              {role.starterIssues.map((issue) => (
                <li key={issue.id}>
                  <a
                    href={issue.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2 rounded-xl border border-[#ffd29e]/12 bg-[#140e0b]/85 p-4 transition-colors hover:border-[#ff8a2b]/45 hover:bg-[#231712] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#a38a74]">{issue.id}</span>
                      <span className="text-sm text-[#f4e5d1] group-hover:text-[#fff6ea]">
                        {issue.title}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 self-start rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] sm:self-center ${difficultyStyle(issue.difficulty)}`}
                    >
                      {issue.difficulty}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#ffd29e]/12 bg-[#140e0b]/90 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <a
            href={LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#ffd29e]/22 px-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#f0dcc2] hover:border-[#ff8a2b] hover:text-[#fff6ea]"
          >
            <DiscordIcon className="h-3.5 w-3.5" />
            <span>Ask on Discord</span>
          </a>
          <a
            href={role.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ls-btn-primary inline-flex h-10 items-center justify-center gap-2 rounded-lg px-5 text-xs font-bold uppercase tracking-[0.08em]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>Claim on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
