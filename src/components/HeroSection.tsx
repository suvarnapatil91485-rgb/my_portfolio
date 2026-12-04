import { ArrowDownRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION, HERO_IMAGE_PATH } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onDownloadResume: () => void;
  resumeDownloaded: boolean;
}

const HERO_FACTS = [
  { label: 'Program', value: 'B.Tech AI & Machine Learning' },
  { label: 'Academic Standing', value: 'Second-Year Student' },
  { label: 'University', value: `${EDUCATION.institution}, ${EDUCATION.location}` },
  { label: 'Expected Graduation', value: EDUCATION.expectedGraduation },
];

export function HeroSection({ onDownloadResume, resumeDownloaded }: HeroSectionProps) {
  return (
    <section id="home" className="relative pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-sm text-[#a3aac2]">
                <span>{EDUCATION.yearOfStudy}</span>
                <span aria-hidden="true">·</span>
                <span>{EDUCATION.institution}, {EDUCATION.location}</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem] text-balance">
                Engineering foundations in{' '}
                <span className="gradient-accent-text">
                  Artificial Intelligence
                </span>{' '}
                and modern web systems.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#b2b9d0] sm:text-lg">
                Second-year B.Tech Artificial Intelligence and Machine Learning undergraduate at{' '}
                {EDUCATION.institution}, {EDUCATION.location}. Focused on Python, data structures,
                and building clean interactive web applications with React, Vite, and Supabase.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-11 items-center gap-2.5 rounded-lg px-6 py-3 text-sm font-medium text-white gradient-accent-bg transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{resumeDownloaded ? 'Resume Downloaded' : 'Download Resume'}</span>
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-[#0e111b] px-5 py-3 text-sm font-medium text-[#e4e7f5] transition-colors duration-150 hover:border-[#7c5cff]/60 hover:bg-[#131726] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 text-[#8b80ff]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right column: Balanced focal visual */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-72 overflow-hidden rounded-2xl border border-white/10 bg-[#0d101a] sm:h-96 lg:h-full lg:min-h-[380px]">
              <ResilientImage
                src={HERO_IMAGE_PATH}
                alt="Geometric smoked glass prisms interconnected by metallic lattice lines under indigo and blue studio lighting"
                fallbackTitle="AI & Machine Learning Portfolio"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070c]/85 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium tracking-wide text-[#a3aac2]">
                  B.Tech AI &amp; ML · Class of <span className="tabular-nums">{EDUCATION.expectedGraduation}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="bg-[#0b0d16] p-5 sm:p-6">
              <p className="text-xs font-medium text-[#8d95b0]">{fact.label}</p>
              <p className="mt-1.5 font-display text-base font-medium text-white tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
