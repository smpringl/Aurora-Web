// Shared building blocks for the /test copy-preview pages (copy deck v02).
// Mirrors the styling used on the live pages so only the copy differs.
import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export const ACCENT = '#B3FD00';
export const CONTACT_EMAIL = 'hi@auroracarbon.com';

// Final report PDF is not in the repo yet. Drop the approved file at
// public/research/recapture-fortune-500-ghg-emissions-report-2021.pdf and set this path.
export const REPORT_PDF: string | null = null;

const primaryCls = 'bg-black text-white hover:bg-gray-800 rounded-full px-7 py-2.5 h-auto text-sm font-medium';
const secondaryCls =
  'border-gray-300 text-gray-600 hover:text-black hover:border-black rounded-full px-7 py-2.5 h-auto text-sm font-medium bg-white';

type ActionProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  arrow?: boolean;
  disabled?: boolean;
};

function ActionInner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      {children}
      {arrow && <ArrowRight className="w-4 h-4 ml-2" />}
    </>
  );
}

function Action({ variant, to, href, onClick, children, arrow, disabled }: ActionProps & { variant: 'primary' | 'secondary' }) {
  const cls = variant === 'primary' ? primaryCls : secondaryCls;
  const v = variant === 'primary' ? undefined : 'outline';
  if (to && !disabled) {
    return (
      <Button variant={v} className={cls} asChild>
        <Link to={to}>
          <ActionInner arrow={arrow}>{children}</ActionInner>
        </Link>
      </Button>
    );
  }
  if (href && !disabled) {
    const external = href.startsWith('http');
    return (
      <Button variant={v} className={cls} asChild>
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          <ActionInner arrow={arrow}>{children}</ActionInner>
        </a>
      </Button>
    );
  }
  return (
    <Button variant={v} className={cls} onClick={onClick} disabled={disabled}>
      <ActionInner arrow={arrow}>{children}</ActionInner>
    </Button>
  );
}

export const PrimaryAction = (p: ActionProps) => <Action variant="primary" {...p} />;
export const SecondaryAction = (p: ActionProps) => <Action variant="secondary" {...p} />;

export function Actions({ children, center }: { children: ReactNode; center?: boolean }) {
  return <div className={`flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>{children}</div>;
}

/** Grey-gapped rounded container used by every marketing page. */
export function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-[1080px] mx-auto flex flex-col gap-px bg-gray-200 border border-gray-200 rounded-2xl overflow-hidden">
      {children}
    </div>
  );
}

export function PageHero({ title, lede, meta, children }: { title: ReactNode; lede?: ReactNode; meta?: ReactNode; children?: ReactNode }) {
  return (
    <div className="bg-white px-8 md:px-16 py-16 md:py-24 text-center">
      {meta && <p className="text-[13px] font-medium text-gray-500 mb-4">{meta}</p>}
      <h1 className="text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.1] tracking-[-0.03em] mb-6 text-gray-900 max-w-4xl mx-auto">
        {title}
      </h1>
      {lede && <p className="text-lg md:text-xl text-gray-400 font-normal mb-10 max-w-2xl mx-auto leading-relaxed">{lede}</p>}
      {children}
    </div>
  );
}

export function Section({ label, title, children, id }: { label?: string; title?: ReactNode; children?: ReactNode; id?: string }) {
  return (
    <div className="bg-white p-8 md:p-10" id={id}>
      {label && <div className="section-label mb-5">{label}</div>}
      {title && (
        <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] leading-[1.2] mb-4 text-gray-900 max-w-3xl">{title}</h2>
      )}
      {children}
    </div>
  );
}

export function Body({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-sm text-gray-500 leading-relaxed max-w-2xl mb-4 ${className}`}>{children}</p>;
}

export function Card({ title, children, link }: { title: string; children: ReactNode; link?: { label: string; to: string } }) {
  return (
    <div className="bg-white p-8 flex flex-col">
      <h3 className="text-lg font-semibold tracking-[-0.01em] mb-2 text-gray-900">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed flex-1">{children}</p>
      {link && (
        <Link to={link.to} className="mt-5 text-sm font-medium text-gray-900 inline-flex items-center gap-1 hover:underline">
          {link.label} <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
}

export function CardRow({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 | 4 }) {
  const c = cols === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : cols === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3';
  return <div className={`grid ${c} gap-px`}>{children}</div>;
}

export function ClosingCta({ title, body, children }: { title?: string; body?: string; children: ReactNode }) {
  return (
    <div className="bg-white px-8 md:px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        {title && <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] leading-[1.2] text-gray-900 mb-2">{title}</h2>}
        {body && <p className="text-sm text-gray-500">{body}</p>}
      </div>
      <div className="flex gap-3 shrink-0">{children}</div>
    </div>
  );
}

export function DataTable({ head, rows }: { head: [string, string]; rows: [ReactNode, ReactNode][] }) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden max-w-2xl">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            {head.map((h) => (
              <th key={h} className="text-left font-medium text-gray-900 px-4 py-3 border-b border-gray-200">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b], i) => (
            <tr key={i} className={i < rows.length - 1 ? 'border-b border-gray-100' : ''}>
              <td className="px-4 py-3 text-gray-500 align-top">{a}</td>
              <td className="px-4 py-3 text-gray-900 align-top">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Steps({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className={`grid ${items.length === 4 ? 'md:grid-cols-4' : items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-6 mt-6`}>
      {items.map((s, i) => (
        <div key={s.title} className="flex items-start gap-4">
          <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-semibold text-gray-900">{i + 1}</span>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-1">{s.title}</h4>
            <p className="text-sm text-gray-500 leading-relaxed">{s.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FlowDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 my-5">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-gray-900 border border-gray-200 bg-gray-50 rounded-full px-3.5 py-1.5">{s}</span>
          {i < steps.length - 1 && <ArrowRight className="w-4 h-4 text-gray-400" />}
        </div>
      ))}
    </div>
  );
}

export function Illustrative({ children }: { children: ReactNode }) {
  return <p className="text-[12px] italic text-gray-400 mt-3">{children}</p>;
}
