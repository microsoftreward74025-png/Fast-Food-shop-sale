import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/studioData';
import { filterProjectsByCategory, formatProjectCountLabel } from '../utils/portfolio';
import { MediaFrame } from './MediaFrame';
import { ArchitecturalDrawing } from './ArchitecturalDrawing';

const FILTER_OPTIONS: ProjectCategory[] = ['All', 'Residential', 'Cultural', 'Objects'];

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS, activeCategory),
    [activeCategory]
  );

  return (
    <section id="work" className="border-b border-[#E2E2DC] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section header and interactive category filter control */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between pb-10 border-b border-[#E2E2DC]">
          <div>
            <p className="text-sm font-medium text-[#575752]">Selected Commissions</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#141413]">
              Built work &amp; editions
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-mono text-[#575752] tabular-nums">
              {formatProjectCountLabel(filteredProjects.length)}
            </span>
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 rounded-lg bg-[#F1F1ED] p-1"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isActive
                        ? 'bg-[#FAFAF8] text-[#141413] shadow-xs'
                        : 'text-[#575752] hover:text-[#141413]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12">
          {filteredProjects.map((project, index) => {
            const isWide =
              activeCategory === 'All' && (index === 0 || index === 3);
            const colSpanClass = isWide ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <article key={project.id} className={`${colSpanClass} flex flex-col`}>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect project: ${project.title}`}
                  className="group flex flex-1 flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 rounded-lg"
                >
                  {project.variant === 'drawing' ? (
                    <ArchitecturalDrawing className="aspect-[16/10] w-full rounded-lg lg:aspect-auto lg:h-[380px] transition-transform duration-200 group-hover:scale-[1.01]" />
                  ) : (
                    <MediaFrame
                      src={project.imageUrl}
                      alt={project.imageAlt || project.title}
                      fallbackTitle={project.title}
                      className="aspect-[4/3] w-full rounded-lg lg:aspect-auto lg:h-[380px]"
                      imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                    />
                  )}

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-[#575752]">
                        <span>{project.category}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-[#141413] group-hover:text-[#1B4332] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E2DC] text-[#141413] group-hover:border-[#1B4332] group-hover:bg-[#1B4332] group-hover:text-white transition-colors duration-150">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <p className="mt-2.5 max-w-[58ch] text-[15px] leading-[1.6] text-[#575752]">
                    {project.summary}
                  </p>

                  {/* Unboxed key outcome metric */}
                  <div className="mt-auto pt-4">
                    <div className="pt-4 border-t border-[#E2E2DC] flex items-baseline justify-between gap-4 text-xs">
                      <span className="text-[#575752]">{project.metrics[0].label}</span>
                      <span className="font-mono font-medium text-[#141413] tabular-nums">
                        {project.metrics[0].value}
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
