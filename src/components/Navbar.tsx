import React, { useState, useEffect } from 'react';
import { IMAGES, RoutePath } from '../data/nilData';
import { SafeImage } from './SafeImage';
import { Icon } from './Icon';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Products', path: '/products' },
  { label: 'Ethics', path: '/sustainability' },
  { label: 'Inquiry', path: '/contact' },
];

const MOBILE_NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Products', path: '/products' },
  { label: 'Ethics & Sustainability', path: '/sustainability' },
  { label: 'Global Network', path: '/global-network' },
  { label: 'Insights', path: '/insights' },
  { label: 'Inquiry', path: '/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-surface/95 backdrop-blur-sm transition-all duration-state-change ${
        scrolled ? 'border-b border-outline-variant' : ''
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-6 lg:py-9 flex items-baseline justify-between gap-8 bg-[#ededed] text-[#000000] not-italic [font-family:'Material_Symbols_Outlined'] text-center [border-style:outset] [border-width:-50px] rounded-[0px]">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center shrink-0 self-center"
          aria-label="NIL Home"
        >
          <SafeImage
            src={IMAGES.logo}
            alt="NIL Garments Buying House"
            fallbackTitle="NIL"
            className="h-10 w-auto object-contain"
          />
        </a>

        <nav
          className="hidden lg:flex items-center gap-10"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`nav-link font-label text-[0.8rem] tracking-[0.05em] uppercase whitespace-nowrap shrink-0 transition-opacity ${
                  isActive
                    ? 'active text-on-surface opacity-100'
                    : 'text-on-surface opacity-75 hover:opacity-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-outline-variant text-on-surface hover:bg-surface-container-low transition-colors self-center"
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-surface border-t border-outline-variant px-6 py-6 transition-all duration-300">
          <div className="flex flex-col gap-4">
            {MOBILE_NAV_ITEMS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`font-label text-[0.8rem] tracking-[0.06em] uppercase ${
                  currentPath === item.path
                    ? 'text-on-surface font-medium'
                    : 'text-on-surface-variant'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
