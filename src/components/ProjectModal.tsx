import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/studioData';
import { MediaFrame } from './MediaFrame';
import { ArchitecturalDrawing } from './ArchitecturalDrawing';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (category: ProjectItem['category']) => void;
}

export function ProjectModal({ project, onClose, onInquire }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="project-modal-title"
      className="m-auto w-[min(92vw,900px)] max-h-[90vh] overflow-y-auto rounded-lg border border-[#E2E2DC] bg-[#FAFAF8] p-0 text-[#141413] shadow-2xl backdrop:bg-[#141413]/55 backdrop:backdrop-blur-[2px]"
    >
      {project && (
        <div>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E2E2DC] bg-[#FAFAF8] px-6 py-4">
            <p className="text-xs text-[#575752] truncate">
              <span>{project.category}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{project.location}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E2E2DC] text-[#141413] hover:bg-[#F1F1ED] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 lg:p-7">
            {project.variant === 'drawing' ? (
              <ArchitecturalDrawing className="aspect-[16/10] max-h-[340px] w-full rounded-lg" />
            ) : (
              <MediaFrame
                src={project.imageUrl}
                alt={project.imageAlt || project.title}
                fallbackTitle={project.title}
                className="aspect-[16/10] max-h-[340px] w-full rounded-lg"
              />
            )}

            <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#141413]"
                >
                  {project.title}
                </h2>
                <p className="mt-1.5 text-sm text-[#575752]">
                  Scale: <span className="font-mono text-[#141413] tabular-nums">{project.areaOrScale}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => onInquire(project.category)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#1B4332] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#143225] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Inquire About Similar Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-6 grid grid-cols-1 divide-y divide-[#E2E2DC] border-y border-[#E2E2DC] sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
              {project.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`py-4 ${
                    idx === 0 ? 'sm:pr-6' : idx === 1 ? 'sm:px-6' : 'sm:pl-6'
                  }`}
                >
                  <dt className="text-xs text-[#575752]">{metric.label}</dt>
                  <dd className="mt-1 font-mono text-lg font-medium text-[#141413] tabular-nums">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#141413]">
                  Project Brief
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#575752]">
                  {project.brief}
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#141413]">
                  Measured Outcome
                </h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-[#575752]">
                  {project.outcome}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E2DC]">
              <h3 className="text-xs font-medium text-[#575752]">Primary Materials</h3>
              <p className="mt-1.5 text-sm text-[#141413]">
                {project.materials.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
