import React from 'react';
import { PROCESS_STAGES, RoutePath, SERVICES } from '../data/nilData';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { Icon } from '../components/Icon';

interface ServicesPageProps {
  onNavigate: (path: RoutePath, hash?: string, query?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <main>
      <section className="py-12 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="max-w-3xl flex flex-col gap-5">
            <div className="font-display italic text-[1.2rem] text-on-surface border-b border-on-surface pb-2 self-start">
              Capabilities
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-[3.75rem] font-light leading-[1.08] tracking-[-0.02em] text-on-surface text-balance">
              End-to-End Apparel Sourcing, Merchandising &amp; Quality Oversight.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Every engagement is managed by a dedicated merchandising desk—bridging European technical specifications with vetted manufacturing lines across Europe and Asia.
            </p>
          </ScrollReveal>

          <div className="flex flex-wrap gap-3 mt-10 pt-6 border-t border-outline-variant">
            {SERVICES.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2 bg-surface-container-low border border-outline-variant font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface hover:border-on-surface transition-colors whitespace-nowrap"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 flex flex-col gap-10">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.id}>
              <article
                id={service.id}
                className="scroll-mt-28 bg-surface border border-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div
                  className={`lg:col-span-5 aspect-[16/10] lg:aspect-auto overflow-hidden bg-surface-container-high ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={service.img}
                    alt={service.title}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-display italic text-[1.05rem] text-on-surface-variant tabular-nums">
                        {String(index + 1).padStart(2, '0')}. Capability
                      </span>
                      <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant tabular-nums">
                        {service.sla}
                      </span>
                    </div>
                    <h2 className="font-display text-headline-md text-on-surface">
                      {service.title}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {service.fullDesc}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-outline-variant">
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <Icon name="check" size={16} className="text-on-surface mt-0.5" />
                        <span className="font-body text-body-sm text-on-surface">{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate(
                          '/contact',
                          undefined,
                          `service=${encodeURIComponent(service.title)}`
                        )
                      }
                      className="inline-flex items-center gap-2 font-label text-[0.8rem] uppercase tracking-[0.08em] text-on-surface border-b border-on-surface pb-1 hover:opacity-70 transition-opacity cursor-pointer"
                    >
                      <span>Inquire About {service.title}</span>
                      <Icon name="arrow_forward" size={16} />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 inline-block mb-3">
                Critical-Path Standards
              </div>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface">
                Typical 11-Week Production Cadence
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 bg-primary text-on-primary px-7 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>Request Costing &amp; Lead Times</span>
              <Icon name="arrow_forward" size={16} />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="border-t border-on-surface pt-5 flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between text-on-surface-variant font-label text-[0.7rem] uppercase tracking-[0.1em] tabular-nums">
                  <span>Stage {stage.numeral}</span>
                  <span>{stage.timeframe}</span>
                </div>
                <h3 className="font-display text-headline-sm text-on-surface">{stage.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {stage.deliverableDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
