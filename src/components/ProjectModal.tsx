import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectDiagram } from './ArchitectureVisuals';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/60 p-4 backdrop-blur-xs md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#E4E4E7] bg-white/95 px-6 py-5 backdrop-blur-sm md:px-8">
          <div>
            <p className="text-xs text-[#71717A] tabular-nums">
              {project.index} <span aria-hidden="true" className="mx-1">·</span> {project.categoryLabel}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#09090B] md:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-0.5 text-sm text-[#52525B]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#09090B] hover:border-[#09090B] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-8 p-6 md:p-8">
          <div className="rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-4">
            <ProjectDiagram id={project.id} />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-7 space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold text-[#09090B]">Overview</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#52525B]">
                  {project.problemContext}
                </p>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-[#09090B]">Key Implementation Details</h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#3F3F46]">
                  {project.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-5 space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold text-[#09090B]">Architecture Flow</h3>
                <div className="mt-3 divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
                  {project.architectureNotes.map((note, idx) => (
                    <div key={note.step} className="py-3.5">
                      <p className="text-xs font-semibold text-[#09090B] tabular-nums">
                        0{idx + 1}. {note.step}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#52525B]">{note.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#09090B]">Technologies Used</h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[#52525B]">
                  {project.stack.join(' · ')}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                {project.links.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex min-h-[44px] items-center justify-between rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                      idx === 0
                        ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                        : 'border border-[#E4E4E7] bg-white text-[#09090B] hover:border-[#09090B]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
