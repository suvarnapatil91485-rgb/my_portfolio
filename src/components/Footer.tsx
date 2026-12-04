import { ArrowUp } from 'lucide-react';
import { EDUCATION, NAV_LINKS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05060a] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">
            AI &amp; ML Portfolio
          </p>
          <p className="mt-1 text-xs text-[#8d95b0]">
            {EDUCATION.degree} · {EDUCATION.institution}, {EDUCATION.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#9ca4bf] transition-colors hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5cff]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-xs font-medium text-[#9ca4bf] transition-colors hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5cff]"
          >
            Contact
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#0b0d16] px-2.5 py-1 text-xs font-medium text-[#cbd2e6] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
