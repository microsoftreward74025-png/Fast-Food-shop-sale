import { SERVICES } from '../data/studioData';

export function ServicesSection() {
  return (
    <section id="services" className="border-b border-[#E2E2DC] bg-[#F1F1ED]/45 py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#575752]">Capabilities</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#141413]">
              From site study to finished joinery
            </h2>
            <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.65] text-[#575752]">
              Every commission stays with the same senior team from initial feasibility drawings through final site walk-through.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2E2DC] border-y border-[#E2E2DC]">
            {SERVICES.map((service) => (
              <div
                key={service.index}
                className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-1 font-mono text-sm font-medium text-[#1B4332] tabular-nums">
                  {service.index}.
                </div>
                <div className="sm:col-span-7">
                  <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#141413]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#575752]">
                    {service.description}
                  </p>
                  <p className="mt-3 text-xs text-[#575752]">{service.deliverables}</p>
                </div>
                <div className="sm:col-span-4 sm:text-right">
                  <p className="text-xs text-[#575752]">Typical phase</p>
                  <p className="mt-1 font-mono text-sm font-medium text-[#141413] tabular-nums">
                    {service.duration}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
