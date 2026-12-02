import React, { useState, useEffect } from 'react';
import { NETWORK_HUBS, PRODUCT_CATEGORIES } from '../data/nilData';
import { ScrollReveal } from '../components/ScrollReveal';
import { Icon } from '../components/Icon';

interface ContactPageProps {
  queryString?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ queryString }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Knitwear');
  const [preferredHub, setPreferredHub] = useState('Open to NIL Recommendation');
  const [volume, setVolume] = useState('500 – 2,500 pcs / style');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!queryString) return;
    const params = new URLSearchParams(queryString);
    const cat = params.get('category');
    const srv = params.get('service');
    const hub = params.get('hub');
    if (cat && PRODUCT_CATEGORIES.some((c) => c.title === cat)) {
      setCategory(cat);
    }
    if (hub) {
      setPreferredHub(hub);
    }
    if (srv) {
      setBrief(`Inquiry regarding ${srv} capabilities and seasonal costing.`);
    }
  }, [queryString]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || !company.trim() || !email.trim()) {
      setErrorMsg('Please complete your name, brand/company name, and business email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid business email address.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <main>
      <section className="py-12 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-6">
            <div className="font-display italic text-[1.2rem] text-on-surface border-b border-on-surface pb-2 self-start">
              Project Inquiry
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-[3.5rem] font-light leading-[1.08] tracking-[-0.02em] text-on-surface text-balance">
              Share Your Tech Packs &amp; Seasonal Brief.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Our senior merchandising team reviews every project brief and returns a preliminary factory allocation and costing roadmap within 24 business hours.
            </p>

            <div className="bg-surface-container-low border border-outline-variant p-6 flex flex-col gap-4 mt-2">
              <div>
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant block">
                  European Commercial Desk
                </span>
                <p className="font-display text-[1.35rem] text-on-surface mt-1">
                  London · Milan · Porto
                </p>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  sourcing@nil-apparel.example · +44 20 7946 0192
                </p>
              </div>
              <div className="pt-4 border-t border-outline-variant">
                <span className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface-variant block">
                  What to Include
                </span>
                <ul className="mt-2 flex flex-col gap-1.5 text-body-sm text-on-surface-variant">
                  <li>· Product category &amp; target unit volume per colorway</li>
                  <li>· Preferred fabric weights or certifications (GOTS, GRS)</li>
                  <li>· Target FOB price range &amp; ex-factory delivery window</li>
                </ul>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={1} className="lg:col-span-7">
            <div className="bg-surface border border-outline-variant p-8 lg:p-10">
              {submitted ? (
                <div className="flex flex-col gap-4 py-8" role="status">
                  <span className="w-11 h-11 bg-primary text-on-primary inline-flex items-center justify-center">
                    <Icon name="check" size={20} />
                  </span>
                  <h2 className="font-display text-headline-md text-on-surface">
                    Project Brief Received
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Thank you, {name}. Our {category} merchandising desk has logged your inquiry for {company} and will respond to {email} within 24 business hours.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setCompany('');
                        setEmail('');
                        setBrief('');
                      }}
                      className="px-6 py-3 bg-surface border border-outline text-on-surface font-label text-[0.75rem] uppercase tracking-[0.1em] hover:border-on-surface transition-colors cursor-pointer"
                    >
                      Submit Another Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-name" className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Clara Lindqvist"
                        className="bg-surface border border-outline-variant px-4 py-3 text-body-md text-on-surface focus:border-on-surface focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-company" className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface">
                        Brand / Company *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Nordic Studio Apparel"
                        className="bg-surface border border-outline-variant px-4 py-3 text-body-md text-on-surface focus:border-on-surface focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-email" className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface">
                        Business Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sourcing@brand.example"
                        className="bg-surface border border-outline-variant px-4 py-3 text-body-md text-on-surface focus:border-on-surface focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-category" className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface">
                        Primary Product Division
                      </label>
                      <select
                        id="contact-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="bg-surface border border-outline-variant px-4 py-3 text-body-md text-on-surface focus:border-on-surface focus:outline-none"
                      >
                        {PRODUCT_CATEGORIES.map((c) => (
                          <option key={c.id} value={c.title}>
                            {c.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-hub" className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface">
                        Preferred Sourcing Hub
                      </label>
                      <select
                        id="contact-hub"
                        value={preferredHub}
                        onChange={(e) => setPreferredHub(e.target.value)}
                        className="bg-surface border border-outline-variant px-4 py-3 text-body-md text-on-surface focus:border-on-surface focus:outline-none"
                      >
                        <option value="Open to NIL Recommendation">Open to NIL Recommendation</option>
                        {NETWORK_HUBS.map((h) => (
                          <option key={h.id} value={h.title}>
                            {h.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-volume" className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface">
                        Estimated Volume / Style
                      </label>
                      <select
                        id="contact-volume"
                        value={volume}
                        onChange={(e) => setVolume(e.target.value)}
                        className="bg-surface border border-outline-variant px-4 py-3 text-body-md text-on-surface focus:border-on-surface focus:outline-none"
                      >
                        <option value="250 – 500 pcs / style">250 – 500 pcs / style (Capsule)</option>
                        <option value="500 – 2,500 pcs / style">500 – 2,500 pcs / style (Core)</option>
                        <option value="2,500+ pcs / style">2,500+ pcs / style (Retail Scale)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-brief" className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface">
                      Project Brief &amp; Delivery Window
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Outline garment styles, fabric preferences, certifications, and target delivery dates..."
                      className="bg-surface border border-outline-variant px-4 py-3 text-body-md text-on-surface focus:border-on-surface focus:outline-none resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-body-sm text-error font-medium" role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-8 py-4 text-[0.8rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <span>Submit Sourcing Brief</span>
                    <Icon name="arrow_forward" size={16} />
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
};
