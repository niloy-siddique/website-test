import React, { useState, useEffect } from 'react';
import { INSIGHTS_ARTICLES, InsightArticle, RoutePath } from '../data/nilData';
import { SafeImage } from '../components/SafeImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { Icon } from '../components/Icon';

interface InsightsPageProps {
  onNavigate: (path: RoutePath) => void;
  initialArticleId?: string;
}

const CATEGORIES = [
  'All Notes',
  'Textile Knowledge',
  'Sustainable Sourcing',
  'Manufacturing Trends',
] as const;

export const InsightsPage: React.FC<InsightsPageProps> = ({
  onNavigate,
  initialArticleId,
}) => {
  const [filter, setFilter] = useState<string>('All Notes');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(() => {
    if (initialArticleId) {
      return INSIGHTS_ARTICLES.find((a) => a.id === initialArticleId) || null;
    }
    return null;
  });

  useEffect(() => {
    if (initialArticleId) {
      const found = INSIGHTS_ARTICLES.find((a) => a.id === initialArticleId);
      if (found) setActiveArticle(found);
    }
  }, [initialArticleId]);

  const visibleArticles =
    filter === 'All Notes'
      ? INSIGHTS_ARTICLES
      : INSIGHTS_ARTICLES.filter((a) => a.category === filter);

  return (
    <main>
      <section className="py-12 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl flex flex-col gap-5">
              <div className="font-display italic text-[1.2rem] text-on-surface border-b border-on-surface pb-2 self-start">
                Editorial Journal
              </div>
              <h1 className="font-display text-display-lg-mobile md:text-[3.75rem] font-light leading-[1.08] tracking-[-0.02em] text-on-surface text-balance">
                Insights &amp; Industry Notes.
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Technical briefings on European fit engineering, mill traceability, and seasonal capacity planning from our merchandising desks.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-4 border-b border-outline-variant pb-2 self-start"
              role="tablist"
              aria-label="Filter insights by topic"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`pb-1 font-label text-[0.75rem] uppercase tracking-[0.08em] whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-on-surface border-b border-on-surface'
                        : 'text-on-surface/50 hover:text-on-surface'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              id={article.id}
              className="group bg-surface border border-outline-variant overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-surface-container-high">
                <SafeImage
                  src={article.img}
                  alt={article.alt}
                  fallbackTitle={article.title}
                  className="w-full h-full object-cover transition-transform duration-section-reveal group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center gap-2 text-body-sm text-on-surface-variant">
                  <span className="font-label text-[0.7rem] uppercase tracking-[0.1em]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="font-display text-headline-sm text-on-surface">{article.title}</h2>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty flex-1">
                  {article.excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface mt-auto pt-3 border-t border-outline-variant w-full cursor-pointer hover:opacity-70"
                >
                  <span>Read Full Brief</span>
                  <Icon name="arrow_forward" size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-primary/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <article className="bg-surface border border-outline-variant max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="aspect-[16/9] overflow-hidden bg-surface-container-high">
              <SafeImage
                src={activeArticle.img}
                alt={activeArticle.alt}
                fallbackTitle={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 lg:p-8 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 text-body-sm text-on-surface-variant">
                  <span className="font-label text-[0.7rem] uppercase tracking-[0.1em]">
                    {activeArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>
                <button
                  type="button"
                  aria-label="Close brief"
                  onClick={() => setActiveArticle(null)}
                  className="w-9 h-9 border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container-low cursor-pointer shrink-0"
                >
                  <Icon name="close" size={20} />
                </button>
              </div>
              <h3 className="font-display text-headline-md text-on-surface">
                {activeArticle.title}
              </h3>
              <div className="flex flex-col gap-4 pt-2 border-t border-outline-variant">
                {activeArticle.body.map((para, i) => (
                  <p key={i} className="font-body text-body-md text-on-surface-variant text-pretty">
                    {para}
                  </p>
                ))}
              </div>
              <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors cursor-pointer"
                >
                  <span>Discuss This Topic</span>
                  <Icon name="arrow_forward" size={16} />
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </main>
  );
};
