import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const FOCUS_AREAS = [
  {
    title: 'Artificial Intelligence & Data Foundations',
    detail: 'Python programming, data structures, and introductory machine learning principles.',
  },
  {
    title: 'Frontend Web Engineering',
    detail: 'Component-driven interfaces with React.js, Vite, modern HTML, CSS, and JavaScript.',
  },
  {
    title: 'Backend & Version Control',
    detail: 'Database-backed application workflows with Supabase, Git, and GitHub.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          title="About Me"
          subtitle="Undergraduate academic profile and current engineering focus."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 text-base leading-relaxed text-[#b2b9d0] lg:col-span-6">
            <p className="font-display text-xl font-semibold text-white">I’m Suvarna Patil.</p>
            <p>
              I am a second-year undergraduate pursuing a{' '}
              <span className="font-medium text-white">{EDUCATION.degree}</span> at{' '}
              <span className="font-medium text-white">
                {EDUCATION.institution}, {EDUCATION.location}
              </span>
              , with expected graduation in{' '}
              <span className="font-medium tabular-nums text-white">
                {EDUCATION.expectedGraduation}
              </span>
              .
            </p>
            <p>
              Alongside foundational coursework in Artificial Intelligence, Data Structures, and
              Data Science using Python, I build responsive web applications using JavaScript,
              React.js, Vite, HTML, CSS, and Supabase.
            </p>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-6">
            {FOCUS_AREAS.map((area, idx) => (
              <div key={area.title} className="flex items-baseline gap-3.5 py-5 first:pt-2 last:pb-2">
                <span className="w-5 shrink-0 font-display text-xs font-semibold tabular-nums text-[#60a5fa]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-medium text-white">{area.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#9ca4bf]">{area.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
