import { useMemo, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import {
  LINKS,
  ONBOARDING_STEPS,
  OPEN_ROLES,
  ROLE_CATEGORIES,
  type ContributorRole,
  type RoleCategory,
} from '../data/site';
import { DiscordIcon, GitHubIcon } from './Icons';
import { Reveal } from './Reveal';
import { RoleModal } from './RoleModal';

export function RolesSection() {
  const [activeCategory, setActiveCategory] = useState<RoleCategory>('All');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<ContributorRole | null>(null);

  const filteredRoles = useMemo(() => {
    return OPEN_ROLES.filter((role) => {
      const matchesCat = activeCategory === 'All' || role.category === activeCategory;
      const matchesSkill =
        !activeSkill || role.skills.some((s) => s.toLowerCase() === activeSkill.toLowerCase());
      return matchesCat && matchesSkill;
    });
  }, [activeCategory, activeSkill]);

  const totalOpenIssues = useMemo(
    () => filteredRoles.reduce((sum, r) => sum + r.openIssuesCount, 0),
    [filteredRoles],
  );

  const handleCategoryClick = (cat: RoleCategory) => {
    setActiveCategory(cat);
    setActiveSkill(null);
  };

  const handleSkillClick = (skill: string) => {
    setActiveSkill((prev) => (prev === skill ? null : skill));
  };

  const resetFilters = () => {
    setActiveCategory('All');
    setActiveSkill(null);
  };

  return (
    <section
      id="roles"
      className="relative border-t border-white/[0.08] bg-[#0e1116] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-white/[0.1] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#d97f36]">
                04 // Open Contributor Roles
              </p>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.015em] text-[#f1f3f5] sm:text-6xl lg:text-7xl">
                Pick a Track. Ship Code.
              </h2>
            </div>

            <div className="flex items-end gap-8 font-mono">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#76808f]">
                  Tracks
                </span>
                <span className="mt-1 block font-display text-4xl font-extrabold leading-none text-[#f1f3f5]">
                  {filteredRoles.length}
                  <span className="text-xl text-[#5b6472]">/{OPEN_ROLES.length}</span>
                </span>
              </div>
              <div className="border-l border-white/[0.12] pl-8">
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#76808f]">
                  Open Issues
                </span>
                <span className="mt-1 block font-display text-4xl font-extrabold leading-none text-[#d97f36]">
                  {totalOpenIssues}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Sharp Underline Filter Tabs — Zero Pills */}
        <Reveal delayMs={40}>
          <div className="flex flex-col gap-4 border-b border-white/[0.1] sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap gap-x-6 gap-y-0"
              role="group"
              aria-label="Filter contributor roles by discipline"
            >
              {ROLE_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                const count =
                  category === 'All'
                    ? OPEN_ROLES.length
                    : OPEN_ROLES.filter((r) => r.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleCategoryClick(category)}
                    className={`relative py-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:text-[#e8964e] ${
                      isSelected
                        ? 'text-[#f1f3f5] font-semibold'
                        : 'text-[#8d96a5] hover:text-[#f1f3f5]'
                    }`}
                  >
                    <span>
                      {category} <span className="text-[#5b6472]">[{count}]</span>
                    </span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#d97f36]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {(activeCategory !== 'All' || activeSkill) && (
              <div className="flex items-center gap-4 pb-3 sm:pb-0">
                {activeSkill && (
                  <span className="border border-[#d97f36]/60 bg-[#d97f36]/12 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#e8964e]">
                    Skill: {activeSkill}
                  </span>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#a4acb8] hover:text-[#f1f3f5]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            )}
          </div>
        </Reveal>

        {/* Swiss Hairline Grid Roster */}
        <div
          className={`mt-10 grid gap-px border border-white/[0.1] bg-white/[0.1] ${
            filteredRoles.length === 1
              ? 'md:grid-cols-2'
              : filteredRoles.length === 2
                ? 'md:grid-cols-2'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredRoles.map((role) => (
            <article
              key={role.id}
              className="group relative flex h-full flex-col bg-[#0b0d10] p-7 transition-colors hover:bg-[#12161d] sm:p-8"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#d97f36] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />

              <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#76808f]">
                  {role.index} / {role.category}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#e8964e]">
                  {role.openIssuesCount} ISSUES
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-[0.01em] text-[#f1f3f5]">
                {role.title}
              </h3>

              <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[#9ca4b1]">
                {role.shortDesc}
              </p>

              {/* Clickable Sharp Skill Tags */}
              <div className="mt-6 flex flex-wrap gap-1.5">
                {role.skills.map((skill) => {
                  const isActive = activeSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSkillClick(skill)}
                      className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors focus:outline-none focus-visible:border-[#d97f36] ${
                        isActive
                          ? 'border-[#d97f36] bg-[#d97f36] text-[#0b0d10] font-semibold'
                          : 'border-white/[0.14] text-[#cfd5de] hover:border-[#d97f36]/60 hover:text-[#f1f3f5]'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#a4acb8] underline-offset-4 hover:text-[#f1f3f5] hover:underline"
                >
                  Inspect Tasks
                </button>
                <a
                  href={role.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 border border-[#d97f36] bg-[#d97f36]/12 px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f2be8e] transition-colors hover:bg-[#d97f36] hover:text-[#0b0d10]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Claim on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}

          {/* Filler editorial CTA cell so grid rows stay balanced with zero dead void */}
          {(filteredRoles.length === 1 || (activeCategory === 'All' && !activeSkill)) && (
            <div className="flex flex-col justify-between bg-[#14181f] p-7 sm:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e8964e]">
                  06 / Open Entry
                </p>
                <h3 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.95] text-[#f1f3f5]">
                  Don&apos;t see your specialty?
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#a4acb8]">
                  Shaders, rigging tools, UI accessibility, documentation, build engineering—if it
                  improves the vertical slice, bring it to Discord.
                </p>
              </div>
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-11 items-center justify-between bg-[#d97f36] px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0b0d10] transition-colors hover:bg-[#e8964e]"
              >
                <span className="inline-flex items-center gap-2">
                  <DiscordIcon className="h-4 w-4" />
                  <span>Pitch on Discord</span>
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}

          {filteredRoles.length === 0 && (
            <div className="col-span-full bg-[#0b0d10] px-6 py-16 text-center">
              <p className="font-display text-2xl font-bold uppercase text-[#f1f3f5]">
                No roles match that filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 border border-[#d97f36] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#e8964e] hover:bg-[#d97f36] hover:text-[#0b0d10]"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Minimal 3-step onboarding strip */}
        <Reveal delayMs={60} className="mt-14">
          <div className="grid border border-white/[0.1] bg-[#0b0d10] md:grid-cols-3 md:divide-x md:divide-white/[0.08]">
            {ONBOARDING_STEPS.map((item) => (
              <div key={item.step} className="flex gap-5 p-6 sm:p-7 border-b border-white/[0.08] last:border-b-0 md:border-b-0">
                <span className="font-display text-4xl font-extrabold leading-none text-[#d97f36]">
                  {item.step}
                </span>
                <div>
                  <h4 className="font-display text-xl font-bold uppercase tracking-[0.02em] text-[#f1f3f5]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9ca4b1]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <RoleModal role={selectedRole} onClose={() => setSelectedRole(null)} />
    </section>
  );
}
