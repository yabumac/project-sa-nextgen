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
      return 'border-[#f59226] bg-[#f59226]/14 text-[#ffbe5c]';
    case 'Intermediate':
      return 'border-[#ffd8a8]/[0.24] bg-[#ffd8a8]/[0.05] text-[#f0dec1]';
    case 'Core System':
      return 'border-[#ffd8a8]/[0.14] bg-transparent text-[#b5a188]';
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
        className="absolute inset-0 bg-[#0a0604]/86 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-2xl border border-[#ffd8a8]/[0.2] bg-[#160f0a] shadow-[0_32px_90px_rgba(0,0,0,0.9)]">
        <div className="sunset-rule h-[3px] w-full" aria-hidden="true" />

        <div className="flex items-start justify-between gap-4 border-b border-[#ffd8a8]/[0.12] px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#ffbe5c]">
              {role.category} // {role.openIssuesCount} Open Issues
            </p>
            <h3
              id="role-modal-title"
              className="mt-1.5 font-display text-3xl font-extrabold uppercase leading-none tracking-[0.01em] text-[#fbf2e1]"
            >
              {role.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#ffd8a8]/[0.22] text-[#c9b89f] hover:border-[#f59226] hover:text-[#fbf2e1]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[68vh] overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
          <p className="text-sm leading-relaxed text-[#e6d6be] sm:text-base">{role.fullDesc}</p>

          <div className="grid gap-6 border-t border-[#ffd8a8]/[0.1] pt-5 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94816a]">
                Focus Tags
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-[#f59226]/55 bg-[#f59226]/12 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#ffbe5c]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94816a]">
                Toolchain
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {role.stack.map((tool) => (
                  <span
                    key={tool}
                    className="border border-[#ffd8a8]/[0.16] px-2.5 py-1 font-mono text-[11px] text-[#e6d6be]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#ffd8a8]/[0.1] pt-5">
            <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#94816a]">
              Sample Starter Tasks
            </h4>
            <ul className="mt-3 divide-y divide-[#ffd8a8]/[0.1] border border-[#ffd8a8]/[0.12]">
              {role.starterIssues.map((issue) => (
                <li key={issue.id}>
                  <a
                    href={issue.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2 bg-[#110c08] p-4 transition-colors hover:bg-[#1e140c] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#94816a]">{issue.id}</span>
                      <span className="text-sm text-[#f0dec1] group-hover:text-[#fbf2e1]">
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

        <div className="flex flex-col gap-3 border-t border-[#ffd8a8]/[0.12] bg-[#110c08] px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <a
            href={LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 border border-[#ffd8a8]/[0.22] px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#e6d6be] hover:border-[#f59226] hover:text-[#fbf2e1]"
          >
            <DiscordIcon className="h-3.5 w-3.5" />
            <span>Ask on Discord</span>
          </a>
          <a
            href={role.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 bg-gradient-to-r from-[#e0611b] to-[#f59226] px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#110c08] hover:from-[#f59226] hover:to-[#ffbe5c]"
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
