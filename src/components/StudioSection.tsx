import { STUDIO_MEDIA, TESTIMONIALS } from '../data/studioData';
import { MediaFrame } from './MediaFrame';

export function StudioSection() {
  return (
    <section id="studio" className="border-b border-[#E2E2DC] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col">
            <MediaFrame
              src={STUDIO_MEDIA.imageUrl}
              alt={STUDIO_MEDIA.imageAlt}
              fallbackTitle="Northfield Drafting Room"
              className="aspect-[4/3] w-full rounded-lg lg:h-full lg:aspect-auto lg:min-h-[380px]"
            />
            <p className="mt-3 text-xs text-[#575752]">{STUDIO_MEDIA.caption}</p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between lg:pl-4">
            <div>
              <p className="text-sm font-medium text-[#575752]">The Practice</p>
              <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#141413]">
                Twelve architects, cabinetmakers, and engineers.
              </h2>
              <p className="mt-5 max-w-[54ch] text-[15px] leading-[1.68] text-[#575752]">
                Working out of our Seattle drafting room and Zurich workshop, we accept six new commissions each year. That limit keeps every project grounded in physical basswood models, honest budgets, and materials that age gracefully outdoors and in daily public use.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#E2E2DC] border-t border-[#E2E2DC]">
              {TESTIMONIALS.map((item) => (
                <figure key={item.author} className="py-6">
                  <blockquote className="text-[15px] leading-[1.65] text-[#141413]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="text-xs font-medium text-[#141413]">
                      {item.author}
                      <span className="font-normal text-[#575752]">
                        {' '}
                        · {item.role}, {item.organization}
                      </span>
                    </span>
                    <span className="text-xs font-mono text-[#1B4332]">{item.outcome}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
