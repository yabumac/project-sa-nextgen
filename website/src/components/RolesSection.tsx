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
    <section id="roles" className="relative border-t border-[#ffd29e]/10 py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a33]">
                07 // Open Contributor Roles
              </p>
              <h2 className="mt-2 font-display text-5xl uppercase leading-[0.9] tracking-[0.01em] text-[#fff6ea] sm:text-6xl lg:text-7xl">
                Pick a Track. Ship Code.
              </h2>
            </div>

            <div className="flex items-end gap-8">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#a38a74]">
                  Tracks
                </span>
                <span className="mt-1 block font-display text-4xl leading-none text-[#fff6ea]">
                  {filteredRoles.length}
                  <span className="text-xl text-[#8a725e]">/{OPEN_ROLES.length}</span>
                </span>
              </div>
              <div className="border-l border-[#ffd29e]/15 pl-8">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#a38a74]">
                  Open Issues
                </span>
                <span className="text-sunset-gradient mt-1 block font-display text-4xl leading-none">
                  {totalOpenIssues}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={40}>
          <div className="mt-8 flex flex-col gap-4 border-b border-[#ffd29e]/14 sm:flex-row sm:items-center sm:justify-between">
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
                    className={`relative py-4 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                      isSelected
                        ? 'text-[#fff6ea] font-semibold'
                        : 'text-[#b3987d] hover:text-[#fff6ea]'
                    }`}
                  >
                    <span>
                      {category} <span className="text-[#8a725e]">[{count}]</span>
                    </span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="ls-horizon-bar absolute inset-x-0 bottom-[-1px] h-[2.5px]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {(activeCategory !== 'All' || activeSkill) && (
              <div className="flex items-center gap-4 pb-3 sm:pb-0">
                {activeSkill && (
                  <span className="rounded-md bg-[#ff8a2b]/18 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#ffc45a] ring-1 ring-[#ff8a2b]/45">
                    Skill: {activeSkill}
                  </span>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#d9c3ac] hover:text-[#fff6ea]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            )}
          </div>
        </Reveal>

        <div
          className={`mt-8 grid gap-5 ${
            filteredRoles.length === 1 || filteredRoles.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {filteredRoles.map((role) => (
            <article
              key={role.id}
              className="ls-panel group relative flex h-full flex-col overflow-hidden rounded-2xl p-7"
            >
              <span
                aria-hidden="true"
                className="ls-horizon-bar pointer-events-none absolute inset-x-0 top-0 h-[2.5px] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />

              <div className="flex items-baseline justify-between border-b border-[#ffd29e]/12 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#a38a74]">
                  {role.index} / {role.category}
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#ffc45a]">
                  {role.openIssuesCount} Issues
                </span>
              </div>

              <h3 className="mt-5 font-condensed text-3xl font-extrabold uppercase leading-none text-[#fff6ea]">
                {role.title}
              </h3>

              <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[#d9c3ac]">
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
                      className={`rounded-md border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                        isActive
                          ? 'border-[#ff8a2b] bg-[#ff8a2b] text-[#150d09] font-bold'
                          : 'border-[#ffd29e]/18 bg-[#150e0b]/70 text-[#f0dcc2] hover:border-[#ff8a2b]/60'
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-[#ffd29e]/12 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedRole(role)}
                  className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#d9c3ac] underline-offset-4 hover:text-[#ffc45a] hover:underline"
                >
                  Inspect Tasks
                </button>
                <a
                  href={role.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ls-btn-primary inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>Claim on GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}

          {(filteredRoles.length === 1 || (activeCategory === 'All' && !activeSkill)) && (
            <div className="ls-panel-active flex flex-col justify-between rounded-2xl p-7">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ffc45a]">
                  06 / Open Entry
                </p>
                <h3 className="mt-5 font-display text-4xl uppercase leading-[0.94] text-[#fff6ea]">
                  Don&apos;t See Your Specialty?
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#ecdcc6]">
                  Shaders, rigging tools, UI accessibility, documentation, build engineering—if it
                  improves the vertical slice, bring it to Discord.
                </p>
              </div>
              <a
                href={LINKS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="ls-btn-primary mt-8 inline-flex h-11 items-center justify-between rounded-lg px-5 text-xs font-bold uppercase tracking-[0.1em]"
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
            <div className="ls-panel col-span-full rounded-2xl px-6 py-16 text-center">
              <p className="font-condensed text-2xl font-bold uppercase text-[#fff6ea]">
                No roles match that filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="ls-btn-primary mt-5 rounded-lg px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em]"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        <Reveal delayMs={60} className="mt-10">
          <div className="ls-panel grid overflow-hidden rounded-2xl md:grid-cols-3 md:divide-x md:divide-[#ffd29e]/12">
            {ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex gap-5 p-6 sm:p-7 border-b border-[#ffd29e]/10 last:border-b-0 md:border-b-0"
              >
                <span className="text-sunset-gradient font-display text-4xl leading-none">
                  {item.step}
                </span>
                <div>
                  <h4 className="font-condensed text-xl font-extrabold uppercase tracking-[0.02em] text-[#fff6ea]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#d9c3ac]">{item.description}</p>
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
