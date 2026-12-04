import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          title="Projects"
          subtitle="Selected web application projects."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d16] text-left transition-colors duration-150 hover:border-[#7c5cff]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff] cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101322]">
                <ResilientImage
                  src={project.imagePath}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d16] via-[#0b0d16]/25 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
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
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-sm font-medium text-[#60a5fa]">
                  <span>Inspect Project</span>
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

      {/* Lightbox / Project Preview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d16] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#06070c]/85 text-white transition-colors hover:border-white/35 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[4/3] w-full overflow-hidden bg-[#101322]">
              <ResilientImage
                src={selectedProject.imagePath}
                alt={selectedProject.imageAlt}
                fallbackTitle={selectedProject.title}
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
                className="mt-2 font-display text-2xl font-semibold text-white"
              >
                {selectedProject.title}
              </h3>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-10 rounded-lg border border-white/15 bg-[#121628] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/30 cursor-pointer"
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
