import { EDUCATION, NAV_LINKS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05060a] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">
            AI &amp; ML Portfolio
          </p>
          <p className="mt-1 text-xs text-[#8d95b0]">
            {EDUCATION.degree} · {EDUCATION.institution}, {EDUCATION.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-[#9ca4bf] transition-colors hover:text-white whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#resume"
            className="text-xs font-medium text-[#9ca4bf] transition-colors hover:text-white whitespace-nowrap"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="text-xs font-medium text-[#9ca4bf] transition-colors hover:text-white whitespace-nowrap"
          >
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
