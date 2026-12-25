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
      className="relative border-t border-[#ffd8a8]/[0.12] bg-[#18100a] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-[#ffd8a8]/[0.12] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f59226]">
                04 // Open Contributor Roles
              </p>
              <h2 className="mt-3 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-[-0.015em] text-[#fbf2e1] sm:text-6xl lg:text-7xl">
                Pick a Track. Ship Code.
              </h2>
            </div>

            <div className="flex items-end gap-8 font-mono">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#94816a]">
                  Tracks
                </span>
                <span className="mt-1 block font-display text-4xl font-extrabold leading-none text-[#fbf2e1]">
                  {filteredRoles.length}
                  <span className="text-xl text-[#7c6954]">/{OPEN_ROLES.length}</span>
                </span>
              </div>
              <div className="border-l border-[#ffd8a8]/[0.14] pl-8">
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#94816a]">
                  Open Issues
                </span>
                <span className="mt-1 block font-display text-4xl font-extrabold leading-none text-[#f59226]">
                  {totalOpenIssues}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={40}>
          <div className="flex flex-col gap-4 border-b border-[#ffd8a8]/[0.12] sm:flex-row sm:items-center sm:justify-between">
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
                    className={`relative py-4 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus:outline-none focus-visible:text-[#ffbe5c] ${
                      isSelected
                        ? 'text-[#fbf2e1] font-semibold'
                        : 'text-[#b5a188] hover:text-[#fbf2e1]'
                    }`}
                  >
                    <span>
                      {category} <span className="text-[#7c6954]">[{count}]</span>
                    </span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="sunset-rule absolute inset-x-0 bottom-[-1px] h-[2px]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {(activeCategory !== 'All' || activeSkill) && (
              <div className="flex items-center gap-4 pb-3 sm:pb-0">
                {activeSkill && (
                  <span className="border border-[#f59226]/65 bg-[#f59226]/14 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#ffbe5c]">
                    Skill: {activeSkill}
                  </span>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#c9b89f] hover:text-[#fbf2e1]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            )}
          </div>
        </Reveal>

        <div
          className={`mt-10 grid gap-px border border-[#ffd8a8]/[0.14] bg-[#ffd8a8]/[0.12] ${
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
              className="group relative flex h-full flex-col bg-[#120d09] p-7 transition-colors hover:bg-[#1e140c] sm:p-8"
            >
              <span
                aria-hidden="true"
                className="sunset-rule pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />

              <div className="flex items-baseline justify-between border-b border-[#ffd8a8]/[0.1] pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94816a]">
                  {role.index} / {role.category}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#ffbe5c]">
                  {role.openIssuesCount} ISSUES
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-extrabold uppercase leading-[0.98] tracking-[0.01em] text-[#fbf2e1]">
                {role.title}
              </h3>

              <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[#c9b89f]">
                {role.shortDesc}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {role.skills.map((skill) => {
                  const isActive = activeSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => handleSkillClick(skill)}
                      className={`border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors focus:outline-none focus-visible:border-[#f59226] ${
                        isActive
                          ? 'border-[#f59226] bg-[#f59226] text-[#110c08] font-semibold'
                          : 'border-[#ffd8a8]/[0.18] text-[#e6d6be] hover:border-[#f59226] hover:text-[#fbf2e1]'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#ffd8a8]/[0.1] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c9b89f] underline-offset-4 hover:text-[#ffbe5c] hover:underline"
                >
                  Inspect Tasks
                </button>
                <a
                  href={role.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 border border-[#f59226] bg-[#f59226]/14 px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#ffbe5c] transition-colors hover:bg-[#f59226] hover:text-[#110c08]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Claim on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}

          {(filteredRoles.length === 1 || (activeCategory === 'All' && !activeSkill)) && (
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#28180c] via-[#1c120a] to-[#120d09] p-7 sm:p-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ffbe5c]">
                  06 / Open Entry
                </p>
                <h3 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.95] text-[#fbf2e1]">
                  Don&apos;t see your specialty?
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#d9c7ad]">
                  Shaders, rigging tools, UI accessibility, documentation, build engineering—if it
                  improves the vertical slice, bring it to Discord.
                </p>
              </div>
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-11 items-center justify-between bg-gradient-to-r from-[#e0611b] to-[#f59226] px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#110c08] transition-all hover:from-[#f59226] hover:to-[#ffbe5c]"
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
            <div className="col-span-full bg-[#120d09] px-6 py-16 text-center">
              <p className="font-display text-2xl font-bold uppercase text-[#fbf2e1]">
                No roles match that filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 border border-[#f59226] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#ffbe5c] hover:bg-[#f59226] hover:text-[#110c08]"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        <Reveal delayMs={60} className="mt-14">
          <div className="grid border border-[#ffd8a8]/[0.12] bg-[#120d09] md:grid-cols-3 md:divide-x md:divide-[#ffd8a8]/[0.1]">
            {ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex gap-5 p-6 sm:p-7 border-b border-[#ffd8a8]/[0.1] last:border-b-0 md:border-b-0"
              >
                <span className="font-display text-4xl font-extrabold leading-none text-sunset-gradient">
                  {item.step}
                </span>
                <div>
                  <h4 className="font-display text-xl font-bold uppercase tracking-[0.02em] text-[#fbf2e1]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#c9b89f]">{item.description}</p>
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
