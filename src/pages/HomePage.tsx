import React, { useState, useEffect } from 'react';
import {
  HERO_SCENES,
  IMAGES,
  INSIGHTS_ARTICLES,
  NETWORK_HUBS,
  PROCESS_STAGES,
  PRODUCT_CATEGORIES,
  ProductCategory,
  RoutePath,
  SERVICES,
  TESTIMONIALS,
} from '../data/nilData';
import { SafeImage } from '../components/SafeImage';
import { AnimatedCounter, ScrollReveal } from '../components/ScrollReveal';
import { Icon } from '../components/Icon';

interface HomePageProps {
  onNavigate: (path: RoutePath, hash?: string, query?: string) => void;
}

const WHY_CHOOSE_ITEMS = [
  {
    numeral: '01',
    title: 'Reliable Manufacturing Network',
    desc: 'Audited partner factories vetted for technical capability, ethical labor, and consistent output.',
  },
  {
    numeral: '02',
    title: 'International Quality Standards',
    desc: 'Structured inline and final AQL inspections ensuring European retail consistency across every batch.',
  },
  {
    numeral: '03',
    title: 'Transparent Communication',
    desc: 'Clear weekly reporting, proactive bottleneck alerts, and direct alignment with your design team.',
  },
  {
    numeral: '04',
    title: 'Competitive Sourcing Solutions',
    desc: 'Balanced FOB pricing and fabric optimization without compromising hand-feel or seam durability.',
  },
  {
    numeral: '05',
    title: 'On-Time Delivery Focus',
    desc: 'Disciplined critical-path tracking from lab-dip sign-off through vessel booking and customs clearance.',
  },
  {
    numeral: '06',
    title: 'Dedicated Merchandising Support',
    desc: 'Experienced product merchandisers managing trims, wash approvals, and packaging specifications.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneFading, setSceneFading] = useState(false);

  const [activeStep, setActiveStep] = useState(0);
  const [stepFading, setStepFading] = useState(false);

  const [activeHubId, setActiveHubId] = useState('dhaka');
  const [hubFading, setHubFading] = useState(false);

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [testimonialFading, setTestimonialFading] = useState(false);

  const [quickViewCategory, setQuickViewCategory] = useState<ProductCategory | null>(null);

  const currentScene = HERO_SCENES[sceneIndex];
  const currentProcess = PROCESS_STAGES[activeStep];
  const currentHub = NETWORK_HUBS.find((h) => h.id === activeHubId) || NETWORK_HUBS[4];
  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const handleSceneSwitch = (idx: number) => {
    if (idx === sceneIndex) return;
    setSceneFading(true);
    setTimeout(() => {
      setSceneIndex(idx);
      setSceneFading(false);
    }, 180);
  };

  const handleStepSelect = (idx: number) => {
    if (idx === activeStep) return;
    setStepFading(true);
    setTimeout(() => {
      setActiveStep(idx);
      setStepFading(false);
    }, 150);
  };

  const handleHubSelect = (hubId: string) => {
    if (hubId === activeHubId) return;
    setHubFading(true);
    setTimeout(() => {
      setActiveHubId(hubId);
      setHubFading(false);
    }, 160);
  };

  const handleTestimonialSelect = (idx: number) => {
    if (idx === testimonialIdx) return;
    setTestimonialFading(true);
    setTimeout(() => {
      setTestimonialIdx(idx);
      setTestimonialFading(false);
    }, 180);
  };

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setTestimonialFading(true);
      setTimeout(() => {
        setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
        setTestimonialFading(false);
      }, 180);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewCategory(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navClick = (e: React.MouseEvent, path: RoutePath, hash?: string, query?: string) => {
    e.preventDefault();
    onNavigate(path, hash, query);
  };

  return (
    <main>
      {/* Section 1: Variation 3 Three-Column Editorial Hero with Arched Frame */}
      <section className="bg-surface pt-2 pb-12 lg:pb-16 border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-[350px_1fr_300px] gap-10 lg:gap-14 items-end min-h-[calc(100vh-140px)]">
          {/* Left Column */}
          <div className="flex flex-col gap-7 pb-4 hero-fade">
            <div className="font-display italic text-[1.2rem] text-on-surface border-b border-on-surface pb-2 mb-2">
              Established Sourcing
            </div>

            <h1 className="font-display text-display-xl-mobile md:text-[4rem] xl:text-[4.5rem] font-light leading-[1.08] tracking-[-0.02em] text-on-surface text-balance">
              The Art of Exceptional Production.
            </h1>

            <div className="flex flex-col gap-2 text-[0.75rem] uppercase tracking-[0.1em] text-on-surface/65 mt-2">
              <span>European Buying House</span>
              <span>Fine Gauge Knitwear</span>
              <span>Tailored Woven Goods</span>
              <span>AQL 2.5 Standards</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="/services"
                onClick={(e) => navClick(e, '/services')}
                className="inline-block bg-primary text-on-primary px-8 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors duration-state-change whitespace-nowrap"
              >
                View Capabilities
              </a>
              <a
                href="/contact"
                onClick={(e) => navClick(e, '/contact')}
                className="inline-block border border-outline text-on-surface px-6 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:border-primary transition-colors duration-state-change whitespace-nowrap"
              >
                Inquiry
              </a>
            </div>
          </div>

          {/* Center Arched Hero Image */}
          <div className="flex flex-col gap-4 h-full hero-fade">
            <div className="w-full h-[460px] sm:h-[560px] lg:h-[calc(100vh-185px)] min-h-[460px] overflow-hidden rounded-t-[400px] bg-surface-container-high relative">
              <SafeImage
                src={currentScene.img}
                alt={currentScene.alt}
                fallbackTitle={currentScene.tag}
                className={`w-full h-full object-cover transition-opacity duration-500 ${
                  sceneFading ? 'opacity-20' : 'opacity-100'
                }`}
              />
            </div>

            <div
              className="flex items-center justify-center gap-6 pt-1"
              role="tablist"
              aria-label="Hero showcase scenes"
            >
              {HERO_SCENES.map((scene, idx) => {
                const active = idx === sceneIndex;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSceneSwitch(idx)}
                    className={`font-label text-[0.7rem] uppercase tracking-[0.1em] pb-1 transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'text-on-surface border-b border-on-surface'
                        : 'text-on-surface/45 hover:text-on-surface'
                    }`}
                  >
                    {scene.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-10 lg:gap-12 lg:text-right pb-4 hero-fade">
            <p className="font-display text-[1.4rem] leading-[1.4] font-light text-on-surface text-pretty">
              NIL connects European fashion brands with ethical, high-precision manufacturers across the globe. From concept to delivery.
            </p>

            <div className="flex flex-col gap-5">
              <div className="flex lg:justify-end items-baseline gap-3">
                <span className="font-display text-[2.2rem] font-light leading-none tabular-nums text-on-surface">
                  18+
                </span>
                <span className="text-[0.7rem] uppercase tracking-[0.1em] text-on-surface/60">
                  Nations
                </span>
              </div>
              <div className="flex lg:justify-end items-baseline gap-3">
                <span className="font-display text-[2.2rem] font-light leading-none tabular-nums text-on-surface">
                  65+
                </span>
                <span className="text-[0.7rem] uppercase tracking-[0.1em] text-on-surface/60">
                  Facilities
                </span>
              </div>
              <div className="flex lg:justify-end items-baseline gap-3">
                <span className="font-display text-[2.2rem] font-light leading-none tabular-nums text-on-surface">
                  12
                </span>
                <span className="text-[0.7rem] uppercase tracking-[0.1em] text-on-surface/60">
                  Classes
                </span>
              </div>
            </div>

            <div className="font-display italic text-[1.2rem] text-on-surface border-t border-on-surface pt-2 lg:text-right">
              NIL · 2026
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Editorial House Introduction */}
      <section id="brand-intro" className="py-20 lg:py-28 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <ScrollReveal className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-surface-container-high border border-outline-variant">
              <SafeImage
                src={IMAGES.brandIntroAtelier}
                alt="Pattern maker and merchandiser reviewing textile swatches"
                fallbackTitle="NIL Atelier"
                className="w-full h-full object-cover transition-transform duration-section-reveal hover:scale-105"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1} className="lg:col-span-6 flex flex-col gap-6">
            <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 self-start">
              House Philosophy
            </div>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface text-balance">
              More Than a Buying House. Your Global Production Partner.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              NIL acts as the dedicated European-standard sourcing office on the ground for fashion brands, retailers, and private labels. We bridge creative intent with vetted manufacturing capacity—managing fabric mills, fit prototyping, inline inspections, and export logistics under one transparent roof.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-outline-variant">
              <div>
                <p className="font-label text-[0.75rem] uppercase tracking-[0.08em] text-on-surface">
                  Direct Mill Access
                </p>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  Curated organic &amp; technical yarns
                </p>
              </div>
              <div>
                <p className="font-label text-[0.75rem] uppercase tracking-[0.08em] text-on-surface">
                  Single Point of Contact
                </p>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  Dedicated senior merchandiser
                </p>
              </div>
            </div>
            <div className="pt-2">
              <a
                href="/about"
                onClick={(e) => navClick(e, '/about')}
                className="inline-flex items-center gap-2 font-label text-[0.8rem] uppercase tracking-[0.08em] text-on-surface border-b border-on-surface pb-1 hover:opacity-70 transition-opacity"
              >
                <span>Discover Our Philosophy</span>
                <Icon name="arrow_forward" size={16} />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3: Capacity & Reach */}
      <section className="py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <ScrollReveal className="flex flex-col gap-1.5 border-t border-on-surface pt-4">
              <AnimatedCounter target={18} suffix="+" />
              <span className="font-label text-[0.75rem] uppercase tracking-[0.08em] text-on-surface mt-1">
                Global Sourcing Network
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Countries across Europe &amp; Asia
              </span>
            </ScrollReveal>
            <ScrollReveal delay={1} className="flex flex-col gap-1.5 border-t border-on-surface pt-4">
              <AnimatedCounter target={65} suffix="+" />
              <span className="font-label text-[0.75rem] uppercase tracking-[0.08em] text-on-surface mt-1">
                Manufacturing Partnerships
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Audited partner factories
              </span>
            </ScrollReveal>
            <ScrollReveal delay={2} className="flex flex-col gap-1.5 border-t border-on-surface pt-4">
              <AnimatedCounter target={12} />
              <span className="font-label text-[0.75rem] uppercase tracking-[0.08em] text-on-surface mt-1">
                Product Categories
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Core apparel &amp; accessories
              </span>
            </ScrollReveal>
            <ScrollReveal delay={3} className="flex flex-col gap-1.5 border-t border-on-surface pt-4">
              <AnimatedCounter target={24} suffix="+" />
              <span className="font-label text-[0.75rem] uppercase tracking-[0.08em] text-on-surface mt-1">
                International Markets
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Destination retail regions
              </span>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 4: Our Expertise (8 Service Cards) */}
      <section className="py-20 lg:py-28 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 self-start">
                Capabilities
              </div>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface text-balance">
                End-to-End Apparel Sourcing &amp; Production Services
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => navClick(e, '/services')}
              className="inline-flex items-center gap-2 font-label text-[0.8rem] uppercase tracking-[0.08em] text-on-surface border-b border-on-surface pb-1 self-start md:self-auto hover:opacity-70 transition-opacity"
            >
              <span>View All Services</span>
              <Icon name="arrow_forward" size={16} />
            </a>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SERVICES.map((service, idx) => (
              <ScrollReveal key={service.id} delay={(idx % 4) as 0 | 1 | 2 | 3} className="h-full">
                <article className="group bg-surface border border-outline-variant overflow-hidden flex flex-col h-full hover:border-on-surface transition-colors duration-state-change">
                  <div className="aspect-[4/3] overflow-hidden bg-surface-container-high">
                    <SafeImage
                      src={service.img}
                      alt={service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-section-reveal group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-2.5 flex-1">
                    <span className="font-display italic text-[0.95rem] text-on-surface-variant tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-headline-sm text-on-surface">{service.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty flex-1">
                      {service.shortDesc}
                    </p>
                    <a
                      href={`/services#${service.id}`}
                      onClick={(e) => navClick(e, '/services', service.id)}
                      className="inline-flex items-center gap-1.5 font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface pt-3 border-t border-outline-variant"
                    >
                      <span>Explore</span>
                      <Icon name="arrow_forward" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Product Categories (8 Categories with Quick-View Modal) */}
      <section className="py-20 lg:py-28 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 self-start">
                Product Divisions
              </div>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface text-balance">
                Precision Across Every Apparel Division
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => navClick(e, '/products')}
              className="inline-flex items-center gap-2 font-label text-[0.8rem] uppercase tracking-[0.08em] text-on-surface border-b border-on-surface pb-1 self-start md:self-auto hover:opacity-70 transition-opacity"
            >
              <span>Explore Full Catalog</span>
              <Icon name="arrow_forward" size={16} />
            </a>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCT_CATEGORIES.map((cat, idx) => (
              <ScrollReveal key={cat.id} delay={(idx % 4) as 0 | 1 | 2 | 3}>
                <button
                  type="button"
                  onClick={() => setQuickViewCategory(cat)}
                  className="w-full text-left group relative aspect-[3/4] overflow-hidden bg-surface-container-high border border-outline-variant cursor-pointer block"
                >
                  <SafeImage
                    src={cat.img}
                    alt={cat.title}
                    fallbackTitle={cat.title}
                    className="w-full h-full object-cover transition-transform duration-section-reveal group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-primary/85 via-primary/45 to-transparent flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-headline-sm text-on-primary">{cat.title}</h3>
                      <p className="font-body text-body-sm text-on-primary/85">{cat.subtitle}</p>
                    </div>
                    <Icon
                      name="open_in_new"
                      size={18}
                      className="text-on-primary transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Why Choose NIL */}
      <section className="py-20 lg:py-28 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="max-w-2xl mb-14">
            <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 inline-block mb-3">
              Standards of Practice
            </div>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface text-balance">
              Built on Trust. Driven by Quality.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <ScrollReveal key={item.title} delay={(idx % 3) as 0 | 1 | 2}>
                <div className="border-t border-outline-variant pt-6 flex flex-col gap-3">
                  <span className="font-display italic text-[1.1rem] text-on-surface-variant tabular-nums">
                    {item.numeral}
                  </span>
                  <h3 className="font-display text-headline-sm text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Interactive Working Process Timeline (01–06) */}
      <section className="py-20 lg:py-28 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 inline-block mb-3">
                Working Process
              </div>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface">
                From Brief to Final Shipment
              </h2>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">
              Select any stage to inspect deliverables and lead-time checkpoints.
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {PROCESS_STAGES.map((stage) => {
                const active = stage.step === activeStep;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => handleStepSelect(stage.step)}
                    className={`text-left bg-surface border p-6 flex flex-col gap-3 transition-colors duration-state-change cursor-pointer ${
                      active ? 'border-on-surface' : 'border-outline-variant hover:border-on-surface'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`font-display italic text-[1.25rem] tabular-nums ${
                          active ? 'text-on-surface' : 'text-on-surface-variant'
                        }`}
                      >
                        {stage.numeral}
                      </span>
                      <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                        {stage.timeframe}
                      </span>
                    </div>
                    <h3 className="font-display text-headline-sm text-on-surface">{stage.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      {stage.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <div
              className={`bg-surface border border-on-surface p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-opacity duration-300 ${
                stepFading ? 'opacity-35' : 'opacity-100'
              }`}
            >
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                  {currentProcess.deliverableTag}
                </span>
                <h3 className="font-display text-headline-md text-on-surface">
                  {currentProcess.deliverableTitle}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {currentProcess.deliverableDesc}
                </p>
              </div>
              <a
                href="/contact"
                onClick={(e) => navClick(e, '/contact')}
                className="shrink-0 inline-flex items-center gap-2 bg-primary text-on-primary px-7 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors whitespace-nowrap"
              >
                <span>Start With Your Brief</span>
                <Icon name="arrow_forward" size={16} />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 8: Global Manufacturing Network (Interactive Hub Map) */}
      <section className="py-20 lg:py-28 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-6">
            <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 self-start">
              Global Network
            </div>
            <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface text-balance">
              Strategic Sourcing Hubs Across Europe &amp; Asia
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Select any hub marker on the network map to inspect regional garment specialties, lead-time profiles, and quality oversight.
            </p>

            <div
              className={`bg-surface border border-outline-variant p-6 flex flex-col gap-3 transition-opacity duration-300 ${
                hubFading ? 'opacity-25' : 'opacity-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                  {currentHub.region}
                </span>
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface">
                  Active Hub
                </span>
              </div>
              <h3 className="font-display text-headline-md text-on-surface">{currentHub.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                {currentHub.desc}
              </p>
              <div className="pt-3 border-t border-outline-variant flex items-center justify-between font-body text-body-sm text-on-surface">
                <span className="tabular-nums">{currentHub.lead}</span>
                <a
                  href="/global-network"
                  onClick={(e) => navClick(e, '/global-network')}
                  className="font-label text-[0.7rem] uppercase tracking-[0.1em] border-b border-on-surface hover:opacity-70 transition-opacity"
                >
                  Full Network
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1} className="lg:col-span-7">
            <div className="bg-surface-container-low border border-outline-variant p-6 lg:p-8 relative overflow-hidden">
              <svg
                viewBox="0 0 800 420"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive global sourcing network map"
              >
                <rect width="800" height="420" fill="#fdfdfc" />
                <g stroke="rgba(26,26,26,0.12)" strokeWidth="1" fill="#f0f0ed">
                  <path d="M270,85 L340,70 L420,75 L465,115 L440,165 L350,175 L285,155 Z" />
                  <path d="M445,120 L585,105 L690,145 L710,235 L645,290 L550,275 L485,225 Z" />
                  <path d="M325,185 L430,195 L465,275 L415,355 L340,335 L310,245 Z" />
                </g>
                <g
                  stroke="#5c6258"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                  fill="none"
                  opacity="0.7"
                >
                  <path d="M325,118 Q430,90 565,210" />
                  <path d="M370,132 Q475,145 642,235" />
                  <path d="M295,135 Q360,120 425,152" />
                </g>

                {NETWORK_HUBS.map((hub) => {
                  const selected = hub.id === activeHubId;
                  return (
                    <g
                      key={hub.id}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${hub.title}`}
                      onClick={() => handleHubSelect(hub.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleHubSelect(hub.id);
                        }
                      }}
                    >
                      <circle
                        cx={hub.cx}
                        cy={hub.cy}
                        r={hub.isFlagship || selected ? 16 : 14}
                        fill="#5c6258"
                        className="map-pulse"
                      />
                      <circle
                        cx={hub.cx}
                        cy={hub.cy}
                        r={selected ? 8 : hub.isFlagship ? 7 : 6}
                        fill={selected ? '#1a1a1a' : '#5c6258'}
                        stroke="#fdfdfc"
                        strokeWidth={selected ? 2 : 0}
                      />
                      <text
                        x={hub.cx + (hub.labelXOffset || 0)}
                        y={hub.labelY}
                        textAnchor="middle"
                        fontFamily="Manrope, sans-serif"
                        fontSize={hub.isFlagship || selected ? 12 : 11}
                        fontWeight={hub.isFlagship || selected ? 600 : 400}
                        fill="#1a1a1a"
                      >
                        {hub.city}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 9: Sustainability & Quality Assurance Split */}
      <section className="py-20 lg:py-28 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ScrollReveal>
            <div className="bg-surface border border-outline-variant overflow-hidden flex flex-col h-full">
              <div className="aspect-[16/9] overflow-hidden">
                <SafeImage
                  src={IMAGES.sustainabilityCotton}
                  alt="Ethical textile weaving mill"
                  fallbackTitle="Sustainability"
                  className="w-full h-full object-cover transition-transform duration-section-reveal hover:scale-105"
                />
              </div>
              <div className="p-8 flex flex-col gap-4 flex-1">
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                  Ethics &amp; Compliance
                </span>
                <h3 className="font-display text-headline-md text-on-surface">
                  Responsible Sourcing &amp; Traceable Mills
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty flex-1">
                  We partner with facilities committed to safe working conditions, water-conscious dyeing, and organic or recycled fiber traceability—verified through third-party audits.
                </p>
                <a
                  href="/sustainability"
                  onClick={(e) => navClick(e, '/sustainability')}
                  className="inline-flex items-center gap-2 font-label text-[0.8rem] uppercase tracking-[0.08em] text-on-surface border-b border-on-surface pb-1 self-start hover:opacity-70 transition-opacity"
                >
                  <span>Our Compliance Approach</span>
                  <Icon name="arrow_forward" size={16} />
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1}>
            <div className="bg-surface border border-outline-variant overflow-hidden flex flex-col h-full">
              <div className="aspect-[16/9] overflow-hidden">
                <SafeImage
                  src={IMAGES.qualityInspection}
                  alt="Quality assurance specialist inspecting tailored jacket seams"
                  fallbackTitle="Quality Assurance"
                  className="w-full h-full object-cover transition-transform duration-section-reveal hover:scale-105"
                />
              </div>
              <div className="p-8 flex flex-col gap-4 flex-1">
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                  Quality Assurance
                </span>
                <h3 className="font-display text-headline-md text-on-surface">
                  Multi-Stage Inspection Protocol
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty flex-1">
                  From fabric 4-point inspection and shrinkage testing to inline sewing checks and AQL 2.5 final pre-shipment audits, every carton meets European retail expectations.
                </p>
                <a
                  href="/services#quality"
                  onClick={(e) => navClick(e, '/services', 'quality')}
                  className="inline-flex items-center gap-2 font-label text-[0.8rem] uppercase tracking-[0.08em] text-on-surface border-b border-on-surface pb-1 self-start hover:opacity-70 transition-opacity"
                >
                  <span>Inspect QA Standards</span>
                  <Icon name="arrow_forward" size={16} />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 10: Client Testimonials Carousel */}
      <section className="py-20 lg:py-24 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
            <span className="font-display italic text-[1.15rem] text-on-surface-variant">
              Partner Perspectives
            </span>
            <blockquote
              className={`font-display text-headline-md md:text-headline-lg font-light text-on-surface text-balance transition-opacity duration-300 ${
                testimonialFading ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {currentTestimonial.quote}
            </blockquote>
            <div
              className={`flex flex-col items-center gap-1 transition-opacity duration-300 ${
                testimonialFading ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <span className="font-label text-[0.8rem] uppercase tracking-[0.08em] text-on-surface">
                {currentTestimonial.author}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {currentTestimonial.city}
              </span>
            </div>
            <div className="flex items-center gap-2 pt-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTestimonialSelect(idx)}
                  aria-label={`Testimonial ${idx + 1}`}
                  className={`w-8 h-px transition-all cursor-pointer py-2 bg-clip-content ${
                    idx === testimonialIdx ? 'bg-on-surface' : 'bg-outline'
                  }`}
                />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 11: Insights Preview */}
      <section className="py-20 lg:py-28 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-display italic text-[1.15rem] text-on-surface border-b border-on-surface pb-2 inline-block mb-3">
                Editorial Journal
              </div>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg font-light text-on-surface">
                Insights &amp; Industry Notes
              </h2>
            </div>
            <a
              href="/insights"
              onClick={(e) => navClick(e, '/insights')}
              className="inline-flex items-center gap-2 font-label text-[0.8rem] uppercase tracking-[0.08em] text-on-surface border-b border-on-surface pb-1 self-start md:self-auto hover:opacity-70 transition-opacity"
            >
              <span>Read All Articles</span>
              <Icon name="arrow_forward" size={16} />
            </a>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INSIGHTS_ARTICLES.map((article, idx) => (
              <ScrollReveal key={article.id} delay={(idx % 3) as 0 | 1 | 2} className="h-full">
                <article className="group bg-surface border border-outline-variant overflow-hidden flex flex-col h-full">
                  <div className="aspect-[16/10] overflow-hidden">
                    <SafeImage
                      src={article.img}
                      alt={article.alt}
                      fallbackTitle={article.title}
                      className="w-full h-full object-cover transition-transform duration-section-reveal group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                      {article.category}
                    </span>
                    <h3 className="font-display text-headline-sm text-on-surface">
                      {article.title}
                    </h3>
                    <a
                      href={`/insights#${article.id}`}
                      onClick={(e) => navClick(e, '/insights', article.id)}
                      className="inline-flex items-center gap-1.5 font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface mt-auto pt-3 border-t border-outline-variant"
                    >
                      <span>Read Brief</span>
                      <Icon name="arrow_forward" size={15} />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12: Conversion CTA */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 text-center flex flex-col items-center gap-6">
          <ScrollReveal className="flex flex-col items-center gap-6">
            <span className="font-display italic text-[1.2rem] text-on-surface-variant">
              Start a Conversation
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg font-light text-on-surface max-w-3xl text-balance">
              Ready to Launch Your Next Apparel Collection?
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
              Share your tech packs, seasonal moodboard, or target unit volumes. Our merchandising team responds within 24 business hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="/contact"
                onClick={(e) => navClick(e, '/contact')}
                className="inline-flex items-center gap-2.5 bg-primary text-on-primary px-8 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors"
              >
                <span>Start Your Project</span>
                <Icon name="arrow_forward" size={16} />
              </a>
              <a
                href="/products"
                onClick={(e) => navClick(e, '/products')}
                className="inline-flex items-center gap-2 border border-outline text-on-surface px-8 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:border-primary transition-colors"
              >
                <span>Browse Divisions</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quick-View Product Modal */}
      {quickViewCategory && (
        <div
          className="fixed inset-0 z-50 bg-primary/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qv-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuickViewCategory(null);
          }}
        >
          <div className="bg-surface border border-outline-variant max-w-2xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-xl">
            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-surface-container-high">
              <SafeImage
                src={quickViewCategory.img}
                alt={quickViewCategory.title}
                fallbackTitle={quickViewCategory.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-7 p-6 lg:p-8 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                    Product Division
                  </span>
                  <h3 id="qv-title" className="font-display text-headline-md text-on-surface mt-1">
                    {quickViewCategory.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close quick view"
                  onClick={() => setQuickViewCategory(null)}
                  className="w-9 h-9 border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                >
                  <Icon name="close" size={20} />
                </button>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {quickViewCategory.desc}
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-outline-variant font-body text-body-sm">
                <div>
                  <span className="text-on-surface-variant block">Typical MOQ</span>
                  <strong className="text-on-surface font-medium tabular-nums">
                    {quickViewCategory.moq}
                  </strong>
                </div>
                <div>
                  <span className="text-on-surface-variant block">Sample Lead Time</span>
                  <strong className="text-on-surface font-medium tabular-nums">
                    {quickViewCategory.lead}
                  </strong>
                </div>
              </div>
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={`/contact?category=${encodeURIComponent(quickViewCategory.title)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const catTitle = quickViewCategory.title;
                    setQuickViewCategory(null);
                    onNavigate('/contact', undefined, `category=${encodeURIComponent(catTitle)}`);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-3.5 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors"
                >
                  <span>Request Category Quote</span>
                  <Icon name="arrow_forward" size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
