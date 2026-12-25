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
      return 'border-[#d97f36] bg-[#d97f36]/12 text-[#e8964e]';
    case 'Intermediate':
      return 'border-white/[0.2] bg-white/[0.04] text-[#d5dae2]';
    case 'Core System':
      return 'border-white/[0.1] bg-transparent text-[#8d96a5]';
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
        className="absolute inset-0 bg-[#050608]/85 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-2xl border border-white/[0.18] bg-[#0e1116] shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
        <div className="h-[3px] w-full bg-[#d97f36]" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4 border-b border-white/[0.1] px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#e8964e]">
              {role.category} // {role.openIssuesCount} Open Issues
            </p>
            <h3
              id="role-modal-title"
              className="mt-1.5 font-display text-3xl font-extrabold uppercase leading-none tracking-[0.01em] text-[#f1f3f5]"
            >
              {role.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-white/[0.18] text-[#a4acb8] hover:border-[#d97f36] hover:text-[#f1f3f5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[68vh] overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
          <p className="text-sm leading-relaxed text-[#cfd5de] sm:text-base">{role.fullDesc}</p>

          <div className="grid gap-6 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#76808f]">
                Focus Tags
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-[#d97f36]/45 bg-[#d97f36]/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#f2be8e]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#76808f]">
                Toolchain
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {role.stack.map((tool) => (
                  <span
                    key={tool}
                    className="border border-white/[0.12] px-2.5 py-1 font-mono text-[11px] text-[#cfd5de]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-5">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#76808f]">
              Sample Starter Tasks
            </h4>
            <ul className="mt-3 divide-y divide-white/[0.08] border border-white/[0.1]">
              {role.starterIssues.map((issue) => (
                <li key={issue.id}>
                  <a
                    href={issue.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2 bg-[#0b0d10] p-4 transition-colors hover:bg-[#14181f] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#76808f]">{issue.id}</span>
                      <span className="text-sm text-[#e5e8ed] group-hover:text-white">
                        {issue.title}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 self-start border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] sm:self-center ${difficultyStyle(issue.difficulty)}`}
                    >
                      {issue.difficulty}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/[0.1] bg-[#0b0d10] px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <a
            href={LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 border border-white/[0.18] px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#d5dae2] hover:border-white/40 hover:text-[#f1f3f5]"
          >
            <DiscordIcon className="h-3.5 w-3.5" />
            <span>Ask on Discord</span>
          </a>
          <a
            href={role.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 bg-[#d97f36] px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0b0d10] hover:bg-[#e8964e]"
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
