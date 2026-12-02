import React from 'react';
import { IMAGES, RoutePath } from '../data/nilData';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { Icon } from '../components/Icon';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

const PILLARS = [
  {
    numeral: '01',
    title: 'Accountability',
    desc: 'Every milestone has a named owner in our merchandising and QA teams.',
  },
  {
    numeral: '02',
    title: 'Material Precision',
    desc: 'We test hand-feel, GSM, shrinkage, and colorfastness before bulk cutting.',
  },
  {
    numeral: '03',
    title: 'Ethical Oversight',
    desc: 'Production is allocated strictly to audited, compliant partner facilities.',
  },
  {
    numeral: '04',
    title: 'Commercial Clarity',
    desc: 'Open-book FOB breakdowns and realistic lead-time commitments.',
  },
];

const LEADERS = [
  {
    img: IMAGES.leadershipPortrait1,
    alt: 'Managing Director placeholder portrait',
    name: 'Managing Director (Placeholder)',
    role: 'Global Strategy & Key Accounts',
    bio: '18+ years leading European retail sourcing and multi-country vendor operations.',
  },
  {
    img: IMAGES.leadershipPortrait2,
    alt: 'Head of Merchandising placeholder portrait',
    name: 'Head of Merchandising (Placeholder)',
    role: 'Product Development & Costing',
    bio: 'Specializes in knitwear, woven shirting, and seasonal critical-path execution.',
  },
  {
    img: IMAGES.leadershipPortrait3,
    alt: 'Director of Quality Assurance placeholder portrait',
    name: 'Director of Quality Assurance (Placeholder)',
    role: 'Compliance & AQL Operations',
    bio: 'Oversees factory audits, lab testing protocols, and pre-shipment quality teams.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const navClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main>
      {/* Hero */}
      <section className="py-12 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <ScrollReveal className="lg:col-span-6 flex flex-col gap-6 pb-4">
            <div className="font-display italic text-[1.2rem] text-on-surface border-b border-on-surface pb-2 self-start">
              About NIL
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-[3.75rem] font-light leading-[1.08] tracking-[-0.02em] text-on-surface text-balance">
              European Editorial Standards Meets Global Apparel Craft.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              NIL was established to give international fashion brands a single, accountable production partner—combining disciplined merchandising, transparent costing, and ethical factory oversight.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="/services"
                onClick={(e) => navClick(e, '/services')}
                className="inline-flex items-center gap-2 bg-primary text-on-primary px-7 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors"
              >
                <span>View Capabilities</span>
                <Icon name="arrow_forward" size={16} />
              </a>
              <a
                href="/contact"
                onClick={(e) => navClick(e, '/contact')}
                className="inline-flex items-center gap-2 border border-outline text-on-surface px-7 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:border-primary transition-colors"
              >
                <span>Book a Briefing</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1} className="lg:col-span-6 grid grid-cols-12 gap-5 items-end">
            <div className="col-span-7 aspect-[4/5] rounded-t-[300px] overflow-hidden border border-outline-variant bg-surface-container-high">
              <SafeImage
                src={IMAGES.brandIntroAtelier}
                alt="NIL merchandising atelier"
                fallbackTitle="NIL Atelier"
                className="w-full h-full object-cover transition-transform duration-section-reveal hover:scale-105"
              />
            </div>
            <div className="col-span-5 aspect-[3/4] overflow-hidden border border-outline-variant bg-surface-container-high">
              <SafeImage
                src={IMAGES.outerwearEditorial}
                alt="European tailored outerwear"
                fallbackTitle="Outerwear"
                className="w-full h-full object-cover transition-transform duration-section-reveal hover:scale-105"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-24 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          <ScrollReveal>
            <div className="bg-surface border border-outline-variant p-8 lg:p-10 flex flex-col gap-4 h-full">
              <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                Our Mission
              </span>
              <h2 className="font-display text-headline-md text-on-surface">
                Simplifying Global Garment Production
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                To eliminate sourcing friction for fashion brands by delivering predictable quality, transparent pricing, and responsive on-the-ground merchandising from first sketch to final port delivery.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <div className="bg-surface border border-outline-variant p-8 lg:p-10 flex flex-col gap-4 h-full">
              <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                Our Vision
              </span>
              <h2 className="font-display text-headline-md text-on-surface">
                A Responsible, Transparent Apparel Ecosystem
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                To set the benchmark for European buying houses by nurturing long-term manufacturing partnerships rooted in fair labor, material traceability, and enduring garment craftsmanship.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Philosophy & Values */}
      <section className="py-20 lg:py-24 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="max-w-2xl mb-12">
            <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 inline-block mb-3">
              Our Philosophy
            </div>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface">
              Four Pillars of Every Partnership
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PILLARS.map((pillar, idx) => (
              <ScrollReveal key={pillar.numeral} delay={(idx % 3) as 0 | 1 | 2} className="h-full">
                <div className="border-t border-on-surface pt-6 flex flex-col gap-3 h-full">
                  <span className="font-display italic text-[1.1rem] text-on-surface-variant tabular-nums">
                    {pillar.numeral}
                  </span>
                  <h3 className="font-display text-headline-sm text-on-surface">{pillar.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {pillar.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio & Production Floor Visual */}
      <section className="py-16 lg:py-24 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden border border-outline-variant bg-surface">
              <SafeImage
                src={IMAGES.officeEurope}
                alt="NIL European showroom and client meeting studio"
                fallbackTitle="European Showroom"
                className="w-full h-full object-cover transition-transform duration-section-reveal hover:scale-105"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={1} className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 self-start">
              Client Experience
            </span>
            <h2 className="font-display text-headline-md text-on-surface">
              Dedicated Sourcing Showrooms &amp; Fit Labs
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Our European client teams and regional production offices collaborate daily across shared tech-pack libraries, live sample trackers, and curated fabric archives.
            </p>
            <a
              href="/global-network"
              onClick={(e) => navClick(e, '/global-network')}
              className="inline-flex items-center gap-2 font-label text-[0.8rem] uppercase tracking-[0.08em] text-on-surface border-b border-on-surface pb-1 self-start hover:opacity-70 transition-opacity"
            >
              <span>Explore Our Global Network</span>
              <Icon name="arrow_forward" size={16} />
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 inline-block mb-3">
                Leadership (Placeholder Profiles)
              </div>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface">
                The People Behind Your Production
              </h2>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Replace placeholder names and titles with your NIL leadership team.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LEADERS.map((leader, idx) => (
              <ScrollReveal key={leader.name} delay={(idx % 3) as 0 | 1 | 2}>
                <article className="group bg-surface border border-outline-variant overflow-hidden flex flex-col h-full">
                  <div className="aspect-[3/4] overflow-hidden bg-surface-container-high">
                    <SafeImage
                      src={leader.img}
                      alt={leader.alt}
                      fallbackTitle={leader.name}
                      className="w-full h-full object-cover transition-transform duration-section-reveal group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-1.5">
                    <h3 className="font-display text-headline-sm text-on-surface">{leader.name}</h3>
                    <p className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                      {leader.role}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant pt-2 text-pretty">
                      {leader.bio}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
