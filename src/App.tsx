/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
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
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeDownloaded, setResumeDownloaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = () => {
    downloadResumePdf();
    setResumeDownloaded(true);
    setTimeout(() => setResumeDownloaded(false), 3000);
  };

  return (
    <div className="relative min-h-screen bg-[#06070c] text-[#eef0f8]">
      {/* Subtle top-ambient purple & blue gradient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(109,93,252,0.18),rgba(37,99,235,0.08)_50%,transparent_80%)]"
      />

      <Navbar activeSection={activeSection} />

      <main>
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
  );
}
