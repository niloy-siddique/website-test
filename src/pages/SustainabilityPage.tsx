import React from 'react';
import { IMAGES, RoutePath } from '../data/nilData';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { Icon } from '../components/Icon';

interface SustainabilityPageProps {
  onNavigate: (path: RoutePath) => void;
}

const CERTIFICATIONS = [
  {
    code: 'GOTS',
    name: 'Global Organic Textile Standard',
    desc: 'Verified organic fiber chain-of-custody with batch-level transaction certificates (TCs) from ginning to final garment packing.',
  },
  {
    code: 'OEKO-TEX 100',
    name: 'Harmful Substance Testing',
    desc: 'Every fabric lot, sewing thread, and interlining meets European REACH and OEKO-TEX chemical safety thresholds.',
  },
  {
    code: 'GRS',
    name: 'Global Recycled Standard',
    desc: 'Traceable post-consumer recycled polyester, nylon, and mechanical cotton programs for outerwear and activewear lines.',
  },
  {
    code: 'BSCI / SMETA',
    name: 'Social Compliance Audits',
    desc: 'Active third-party social audits covering fair wages, safe working hours, building integrity, and worker representation.',
  },
  {
    code: 'ZDHC',
    name: 'Zero Discharge of Hazardous Chemicals',
    desc: 'Partner dye houses aligned with ZDHC MRSL chemical inventories and closed-loop wastewater filtration.',
  },
  {
    code: 'LEED',
    name: 'Green Manufacturing Facilities',
    desc: 'Priority allocation to LEED Gold and Platinum certified textile and garment plants featuring rooftop solar and rainwater harvesting.',
  },
];

export const SustainabilityPage: React.FC<SustainabilityPageProps> = ({ onNavigate }) => {
  return (
    <main>
      <section className="py-12 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <ScrollReveal className="lg:col-span-6 flex flex-col gap-6 pb-4">
            <div className="font-display italic text-[1.2rem] text-on-surface border-b border-on-surface pb-2 self-start">
              Ethics &amp; Compliance
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-[3.75rem] font-light leading-[1.08] tracking-[-0.02em] text-on-surface text-balance">
              Traceable Mills, Audited Factories &amp; Verifiable Standards.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Responsible apparel production requires measurable documentation—not vague claims. NIL enforces strict social, chemical, and environmental verification across every nominated mill and garment facility.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 bg-primary text-on-primary px-7 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors cursor-pointer"
              >
                <span>Request Compliance Dossier</span>
                <Icon name="arrow_forward" size={16} />
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1} className="lg:col-span-6 grid grid-cols-12 gap-5 items-end">
            <div className="col-span-7 aspect-[4/5] rounded-t-[300px] overflow-hidden border border-outline-variant bg-surface-container-high">
              <SafeImage
                src={IMAGES.sustainabilityCotton}
                alt="Organic cotton and natural textile production"
                fallbackTitle="Organic Mills"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 aspect-[3/4] overflow-hidden border border-outline-variant bg-surface-container-high">
              <SafeImage
                src={IMAGES.sustainabilityLab}
                alt="Textile testing and fiber verification lab"
                fallbackTitle="Testing Lab"
                className="w-full h-full object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="max-w-2xl mb-12">
            <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 inline-block mb-3">
              Compliance Framework
            </div>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface">
              Third-Party Standards We Enforce
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.code}
                className="bg-surface border border-outline-variant p-7 flex flex-col gap-3"
              >
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                  {cert.code}
                </span>
                <h3 className="font-display text-headline-sm text-on-surface">{cert.name}</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden border border-outline-variant bg-surface-container-high">
              <SafeImage
                src={IMAGES.qualityInspection}
                alt="Quality assurance and compliance verification"
                fallbackTitle="Quality & Audit"
                className="w-full h-full object-cover"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={1} className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 self-start">
              EU Digital Product Passport Readiness
            </span>
            <h2 className="font-display text-headline-md text-on-surface">
              Lot-Level Fiber &amp; Dye House Traceability
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Every NIL production order includes structured supplier declarations covering yarn origin, spinning mill, wet-processing unit, and cut-make-trim facility—preparing European brands for upcoming Ecodesign and DPP reporting requirements.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-outline-variant text-body-sm">
              <div>
                <span className="font-display text-[1.5rem] text-on-surface block">100% Audited</span>
                <span className="text-on-surface-variant">Active BSCI/SMETA/WRAP Tier-1 roster</span>
              </div>
              <div>
                <span className="font-display text-[1.5rem] text-on-surface block">Batch TCs</span>
                <span className="text-on-surface-variant">Verified GOTS &amp; GRS transaction records</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};
