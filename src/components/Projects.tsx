import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectDiagram } from './ArchitectureVisuals';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'data-ai', label: 'Data & AI' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'fullstack', label: 'Full-Stack' },
];

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#09090B] md:text-4xl">
              01. Selected Engineering Work
            </h2>
            <p className="text-base leading-relaxed text-[#52525B]">
              Academic and production-oriented systems spanning streaming schema analysis, secured REST APIs, and full-stack commerce. Select any project to inspect its architecture and links.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#F4F4F5] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setFilter(option.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#09090B] shadow-xs'
                      : 'text-[#52525B] hover:text-[#09090B]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {visibleProjects.map((project) => {
            const isSpotlight = project.featured && filter === 'all';
            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`Open case study for ${project.title}`}
                className={`group flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-white p-6 md:p-8 text-left transition-colors duration-200 hover:border-[#09090B] cursor-pointer focus-visible:outline-[#2563EB] ${
                  isSpotlight ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center' : ''
                }`}
              >
                <div className={`flex flex-col justify-between h-full ${isSpotlight ? 'lg:col-span-5' : ''}`}>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A] tabular-nums">
                      <span>{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#09090B] group-hover:text-[#2563EB] transition-colors md:text-[1.75rem]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#52525B]">{project.subtitle}</p>

                    <p className="mt-4 text-[15px] leading-relaxed text-[#52525B]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 space-y-5">
                    {/* Zero-pill stack listing */}
                    <p className="font-mono text-xs leading-relaxed text-[#52525B]">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-[#F4F4F5]">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#09090B] group-hover:text-[#2563EB] transition-colors">
                        Inspect Architecture
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </span>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#52525B]">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 underline-offset-4 hover:text-[#09090B] hover:underline transition-colors"
                          >
                            {link.kind === 'github' ? 'GitHub' : link.kind === 'docs' ? 'API Docs' : 'Live Demo'}
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Diagram container */}
                <div
                  className={`rounded-xl border border-[#E4E4E7] bg-[#FAFAFA] p-3 ${
                    isSpotlight ? 'mt-6 lg:mt-0 lg:col-span-7' : 'mt-6 order-first lg:order-last'
                  }`}
                >
                  <ProjectDiagram id={project.id} compact={!isSpotlight} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
