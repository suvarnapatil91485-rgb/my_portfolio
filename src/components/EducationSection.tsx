import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index="02" title="Education" />

        <div className="rounded-2xl border border-white/10 bg-[#0b0d16] p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#121628] text-[#8b80ff]">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {EDUCATION.institution}, {EDUCATION.location}
                </h3>
                <p className="mt-1.5 text-base font-medium text-[#c5cbe0]">
                  {EDUCATION.degree}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[#949cb8]">
                  <span>{EDUCATION.yearOfStudy}</span>
                  <span aria-hidden="true">·</span>
                  <span>Bengaluru, India</span>
                </div>
              </div>
            </div>

            <div className="shrink-0 sm:text-right">
              <p className="text-xs font-medium text-[#8d95b0]">Expected Graduation</p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums gradient-accent-text">
                {EDUCATION.expectedGraduation}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="text-xs font-medium text-[#8d95b0]">Core Coursework &amp; Technical Focus</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {EDUCATION.coursework.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-[#111525] px-3 py-1.5 text-xs font-medium text-[#cbd2e6]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
