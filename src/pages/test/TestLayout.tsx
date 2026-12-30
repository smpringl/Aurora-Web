// Layout for /test copy-preview pages: v02 navigation + footer, preview badge, noindex.
import { ReactNode, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import RequestAccessModal from '@/components/RequestAccessModal';
import { CONTACT_EMAIL } from './ui';

export const T = (path = '') => `/test${path}`;

const NAV = [
  { label: 'Product', to: T('/product') },
  { label: 'Use cases', to: T('/use-cases') },
  { label: 'Integrations', to: T('/integrations') },
  { label: 'Research', to: T('/research') },
  { label: 'Pricing', to: T('/pricing') },
  { label: 'Docs', to: '/docs' },
  { label: 'About', to: T('/about') },
];

function TestHeader() {
  const [open, setOpen] = useState(false);
  const linkCls = 'text-sm font-medium text-white hover:text-gray-300 transition-colors';
  return (
    <header className="w-full fixed top-0 z-50 px-4 md:px-8 pt-4 before:absolute before:inset-x-0 before:top-0 before:h-4 before:bg-[hsl(34,25%,97%)] before:z-10">
      <div className="max-w-[1200px] mx-auto px-6 bg-black/95 backdrop-blur-sm rounded-2xl">
        <div className="flex justify-between items-center h-[72px] relative">
          <Link to={T()} className="flex items-center">
            <img src="/aurora-logo-white.png" alt="Aurora" className="h-6 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center space-x-6 absolute left-1/2 -translate-x-1/2">
            {NAV.map((n) => (
              <Link key={n.label} to={n.to} className={linkCls}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-3">
            <Button variant="ghost" className="font-medium text-white hover:text-gray-300 hover:bg-transparent" asChild>
              <Link to="/auth?mode=signin">Log in</Link>
            </Button>
            <Button
              className="font-medium rounded-full px-6 bg-black text-white border border-gray-600 hover:border-gray-400 hover:bg-gray-900"
              asChild
            >
              <Link to={T('/pricing')}>
                Try Aurora <ArrowUpRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>

          <button className="lg:hidden p-2 text-gray-300 hover:text-white" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden py-4 border-t border-gray-700">
            <nav className="flex flex-col space-y-3">
              {NAV.map((n) => (
                <Link key={n.label} to={n.to} className={`${linkCls} py-2`} onClick={() => setOpen(false)}>
                  {n.label}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-700">
                <Button variant="ghost" className="w-full justify-start font-medium text-gray-300 hover:text-white hover:bg-transparent" asChild>
                  <Link to="/auth?mode=signin" onClick={() => setOpen(false)}>Log in</Link>
                </Button>
                <Button className="w-full font-medium rounded-full bg-white text-black hover:bg-gray-100" asChild>
                  <Link to={T('/pricing')} onClick={() => setOpen(false)}>Try Aurora</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

const FOOTER_COLS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Enrichment API', to: T('/product') },
      { label: 'Company lookup', to: T('/#sample') },
      { label: 'Pricing', to: T('/pricing') },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Marketing automation', to: T('/use-cases/marketing') },
      { label: 'Market intelligence', to: T('/use-cases/market-intelligence') },
      { label: 'Custom applications', to: T('/product') },
      { label: 'Enterprise', to: T('/enterprise') },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'API documentation', to: '/docs' },
      { label: 'Integrations', to: T('/integrations') },
      { label: 'Original research', to: T('/research') },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Aurora', to: T('/about') },
      { label: 'Contact', to: T('/contact') },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Try Aurora', to: T('/pricing') },
      { label: 'Log in', to: '/auth?mode=signin' },
    ],
  },
];

function TestFooter() {
  return (
    <footer className="px-4 md:px-8 pb-8">
      <div className="max-w-[1200px] mx-auto bg-black text-white rounded-2xl py-14 px-8 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2 md:col-span-1">
            <img src="/aurora-logo-white.png" alt="Aurora" className="h-8 w-auto mb-4" />
            <p className="text-gray-400 text-sm leading-relaxed">
              Aurora Carbon makes corporate emissions intelligence accessible to the businesses and software helping companies decarbonise.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="block text-gray-400 hover:text-white text-sm mt-4">
              {CONTACT_EMAIL}
            </a>
          </div>
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium uppercase tracking-[0.06em] text-white mb-4">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-gray-400 hover:text-white transition-colors text-sm">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-gray-500 mb-4 md:mb-0">&copy; {new Date().getFullYear()} Aurora Carbon. All rights reserved.</p>
          <div className="flex space-x-6 text-xs">
            <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** Floating badge so nobody mistakes a preview for the live page. */
function PreviewBadge({ livePath }: { livePath?: string }) {
  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-3 bg-black text-white rounded-full pl-3 pr-4 py-2 text-[12px] shadow-lg">
      <span className="rounded-full px-2 py-0.5 text-black font-semibold" style={{ backgroundColor: '#B3FD00' }}>
        TEST
      </span>
      <span className="text-gray-300">Copy deck v02 preview</span>
      {livePath && (
        <Link to={livePath} className="underline text-white">
          View current page
        </Link>
      )}
    </div>
  );
}

export default function TestLayout({
  title,
  description,
  livePath,
  children,
}: {
  title: string;
  description?: string;
  /** Path of the current (live) equivalent, if one exists. */
  livePath?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    let desc: HTMLMetaElement | null = null;
    if (description) {
      desc = document.createElement('meta');
      desc.name = 'description';
      desc.content = description;
      document.head.appendChild(desc);
    }
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      robots.remove();
      desc?.remove();
    };
  }, [title, description]);

  return (
    <div className="min-h-screen">
      <TestHeader />
      <main className="pt-28 pb-20 px-4 md:px-8">{children}</main>
      <TestFooter />
      <PreviewBadge livePath={livePath} />
    </div>
  );
}

/** Opens the existing Request Access modal (same flow as the live pricing page). */
export function useRequestAccess() {
  const [open, setOpen] = useState(false);
  const [tier, setTier] = useState<'starter' | 'growth' | 'enterprise'>('starter');
  const modal = <RequestAccessModal open={open} onClose={() => setOpen(false)} defaultTier={tier} />;
  const openModal = (t: 'starter' | 'growth' | 'enterprise' = 'starter') => {
    setTier(t);
    setOpen(true);
  };
  return { modal, openModal };
}
