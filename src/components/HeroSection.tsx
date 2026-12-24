import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA, STUDIO_METRICS } from '../data/studioData';
import { MediaFrame } from './MediaFrame';

interface HeroSectionProps {
  onStartProject: () => void;
}

export function HeroSection({ onStartProject }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#E2E2DC]">
      <div className="mx-auto max-w-[1280px] px-6 pt-12 pb-14 lg:px-10 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
          {/* Left column: Value proposition */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#575752] mb-5">
                Seattle &amp; Zurich · Independent Practice since 2012
              </p>
              <h1 className="font-display text-[clamp(2.4rem,4.3vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#141413]">
                Quiet spaces built to outlast trends.
              </h1>
              <p className="mt-6 max-w-[44ch] text-[16px] leading-[1.65] text-[#575752]">
                We design timber residences, public pavilions, and durable furniture shaped by natural light, local stone, and disciplined joinery.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onStartProject}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#1B4332] px-6 py-3 text-sm font-medium text-white hover:bg-[#143225] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  Schedule Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#work"
                  className="group inline-flex min-h-[44px] items-center text-sm font-medium text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span className="border-b border-[#141413]/40 pb-0.5 group-hover:border-[#141413] transition-colors duration-150">
                    View Selected Work
                  </span>
                </a>
              </div>
            </div>

            <p className="mt-10 hidden lg:block text-xs text-[#575752]">
              {HERO_MEDIA.caption}
            </p>
          </div>

          {/* Right column: Dominant focal photograph */}
          <div className="lg:col-span-7 flex flex-col">
            <MediaFrame
              src={HERO_MEDIA.imageUrl}
              alt={HERO_MEDIA.imageAlt}
              fallbackTitle="Puget Sound Residence"
              className="aspect-[4/3] w-full rounded-lg lg:aspect-auto lg:h-full lg:min-h-[420px]"
            />
            <p className="mt-3 text-xs text-[#575752] lg:hidden">
              {HERO_MEDIA.caption}
            </p>
          </div>
        </div>
      </div>

      {/* Full-width 4-column tabular KPI row directly beneath hero split */}
      <div className="border-t border-[#E2E2DC] bg-[#F1F1ED]/60">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <dl className="grid grid-cols-2 divide-y divide-[#E2E2DC] md:grid-cols-4 md:divide-y-0 md:divide-x">
            {STUDIO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-6 ${
                  idx === 0
                    ? 'pr-6'
                    : idx === 1
                    ? 'pl-6 md:px-6'
                    : idx === 2
                    ? 'pr-6 md:px-6'
                    : 'pl-6 md:pl-6 md:pr-0'
                }`}
              >
                <dt className="text-xs font-medium text-[#575752]">{metric.label}</dt>
                <dd className="mt-1.5 font-mono text-2xl font-medium tracking-[-0.02em] text-[#141413] tabular-nums">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs text-[#575752]">{metric.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
