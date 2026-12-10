import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Mic2, X } from 'lucide-react';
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
      if (event.key === 'Escape') setSelectedProject(null);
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
            <article
              key={project.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d16] transition-colors duration-150 hover:border-[#7c5cff]/55 hover:bg-[#0e111d] ${project.id === 'voicebridge' ? 'md:col-span-2' : ''}`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101322]">
                {project.imagePath ? (
                  <ResilientImage
                    src={project.imagePath}
                    alt={project.imageAlt ?? project.title}
                    fallbackTitle={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_45%,rgba(109,93,252,0.22),rgba(13,16,26,0.95)_72%)]">
                    <div className="flex flex-col items-center gap-3 text-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8b80ff]/30 bg-[#14162b] text-[#a78bfa]">
                        <Mic2 className="h-7 w-7" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium text-[#cbd2e6]">VoiceBridge · Accessibility &amp; speech</span>
                      <span className="text-xs text-[#8d95b0]">Project artwork — not an application screenshot</span>
                    </div>
                  </div>
                )}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d16] via-[#0b0d16]/15 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#949cb8]">
                    <span className="tabular-nums font-medium text-[#8b80ff]">0{idx + 1}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white transition-colors group-hover:text-[#c4b5fd] text-balance">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9ca4bf]">{project.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="rounded-md border border-white/10 bg-[#121628] px-2.5 py-1 text-[11px] font-medium text-[#cbd2e6]">{tech}</span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(event) => handleOpenProject(project, event.currentTarget)}
                  className="mt-5 flex min-h-11 items-center gap-1.5 border-t border-white/10 pt-4 text-left text-sm font-medium text-[#60a5fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a78bfa]"
                >
                  <span>Inspect Project Details</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div onClick={(event) => event.stopPropagation()} className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0d16] shadow-2xl">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="sticky top-4 z-10 float-right mr-4 mt-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#06070c]/90 text-white transition-colors hover:border-white/30"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#101322]">
              {selectedProject.imagePath ? (
                <ResilientImage src={selectedProject.imagePath} alt={selectedProject.imageAlt ?? selectedProject.title} fallbackTitle={selectedProject.title} loading="eager" className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_45%,rgba(109,93,252,0.22),rgba(13,16,26,0.95)_72%)] text-center">
                  <div><Mic2 className="mx-auto h-10 w-10 text-[#a78bfa]" aria-hidden="true" /><p className="mt-3 text-sm text-[#cbd2e6]">VoiceBridge project artwork · not a screenshot</p></div>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-[#949cb8]"><span>{selectedProject.category}</span><span aria-hidden="true">·</span><span>Portfolio Project</span></div>
              <h3 id="project-modal-title" className="mt-2 font-display text-2xl font-semibold text-white text-balance">{selectedProject.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#b2b9d0] sm:text-base">{selectedProject.summary}</p>

              {selectedProject.screenshots && (
                <div className="mt-6">
                  <h4 className="font-display text-xs font-semibold tracking-wide text-[#8b80ff]">Application Screenshots</h4>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedProject.screenshots.map((shot) => (
                      <figure key={shot.label} className="overflow-hidden rounded-xl border border-dashed border-white/20 bg-[#101322]">
                        {shot.src ? <img src={shot.src} alt={shot.alt} className="aspect-video w-full object-cover" /> : (
                          <div className="flex aspect-video items-center justify-center p-4 text-center">
                            <div><p className="text-sm font-medium text-[#cbd2e6]">{shot.label}</p><p className="mt-1 text-xs text-[#8d95b0]">Actual screenshot needed — not provided in repository</p></div>
                          </div>
                        )}
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5">
                <h4 className="font-display text-xs font-semibold tracking-wide text-[#8b80ff]">Key Highlights</h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#cbd2e6]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa]" aria-hidden="true" /><span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <h4 className="font-display text-xs font-semibold tracking-wide text-[#8b80ff]">Technologies Used</h4>
                <div className="mt-2.5 flex flex-wrap gap-2">{selectedProject.techStack.map((tech) => <span key={tech} className="rounded-lg border border-white/10 bg-[#121628] px-3 py-1 text-xs font-medium text-[#e4e7f5]">{tech}</span>)}</div>
              </div>

              {selectedProject.id === 'voicebridge' && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white gradient-accent-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a78bfa]">
                    <Github className="h-4 w-4" aria-hidden="true" />View GitHub Repository
                  </a>
                  {selectedProject.liveDemoUrl ? (
                    <a href={selectedProject.liveDemoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#121628] px-4 py-2 text-sm font-medium text-white hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a78bfa]">
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />Live Demo
                    </a>
                  ) : (
                    <button type="button" disabled title="Provide the deployed frontend URL to enable this link" className="inline-flex min-h-11 cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#121628] px-4 py-2 text-sm font-medium text-[#8d95b0]">
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />Live Demo · URL needed
                    </button>
                  )}
                </div>
              )}

              <div className="mt-6 flex justify-end border-t border-white/10 pt-5">
                <button type="button" onClick={() => setSelectedProject(null)} className="min-h-10 rounded-lg border border-white/15 bg-[#121628] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a78bfa]">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
