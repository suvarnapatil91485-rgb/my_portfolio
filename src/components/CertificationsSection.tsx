import { Award } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          title="Certifications & Achievements"
          subtitle="Completed technical certifications and current undergraduate academic track."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0d16] p-6 transition-colors duration-150 hover:border-[#7c5cff]/45"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121629] text-[#a78bfa]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-xs font-semibold tabular-nums text-[#8d95b0]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white text-balance">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2 text-sm text-[#b2b9d0]">
                  <span className="font-medium text-white">{cert.issuer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8d95b0]">{cert.domain}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Academic Milestones / Achievements summary */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0b0d16] p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-base font-medium text-white">
                Academic Track &amp; Milestones
              </h3>
              <p className="mt-1 text-sm text-[#9ca4bf]">
                Pursuing {EDUCATION.degree} at {EDUCATION.institution}, {EDUCATION.location} ({EDUCATION.yearOfStudy}).
              </p>
            </div>
            <span className="font-display text-sm font-medium tabular-nums text-[#60a5fa] whitespace-nowrap shrink-0">
              Class of {EDUCATION.expectedGraduation}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
