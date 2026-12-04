import { ArrowDownRight, Check, Download, Sparkles } from 'lucide-react';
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
    <section id="home" className="relative pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/10 bg-[#0b0e19] px-3.5 py-1.5 text-xs font-medium text-[#c4cbe2] sm:text-sm">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#8b80ff]" aria-hidden="true" />
                <span>{EDUCATION.yearOfStudy}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>{EDUCATION.institution}, {EDUCATION.location}</span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-semibold leading-[1.14] tracking-tight text-white sm:text-5xl lg:text-[3.25rem] text-balance">
                Engineering foundations in{' '}
                <span className="gradient-accent-text">
                  Artificial Intelligence
                </span>{' '}
                and modern web systems.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#b2b9d0] sm:mt-6 sm:text-lg">
                Second-year B.Tech Artificial Intelligence and Machine Learning undergraduate at{' '}
                {EDUCATION.institution}, {EDUCATION.location}. Focused on Python, data structures,
                and building clean interactive web applications with React, Vite, and Supabase.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg px-6 py-3 text-sm font-medium text-white gradient-accent-bg transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
              >
                {resumeDownloaded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Resume Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </>
                )}
              </button>

              <a
                href="#projects"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0e111b] px-5 py-3 text-sm font-medium text-[#e4e7f5] transition-colors duration-150 hover:border-[#7c5cff]/60 hover:bg-[#131726] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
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
            <div className="relative h-64 overflow-hidden rounded-2xl border border-white/10 bg-[#0d101a] shadow-2xl shadow-black/40 sm:h-88 lg:h-full lg:min-h-[380px]">
              <ResilientImage
                src={HERO_IMAGE_PATH}
                alt="Geometric smoked glass prisms interconnected by metallic lattice lines under indigo and blue studio lighting"
                fallbackTitle="AI & Machine Learning Portfolio"
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070c]/90 via-[#06070c]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5 sm:p-6">
                <p className="text-xs font-medium tracking-wide text-[#cbd2e6]">
                  B.Tech AI &amp; ML · Class of <span className="tabular-nums text-white">{EDUCATION.expectedGraduation}</span>
                </p>
                <span className="rounded-full border border-white/15 bg-[#06070c]/75 px-2.5 py-1 text-[11px] font-medium text-[#a78bfa] backdrop-blur-sm">
                  Bengaluru
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="bg-[#0b0d16] p-4 sm:p-5 lg:p-6">
              <p className="text-xs font-medium text-[#8d95b0]">{fact.label}</p>
              <p className="mt-1.5 font-display text-sm font-medium text-white tabular-nums sm:text-base">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
