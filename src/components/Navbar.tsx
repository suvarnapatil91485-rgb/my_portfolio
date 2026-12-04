import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        mobileMenuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const isContactActive = activeSection === 'contact';

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-white/10 bg-[#06070c]/88 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Brand wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-display text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5cff]"
        >
          AI &amp; ML Portfolio
        </a>

        {/* Desktop & Tablet navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 lg:text-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c5cff] ${
                  isActive ? 'text-white' : 'text-[#a3aac2] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full gradient-accent-bg transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Primary CTA on tablet/desktop, menu toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            aria-current={isContactActive ? 'location' : undefined}
            className={`hidden md:inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-medium text-white gradient-accent-bg transition-transform duration-150 active:scale-[0.98] whitespace-nowrap shrink-0 lg:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff] ${
              isContactActive ? 'ring-2 ring-[#a78bfa]/70 ring-offset-2 ring-offset-[#06070c]' : ''
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#0d101a] text-[#eef0f8] transition-colors hover:border-white/25 md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0a0c14]/95 px-4 py-4 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-[#a3aac2] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full gradient-accent-bg"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={handleLinkClick}
              aria-current={isContactActive ? 'location' : undefined}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-white gradient-accent-bg"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
