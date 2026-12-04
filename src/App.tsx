/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { downloadResumePdf } from './utils/generateResumePdf';

const SECTION_IDS = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'certifications',
  'resume',
  'contact',
] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeDownloaded, setResumeDownloaded] = useState(false);
  const resumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Highlight the last section when scrolled to the bottom of the page
      if (scrollTop + viewportHeight >= documentHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const referenceY = scrollTop + Math.min(viewportHeight * 0.35, 240);
      let current: string = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= referenceY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  const handleDownloadResume = () => {
    downloadResumePdf();
    setResumeDownloaded(true);
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      setResumeDownloaded(false);
      resumeTimerRef.current = null;
    }, 3000);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#06070c] text-[#eef0f8]">
        {/* Skip to content link for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#7c3aed] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Subtle top-ambient purple & blue gradient wash + tech grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(109,93,252,0.18),rgba(37,99,235,0.08)_50%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-tech-grid opacity-55 [mask-image:linear-gradient(to_bottom,black_25%,transparent_100%)]"
        />

        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <HeroSection
            onDownloadResume={handleDownloadResume}
            resumeDownloaded={resumeDownloaded}
          />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <CertificationsSection />
          <ResumeSection
            onDownloadResume={handleDownloadResume}
            resumeDownloaded={resumeDownloaded}
          />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
