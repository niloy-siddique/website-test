import { useState, useEffect, useCallback } from 'react';
import { RoutePath } from './data/nilData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProductsPage } from './pages/ProductsPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { GlobalNetworkPage } from './pages/GlobalNetworkPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PATHS: RoutePath[] = [
  '/',
  '/about',
  '/services',
  '/products',
  '/sustainability',
  '/global-network',
  '/insights',
  '/contact',
];

function isFileProtocol(): boolean {
  return typeof window !== 'undefined' && window.location.protocol === 'file:';
}

function parseLocation(): { path: RoutePath; hash: string; query: string } {
  if (typeof window === 'undefined') {
    return { path: '/', hash: '', query: '' };
  }

  // On file:// or hash-based URLs (#/services?foo=bar#anchor), parse from location.hash
  if (isFileProtocol() || window.location.hash.startsWith('#/')) {
    const rawHash = window.location.hash.startsWith('#/')
      ? window.location.hash.slice(1)
      : '/';
    const [pathAndQuery, anchor = ''] = rawHash.split('#');
    const [rawPath, query = ''] = pathAndQuery.split('?');
    const path = VALID_PATHS.includes(rawPath as RoutePath)
      ? (rawPath as RoutePath)
      : '/';
    return { path, hash: anchor, query };
  }

  const rawPath = window.location.pathname as RoutePath;
  const path = VALID_PATHS.includes(rawPath) ? rawPath : '/';
  const hash = window.location.hash ? window.location.hash.slice(1) : '';
  const query = window.location.search ? window.location.search.slice(1) : '';
  return { path, hash, query };
}

export default function App() {
  const [{ path, hash, query }, setRouteState] = useState(parseLocation);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const onRouteChange = () => {
      setRouteState(parseLocation());
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [path, hash]);

  const navigate = useCallback(
    (nextPath: RoutePath, nextHash?: string, nextQuery?: string) => {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const applyRoute = () => {
        if (isFileProtocol()) {
          const nextHashUrl =
            '#' +
            nextPath +
            (nextQuery ? `?${nextQuery}` : '') +
            (nextHash ? `#${nextHash}` : '');
          if (window.location.hash !== nextHashUrl) {
            window.location.hash = nextHashUrl;
          }
        } else {
          const targetUrl =
            nextPath +
            (nextQuery ? `?${nextQuery}` : '') +
            (nextHash ? `#${nextHash}` : '');
          if (
            window.location.pathname + window.location.search + window.location.hash !==
            targetUrl
          ) {
            window.history.pushState({}, '', targetUrl);
          }
        }

        setRouteState({ path: nextPath, hash: nextHash || '', query: nextQuery || '' });
        if (nextHash) {
          setTimeout(() => {
            document.getElementById(nextHash)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      };

      if (reduced || nextPath === path) {
        applyRoute();
        return;
      }

      setTransitioning(true);
      window.setTimeout(() => {
        applyRoute();
        setTransitioning(false);
      }, 160);
    },
    [path]
  );

  const renderPage = () => {
    switch (path) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/products':
        return <ProductsPage onNavigate={navigate} />;
      case '/sustainability':
        return <SustainabilityPage onNavigate={navigate} />;
      case '/global-network':
        return <GlobalNetworkPage onNavigate={navigate} />;
      case '/insights':
        return <InsightsPage onNavigate={navigate} initialArticleId={hash || undefined} />;
      case '/contact':
        return <ContactPage queryString={query} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Navbar currentPath={path} onNavigate={navigate} />

      <div className="flex-1">{renderPage()}</div>

      <Footer variant={path === '/' ? 'full' : 'compact'} onNavigate={navigate} />

      {/* Scroll Progress Indicator */}
      <div
        id="scroll-progress"
        className="fixed top-0 left-0 h-1 bg-primary z-[60] transition-transform duration-150 origin-left pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})`, width: '100%' }}
        aria-hidden="true"
      />

      {/* Smooth Page Transition Veil */}
      <div
        id="page-transition"
        className={`fixed inset-0 bg-surface z-[70] pointer-events-none transition-opacity duration-200 ${
          transitioning ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />
    </div>
  );
}
