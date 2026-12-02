import React, { useState } from 'react';
import { IMAGES, RoutePath } from '../data/nilData';
import { SafeImage } from './SafeImage';

interface FooterProps {
  variant?: 'full' | 'compact';
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ variant = 'full', onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNav = (e: React.MouseEvent, path: RoutePath, hash?: string) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail('');
    setSubscribed(true);
  };

  return (
    <footer className="bg-surface border-t border-outline-variant">
      {variant === 'full' && (
        <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-16 lg:py-20 border-b border-outline-variant">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 flex flex-col gap-5">
              <SafeImage
                src={IMAGES.logo}
                alt="NIL Garments Buying House"
                fallbackTitle="NIL"
                className="h-10 w-auto object-contain self-start"
              />
              <p className="font-display text-[1.25rem] font-light leading-[1.45] text-on-surface max-w-sm text-pretty">
                NIL connects European fashion brands, retailers, and private labels with ethical, high-precision apparel manufacturers.
              </p>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-2.5">
              <h3 className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface/50 mb-1">
                Directory
              </h3>
              <a href="/" onClick={(e) => handleNav(e, '/')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Home
              </a>
              <a href="/about" onClick={(e) => handleNav(e, '/about')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                About Us
              </a>
              <a href="/global-network" onClick={(e) => handleNav(e, '/global-network')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Global Network
              </a>
              <a href="/sustainability" onClick={(e) => handleNav(e, '/sustainability')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Ethics &amp; Compliance
              </a>
              <a href="/insights" onClick={(e) => handleNav(e, '/insights')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Insights
              </a>
              <a href="/contact" onClick={(e) => handleNav(e, '/contact')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Inquiry
              </a>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-2.5">
              <h3 className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface/50 mb-1">
                Capabilities
              </h3>
              <a href="/services#sourcing" onClick={(e) => handleNav(e, '/services', 'sourcing')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Garment Sourcing
              </a>
              <a href="/services#manufacturing" onClick={(e) => handleNav(e, '/services', 'manufacturing')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Apparel Manufacturing
              </a>
              <a href="/services#development" onClick={(e) => handleNav(e, '/services', 'development')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Product Development
              </a>
              <a href="/services#quality" onClick={(e) => handleNav(e, '/services', 'quality')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Quality Assurance
              </a>
              <a href="/services#logistics" onClick={(e) => handleNav(e, '/services', 'logistics')} className="font-body text-[0.8rem] text-on-surface/80 hover:text-on-surface">
                Logistics Coordination
              </a>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-4">
              <h3 className="font-label text-[0.7rem] uppercase tracking-[0.1em] text-on-surface/50">
                Editorial Briefings
              </h3>
              <p className="font-body text-[0.82rem] text-on-surface-variant">
                Receive quarterly textile sourcing notes and production capacity updates.
              </p>
              <form onSubmit={handleSubmit} className="flex border-b border-on-surface pb-1.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Business email"
                  aria-label="Business email"
                  className="flex-1 bg-transparent px-1 py-2 text-[0.85rem] text-on-surface placeholder:text-on-surface/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-5 py-2 font-label text-[0.75rem] uppercase tracking-[0.1em] hover:bg-secondary transition-colors cursor-pointer"
                >
                  Join
                </button>
              </form>
              {subscribed && (
                <p className="font-body text-[0.8rem] text-on-surface" role="status">
                  Subscribed to NIL quarterly sourcing briefings.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quiet Editorial Bottom Bar (Variation 3 Signature) */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[0.7rem] tracking-[0.05em] uppercase text-on-surface/55">
        <span>© 2026 NIL Garments Buying House</span>
        <a
          href="/global-network"
          onClick={(e) => handleNav(e, '/global-network')}
          className="hover:text-on-surface transition-colors"
        >
          London / Porto / Istanbul / Dhaka / Ho Chi Minh
        </a>
        <div className="flex items-center gap-6">
          <span>sourcing@nil-apparel.example</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hover:text-on-surface transition-colors cursor-pointer uppercase"
          >
            Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
