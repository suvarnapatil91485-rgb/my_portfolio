import { useState } from 'react';
import { SKILLS, type SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

type FilterOption = 'All' | SkillCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Languages', 'Frontend', 'Backend & Tools'];

const CATEGORY_BADGE_STYLES: Record<SkillCategory, string> = {
  Languages: 'border-[#7c5cff]/25 bg-[#161530] text-[#b4a7ff]',
  Frontend: 'border-[#3b82f6]/25 bg-[#101c33] text-[#7db4ff]',
  'Backend & Tools': 'border-[#6366f1]/25 bg-[#131830] text-[#9aa8ff]',
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  const getCategoryCount = (option: FilterOption): number =>
    option === 'All'
      ? SKILLS.length
      : SKILLS.filter((skill) => skill.category === option).length;

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          title="Technical Skills"
          subtitle="Core programming languages, frontend frameworks, backend services, and developer tooling."
        />

        {/* Interactive segmented filter control */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0b0d16] p-1.5 sm:inline-flex"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = selectedCategory === option;
            const tabId = `skills-tab-${option.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
            return (
              <button
                key={option}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="skills-grid-panel"
                onClick={() => setSelectedCategory(option)}
                className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff] ${isActive
                    ? 'gradient-accent-bg text-white'
                    : 'text-[#9ca4bf] hover:bg-white/5 hover:text-white'
                  }`}
              >
                <span>{option === 'All' ? 'All Skills' : option}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] tabular-nums ${isActive ? 'bg-white/20 text-white' : 'bg-white/5 text-[#8d95b0]'
                    }`}
                >
                  {getCategoryCount(option)}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="skills-grid-panel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${selectedCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0b0d16] px-5 py-4 transition-colors duration-150 hover:border-[#7c5cff]/50 hover:bg-[#0f1322]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border font-display text-xs font-semibold tracking-wide transition-colors ${CATEGORY_BADGE_STYLES[skill.category]}`}
                >
                  {skill.shortCode}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base font-medium text-white">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-[#8d95b0]">{skill.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
