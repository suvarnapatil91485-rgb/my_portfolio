import { useState } from 'react';
import { SKILLS, type SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

type FilterOption = 'All' | SkillCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Languages', 'Frontend', 'Backend & Tools'];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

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
          className="mb-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0b0d16] p-1"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = selectedCategory === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(option)}
                className={`min-h-10 rounded-lg px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff] ${
                  isActive
                    ? 'gradient-accent-bg text-white'
                    : 'text-[#9ca4bf] hover:text-white'
                }`}
              >
                {option === 'All' ? 'All Skills' : option}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0b0d16] px-5 py-4 transition-colors duration-150 hover:border-[#7c5cff]/50 hover:bg-[#0f1322]"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121629] font-display text-xs font-semibold tracking-wide text-[#a78bfa] transition-colors group-hover:border-[#60a5fa]/40 group-hover:text-[#60a5fa]">
                  {skill.shortCode}
                </div>
                <div>
                  <h3 className="font-display text-base font-medium text-white">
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
