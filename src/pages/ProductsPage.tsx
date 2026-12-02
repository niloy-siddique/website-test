import React, { useState } from 'react';
import { PRODUCT_CATEGORIES, ProductCategory, RoutePath } from '../data/nilData';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { Icon } from '../components/Icon';

interface ProductsPageProps {
  onNavigate: (path: RoutePath, hash?: string, query?: string) => void;
}

const FILTERS = [
  { id: 'all', label: 'All Divisions' },
  { id: 'knits', label: 'Knit & Jersey' },
  { id: 'tailored', label: 'Woven & Denim' },
  { id: 'technical', label: 'Outerwear & Active' },
  { id: 'accessories', label: 'Accessories' },
] as const;

type FilterId = (typeof FILTERS)[number]['id'];

const CATEGORY_GROUPS: Record<string, FilterId> = {
  knitwear: 'knits',
  casualwear: 'knits',
  woven: 'tailored',
  denim: 'tailored',
  outerwear: 'technical',
  sportswear: 'technical',
  activewear: 'technical',
  accessories: 'accessories',
};

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<FilterId>('all');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);

  const visibleCategories =
    filter === 'all'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((c) => CATEGORY_GROUPS[c.id] === filter);

  return (
    <main>
      <section className="py-12 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl flex flex-col gap-5">
              <div className="font-display italic text-[1.2rem] text-on-surface border-b border-on-surface pb-2 self-start">
                Product Divisions
              </div>
              <h1 className="font-display text-display-lg-mobile md:text-[3.75rem] font-light leading-[1.08] tracking-[-0.02em] text-on-surface text-balance">
                Apparel Manufacturing Across Eight Core Categories.
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Inspect technical fabric capabilities, minimum order quantities, and sample turnaround windows across our European and Asian partner factories.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-4 border-b border-outline-variant pb-2 self-start"
              role="tablist"
              aria-label="Filter product divisions"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`pb-1 font-label text-[0.75rem] uppercase tracking-[0.08em] whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-on-surface border-b border-on-surface'
                        : 'text-on-surface/50 hover:text-on-surface'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleCategories.map((cat) => (
            <article
              key={cat.id}
              className="bg-surface border border-outline-variant overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto overflow-hidden bg-surface-container-high">
                <SafeImage
                  src={cat.img}
                  alt={cat.title}
                  fallbackTitle={cat.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 lg:p-8 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-2.5">
                  <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                    {cat.divisionTag}
                  </span>
                  <h2 className="font-display text-headline-md text-on-surface">{cat.title}</h2>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {cat.desc}
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-4 border-t border-outline-variant">
                  <div className="grid grid-cols-2 gap-3 text-body-sm">
                    <div>
                      <span className="text-on-surface-variant block">Typical MOQ</span>
                      <strong className="text-on-surface font-medium tabular-nums">
                        {cat.moq}
                      </strong>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block">Sample Lead</span>
                      <strong className="text-on-surface font-medium tabular-nums">
                        {cat.lead}
                      </strong>
                    </div>
                  </div>
                  <div className="text-body-sm text-on-surface-variant">
                    <span className="text-on-surface font-medium">Hubs: </span>
                    {cat.hubs.join(' · ')}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className="px-4 py-2.5 bg-surface border border-outline text-on-surface font-label text-[0.7rem] uppercase tracking-[0.1em] hover:border-on-surface transition-colors cursor-pointer"
                  >
                    Spec Sheet
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        '/contact',
                        undefined,
                        `category=${encodeURIComponent(cat.title)}`
                      )
                    }
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-primary text-on-primary px-4 py-2.5 font-label text-[0.7rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <span>Request Quote</span>
                    <Icon name="arrow_forward" size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedCategory && (
        <div
          className="fixed inset-0 z-50 bg-primary/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCategory(null);
          }}
        >
          <div className="bg-surface border border-outline-variant max-w-2xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-xl">
            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto bg-surface-container-high">
              <SafeImage
                src={selectedCategory.img}
                alt={selectedCategory.title}
                fallbackTitle={selectedCategory.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-7 p-6 lg:p-8 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant">
                    {selectedCategory.divisionTag}
                  </span>
                  <h3 className="font-display text-headline-md text-on-surface mt-1">
                    {selectedCategory.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close specification sheet"
                  onClick={() => setSelectedCategory(null)}
                  className="w-9 h-9 border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer"
                >
                  <Icon name="close" size={20} />
                </button>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {selectedCategory.desc}
              </p>
              <div className="pt-2 border-t border-outline-variant">
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant block mb-2">
                  Primary Fabric Programs
                </span>
                <ul className="flex flex-col gap-1.5 text-body-sm text-on-surface">
                  {selectedCategory.fabrics.map((fab) => (
                    <li key={fab} className="flex items-center gap-2">
                      <Icon name="check" size={15} />
                      <span>{fab}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-outline-variant font-body text-body-sm">
                <div>
                  <span className="text-on-surface-variant block">Typical MOQ</span>
                  <strong className="text-on-surface font-medium tabular-nums">
                    {selectedCategory.moq}
                  </strong>
                </div>
                <div>
                  <span className="text-on-surface-variant block">Sample Lead Time</span>
                  <strong className="text-on-surface font-medium tabular-nums">
                    {selectedCategory.lead}
                  </strong>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const title = selectedCategory.title;
                  setSelectedCategory(null);
                  onNavigate('/contact', undefined, `category=${encodeURIComponent(title)}`);
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-3.5 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors cursor-pointer"
              >
                <span>Start {selectedCategory.title} Inquiry</span>
                <Icon name="arrow_forward" size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
