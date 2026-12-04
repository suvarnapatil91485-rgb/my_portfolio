import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  const handleOpenProject = (project: ProjectItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          title="Projects"
          subtitle="Selected web application projects built with modern frontend and backend workflows."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={(event) => handleOpenProject(project, event.currentTarget)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d16] text-left transition-colors duration-150 hover:border-[#7c5cff]/55 hover:bg-[#0e111d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff] cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101322]">
                <ResilientImage
                  src={project.imagePath}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d16] via-[#0b0d16]/30 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#949cb8]">
                    <span className="tabular-nums font-medium text-[#8b80ff]">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-white transition-colors group-hover:text-[#c4b5fd] text-balance">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9ca4bf]">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#121628] px-2.5 py-1 text-[11px] font-medium text-[#cbd2e6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-1.5 border-t border-white/10 pt-4 text-sm font-medium text-[#60a5fa]">
                  <span>Inspect Project Details</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0d16] shadow-2xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="sticky top-4 float-right mr-4 mt-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#06070c]/90 text-white transition-colors hover:border-white/35 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#101322]">
              <ResilientImage
                src={selectedProject.imagePath}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-[#949cb8]">
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>Portfolio Project</span>
              </div>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-semibold text-white text-balance"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#b2b9d0] sm:text-base">
                {selectedProject.summary}
              </p>

              <div className="mt-5">
                <h4 className="font-display text-xs font-semibold tracking-wide text-[#8b80ff]">
                  Key Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#cbd2e6]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="font-display text-xs font-semibold tracking-wide text-[#8b80ff]">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#121628] px-3 py-1 text-xs font-medium text-[#e4e7f5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex justify-end border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-10 rounded-lg border border-white/15 bg-[#121628] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/30 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
