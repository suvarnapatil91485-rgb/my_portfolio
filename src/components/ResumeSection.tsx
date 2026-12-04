import { Check, Download, FileText, Printer } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROJECTS, SKILLS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface ResumeSectionProps {
  onDownloadResume: () => void;
  resumeDownloaded: boolean;
}

export function ResumeSection({ onDownloadResume, resumeDownloaded }: ResumeSectionProps) {
  return (
    <section id="resume" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          title="Resume"
          subtitle="Download a structured PDF summary of education, technical skills, projects, and certifications."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Action column */}
          <div className="no-print rounded-2xl border border-white/10 bg-[#0b0d16] p-6 sm:p-8 lg:col-span-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#121629] text-[#60a5fa]">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold text-white">
              Academic &amp; Technical Resume
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9ca4bf]">
              Includes verified degree details from {EDUCATION.institution}, technical skill
              stack, web application projects, and completed certifications.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-sm font-medium text-white gradient-accent-bg transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
              >
                {resumeDownloaded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Downloaded Resume PDF</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume (PDF)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#101423] px-5 py-3 text-sm font-medium text-[#e4e7f5] transition-colors hover:border-white/30 hover:bg-[#151a2e] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
              >
                <Printer className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                <span>Print Portfolio View</span>
              </button>
            </div>
          </div>

          {/* Resume preview sheet */}
          <div className="rounded-2xl border border-white/10 bg-[#0b0d16] p-6 sm:p-8 lg:col-span-7">
            <div className="border-b border-white/10 pb-5">
              <h3 className="font-display text-lg font-semibold text-white">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-[#9ca4bf]">
                {EDUCATION.yearOfStudy} · {EDUCATION.institution}, {EDUCATION.location} · Expected{' '}
                <span className="tabular-nums">{EDUCATION.expectedGraduation}</span>
              </p>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-display text-xs font-semibold tracking-wide text-[#8b80ff]">
                  Technical Skills
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#cbd2e6]">
                  {SKILLS.map((skill) => skill.name).join(' · ')}
                </p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h4 className="font-display text-xs font-semibold tracking-wide text-[#8b80ff]">
                  Projects
                </h4>
                <ul className="mt-2.5 space-y-2.5 text-sm text-[#cbd2e6]">
                  {PROJECTS.map((project) => (
                    <li
                      key={project.id}
                      className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span>{project.title}</span>
                      <span className="text-xs text-[#8d95b0] shrink-0">{project.category}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h4 className="font-display text-xs font-semibold tracking-wide text-[#8b80ff]">
                  Certifications
                </h4>
                <ul className="mt-2.5 space-y-2.5 text-sm text-[#cbd2e6]">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span>{cert.title}</span>
                      <span className="text-xs text-[#8d95b0] shrink-0">{cert.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
