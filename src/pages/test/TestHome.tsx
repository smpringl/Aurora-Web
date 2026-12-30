// /test — Homepage with copy deck v02. Layout, carousel and sample data reused from pages/Index.tsx.
import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import TestLayout, { T } from './TestLayout';
import {
  ACCENT, Actions, Body, Card, CardRow, ClosingCta, Illustrative, Panel, PageHero, PrimaryAction, SecondaryAction, Section, Steps,
} from './ui';

// Same sample records as the live homepage (reported data from the Aurora DB).
const COMPANIES = [
  { name: 'Google', domain: 'google.com', logo: '/logos/google.png', total: 11523600, s1: 73100, s2: 3059100, s2_basis: 'market-based', s3: 8400000 },
  { name: 'Microsoft', domain: 'microsoft.com', logo: '/logos/microsoft.png', total: 29800000, s1: 289000, s2: 521000, s2_basis: 'market-based', s3: 28829000 },
  { name: 'Starbucks', domain: 'starbucks.com', logo: '/logos/starbucks.png', total: 13254841, s1: 395666, s2: 319058, s2_basis: 'market-based', s3: 12540117 },
  { name: "McDonald's", domain: 'mcdonalds.com', logo: '/logos/mcdonalds.png', total: 60457705, s1: 94233, s2: 118334, s2_basis: 'market-based', s3: 60245138 },
  { name: 'Apple', domain: 'apple.com', logo: '/logos/apple.png', total: 15279000, s1: 55200, s2: 3300, s2_basis: 'market-based', s3: 15106833 },
  { name: 'Walmart', domain: 'walmart.com', logo: '/logos/walmart.png', total: 652210000, s1: 9030000, s2: 6610000, s2_basis: 'market-based', s3: 636570000 },
  { name: 'Meta', domain: 'meta.com', logo: '/logos/meta.png', total: 8200595, s1: 47468, s2: 1358, s2_basis: 'market-based', s3: 8151769 },
  { name: 'Toyota', domain: 'toyota.com', logo: '/logos/toyota.png', total: 592890000, s1: 2560000, s2: 2870000, s2_basis: 'market-based', s3: 587460000 },
  { name: 'Nike', domain: 'nike.com', logo: '/logos/nike.png', total: 8266474, s1: 57390, s2: 12120, s2_basis: 'market-based', s3: 8196965 },
];

function useAnimatedValue(target: number, duration = 800) {
  const [display, setDisplay] = useState(target);
  const fromRef = useRef(target);
  const frameRef = useRef<number>(0);
  useEffect(() => {
    const from = fromRef.current;
    if (from === target) return;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(from + (target - from) * eased));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
      else {
        setDisplay(target);
        fromRef.current = target;
      }
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [target, duration]);
  return display;
}

function formatCompact(n: number): string {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toLocaleString();
}

function ScopeBar({ label, value, maxValue }: { label: string; value: number; maxValue: number }) {
  const animatedVal = useAnimatedValue(value);
  const pct = maxValue > 0 ? (value / maxValue) * 100 : 0;
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[12px] font-medium text-gray-500">{label}</span>
        <span className="text-[13px] font-mono font-semibold text-gray-900 tabular-nums">
          {formatCompact(animatedVal)} <span className="text-[10px] font-normal text-gray-400">tCO₂e</span>
        </span>
      </div>
      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700 ease-out bg-gray-900" style={{ width: `${Math.max(pct, 1.5)}%` }} />
      </div>
    </div>
  );
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
}

function SampleSelector() {
  const TILE = 96;
  const TILE_GAP = 14;
  const STRIDE = TILE + TILE_GAP;
  const VISIBLE = 5;
  const VIEWPORT = VISIBLE * TILE + (VISIBLE - 1) * TILE_GAP;

  const [step, setStep] = useState(COMPANIES.length);
  const [animate, setAnimate] = useState(true);
  const [showJson, setShowJson] = useState(false);
  const [copied, setCopied] = useState(false);
  const cycleRef = useRef<ReturnType<typeof setInterval>>();
  const active = ((step % COMPANIES.length) + COMPANIES.length) % COMPANIES.length;
  const c = COMPANIES[active];
  const animatedTotal = useAnimatedValue(c.total);

  useEffect(() => {
    cycleRef.current = setInterval(() => setStep((p) => p + 1), 5000);
    return () => clearInterval(cycleRef.current);
  }, []);

  useEffect(() => {
    if (step >= 2 * COMPANIES.length || step < COMPANIES.length) {
      const t = setTimeout(() => {
        setAnimate(false);
        setStep((s) => (((s % COMPANIES.length) + COMPANIES.length) % COMPANIES.length) + COMPANIES.length);
        requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
      }, 720);
      return () => clearTimeout(t);
    }
  }, [step]);

  const handleClick = useCallback((idx: number) => {
    clearInterval(cycleRef.current);
    setStep((prev) =>
      [idx, idx + COMPANIES.length, idx + 2 * COMPANIES.length].reduce((a, b) => (Math.abs(b - prev) < Math.abs(a - prev) ? b : a)),
    );
  }, []);

  // Response shape matches the documented POST /v1/ghg/latest contract.
  const json = JSON.stringify(
    {
      status: 'ok',
      company: c.name,
      year: 2024,
      methodology: 'reported',
      total_emissions_tco2e: c.total,
      scope1_emissions_tco2e: c.s1,
      scope2_emissions_tco2e: c.s2,
      scope2_basis: c.s2_basis,
      scope3_emissions_tco2e: c.s3,
    },
    null,
    2,
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div id="sample" className="bg-white p-8 md:p-10">
      <div className="section-label mb-5" style={{ color: '#525252' }}>Sample profile</div>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] leading-[1.2] mb-3 text-gray-900">
        One company domain. A world of climate context.
      </h2>
      <Body className="mb-8">
        Choose a company to see the emissions data Aurora returns. Add the same fields to your CRM, account research or marketing automation using our API.
      </Body>

      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-14">
          <div className="relative flex-shrink-0 overflow-hidden max-w-full" style={{ width: VIEWPORT }}>
            <div
              className="flex"
              style={{
                gap: TILE_GAP,
                transform: `translateX(${(VIEWPORT - TILE) / 2 - step * STRIDE}px)`,
                transition: animate ? 'transform 700ms cubic-bezier(0.25, 0.1, 0.25, 1)' : 'none',
              }}
            >
              {[...COMPANIES, ...COMPANIES, ...COMPANIES].map((co, i) => {
                const isActive = i === step;
                return (
                  <button
                    key={i}
                    onClick={() => handleClick(i % COMPANIES.length)}
                    aria-label={co.name}
                    className={`flex-shrink-0 border rounded-lg flex flex-col items-center justify-center gap-1.5 transition-colors duration-500 ${
                      isActive ? 'bg-gray-50 border-gray-300' : 'bg-white border-gray-200 hover:bg-gray-50'
                    }`}
                    style={{ width: TILE, height: TILE }}
                  >
                    <img
                      src={co.logo}
                      alt=""
                      className="w-9 h-9 object-contain transition-all duration-500"
                      style={{ filter: isActive ? 'none' : 'grayscale(100%)', opacity: isActive ? 1 : 0.55 }}
                    />
                    <span className="text-[10px] font-medium tracking-tight leading-tight" style={{ color: isActive ? '#111827' : '#9ca3af' }}>
                      {co.name}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0" style={{ width: TILE, background: 'linear-gradient(to right, #fff, rgba(255,255,255,0))' }} />
            <div className="pointer-events-none absolute inset-y-0 right-0" style={{ width: TILE, background: 'linear-gradient(to left, #fff, rgba(255,255,255,0))' }} />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.08em] border border-gray-300 rounded-full px-3 py-1 text-gray-900">
                Sample profile
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-gray-500">Reporting year</span>
                <span className="text-[11px] font-mono text-black">2024</span>
                <span className="text-[10px] font-medium uppercase tracking-[0.06em] rounded-full px-2.5 py-0.5 text-black" style={{ backgroundColor: ACCENT }}>
                  Reported
                </span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold tracking-[-0.01em] text-gray-900 mb-1">
                {c.name} <span className="text-[13px] font-normal text-gray-400">{c.domain}</span>
              </h3>
              <div className="flex items-baseline gap-2">
                <span className="text-[28px] font-semibold font-mono tracking-[-0.02em] text-gray-900 tabular-nums">{formatCompact(animatedTotal)}</span>
                <span className="text-[12px] text-gray-400">Total emissions, tCO₂e</span>
              </div>
            </div>

            <div className="space-y-4">
              <ScopeBar label="Scope 1: Direct" value={c.s1} maxValue={c.total} />
              <ScopeBar label={`Scope 2: Purchased energy (${c.s2_basis})`} value={c.s2} maxValue={c.total} />
              <ScopeBar label="Scope 3: Value chain" value={c.s3} maxValue={c.total} />
            </div>

            <p className="text-[11px] text-gray-400 mt-4">Sample profile · Emissions in tonnes of CO₂ equivalent (tCO₂e)</p>

            {showJson && (
              <div className="mt-4 relative">
                <pre className="text-[11px] font-mono text-gray-600 bg-gray-50 border border-gray-200 rounded-md p-4 overflow-x-auto">
                  <span className="text-gray-400">POST /v1/ghg/latest</span>
                  {'\n'}
                  {json}
                </pre>
                <button onClick={copy} className="absolute top-2 right-2 inline-flex items-center gap-1 text-[11px] text-gray-600 bg-white border border-gray-200 rounded px-2 py-1 hover:text-black">
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Response copied' : 'Copy API response'}
                </button>
              </div>
            )}

            <div className="mt-5">
              <Actions>
                <SecondaryAction onClick={() => setShowJson((v) => !v)}>{showJson ? 'Hide API response' : 'View API response'}</SecondaryAction>
                <SecondaryAction to="/docs">Read the API docs</SecondaryAction>
              </Actions>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmailCard({ tag, subject, body, highlight }: { tag: string; subject: string; body: string; highlight?: boolean }) {
  return (
    <div className={`rounded-xl border p-5 ${highlight ? 'border-gray-900' : 'border-gray-200'}`}>
      <div className="flex items-center gap-2 mb-3">
        <span
          className={`text-[10px] font-medium uppercase tracking-[0.06em] rounded-full px-2.5 py-0.5 ${highlight ? 'text-black' : 'text-gray-600 bg-gray-100'}`}
          style={highlight ? { backgroundColor: ACCENT } : undefined}
        >
          {tag}
        </span>
      </div>
      <p className="text-[13px] text-gray-900 font-medium mb-2">Subject: {subject}</p>
      <p className="text-sm text-gray-500 leading-relaxed">{body}</p>
    </div>
  );
}

export default function TestHome() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => scrollToId(hash.slice(1)), 150);
      return () => clearTimeout(t);
    }
  }, [hash]);

  const baseFields = ['Company domain', 'Industry', 'Revenue', 'Employee count'];
  const addedFields = ['Scope 1, 2 and 3 emissions', 'Reporting year', 'Reported or estimated status'];

  return (
    <TestLayout title="Aurora Carbon | Corporate emissions enrichment API" livePath="/">
      <Panel>
        {/* HERO */}
        <PageHero
          title="Turn corporate emissions data into better sales conversations."
          lede="Aurora enriches your existing company and prospect data with emissions intelligence across more than 12 million corporate climate profiles. Give your sales and marketing teams the context to explain how your technology can help each customer decarbonise."
        >
          <Actions center>
            <PrimaryAction onClick={() => scrollToId('sample')}>Try a company lookup</PrimaryAction>
            <SecondaryAction to="/docs">Explore the API</SecondaryAction>
          </Actions>
        </PageHero>

        {/* SELECTOR */}
        <SampleSelector />

        {/* COVERAGE (static figures, no zero-state counters) */}
        <div className="grid md:grid-cols-3 gap-px">
          {[
            ['12M+', 'Corporate climate profiles'],
            ['129M+', 'Data points'],
            ['Daily', 'Data refresh'],
          ].map(([v, l]) => (
            <div key={l} className="bg-white p-8 text-center">
              <div className="text-[32px] font-semibold font-mono text-black tracking-[-0.02em]">{v}</div>
              <span className="text-[13px] font-medium text-gray-500 uppercase tracking-[0.05em]">{l}</span>
            </div>
          ))}
        </div>

        {/* COMMERCIAL USE CASE */}
        <Section label="How it works" title="Your account list tells you who to contact. Aurora helps you decide what to say.">
          <Body>
            Imagine you sell industrial heat pumps to food manufacturers. Your marketing team already has a list of target companies, their domains and the right contacts. By adding emissions data, you can approach each account with a more relevant question about its decarbonisation plans.
          </Body>
          <Steps
            items={[
              { title: 'Start with your accounts', body: 'Use the company domains in your CRM or marketing automation tool.' },
              { title: 'Enrich them with Aurora', body: 'Retrieve available emissions data, reporting year and scope information for the company.' },
              { title: 'Build a more relevant campaign', body: 'Use the emissions context to inform your outreach, account research and sales conversations.' },
            ]}
          />
        </Section>

        {/* BEFORE / AFTER */}
        <Section label="Worked example" title="The difference one additional data layer makes">
          <p className="text-[13px] italic text-gray-400 mb-6">Illustrative example: a heat-pump supplier contacting a food manufacturer.</p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="border border-gray-200 rounded-xl p-5">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Your existing record</h4>
              <ul className="space-y-2">
                {baseFields.map((f) => (
                  <li key={f} className="text-sm text-gray-500">{f}</li>
                ))}
              </ul>
            </div>
            <div className="border border-gray-900 rounded-xl p-5">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Enriched with Aurora</h4>
              <ul className="space-y-2">
                {baseFields.map((f) => (
                  <li key={f} className="text-sm text-gray-500">{f}</li>
                ))}
                {addedFields.map((f) => (
                  <li key={f} className="text-sm text-gray-900 font-medium flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: ACCENT, outline: '1px solid #111' }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <EmailCard
              tag="Before"
              subject="Industrial heat pumps for your facilities"
              body="Hi, we supply industrial heat pumps for food manufacturers. Would you be interested in exploring how our technology could help your business reduce energy consumption and emissions?"
            />
            <EmailCard
              tag="With Aurora"
              highlight
              subject="Reducing direct emissions from process heat"
              body="Hi, your 2024 emissions profile includes direct emissions from your operations. Is decarbonising process heat part of your plan? We supply industrial heat pumps for food manufacturers and would be happy to explore where electrification could fit."
            />
          </div>
          <Illustrative>
            The company's reported Scope 1 emissions and reporting year inform the opening question. Your existing automation tool combines the data with your messaging and sends the campaign.
          </Illustrative>
          <div className="mt-6">
            <SecondaryAction to={T('/use-cases/marketing')}>Explore marketing automation</SecondaryAction>
          </div>
        </Section>

        {/* USE CASES */}
        <Section label="Use cases" title="Put emissions data to work across your business" />
        <CardRow>
          <Card title="Sell decarbonisation technology" link={{ label: 'Explore marketing automation', to: T('/use-cases/marketing') }}>
            Add climate context to the companies you're already targeting. Prepare outreach that connects your product to their emissions and the questions that matter.
          </Card>
          <Card title="Research companies and markets" link={{ label: 'Explore market intelligence', to: T('/use-cases/market-intelligence') }}>
            Bring corporate emissions data into your analysis alongside the commercial and industry information you already use.
          </Card>
          <Card title="Build climate intelligence into your product" link={{ label: 'Explore the API', to: T('/product') }}>
            Give your users access to corporate emissions profiles within your own applications, dashboards and workflows.
          </Card>
        </CardRow>

        {/* INTEGRATIONS */}
        <Section label="Integrations" title="Climate data, where your team already works." id="integrations">
          <Body>
            Your account lists, automation and CRM workflows are already in place. Connect Aurora to them and add corporate emissions fields to the records you use every day.
          </Body>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-6">
            {[
              { name: 'Clay', logo: '/clay_gs.png', body: 'Add emissions intelligence to your account enrichment tables.' },
              { name: 'n8n', logo: '/n8n_gs.png', body: 'Bring corporate climate profiles into automated workflows.' },
              { name: 'Zapier', logo: '/zapier_gs.png', body: 'Use emissions data in the processes that connect your business tools.' },
              { name: 'Make', logo: '/make_gs.png', body: 'Add company-level climate data to your automated scenarios.' },
            ].map((i) => (
              <div key={i.name} className="border border-gray-200 rounded-lg p-5">
                <div className="h-10 flex items-center mb-3">
                  <img src={i.logo} alt={i.name} className="max-h-8 max-w-[110px] object-contain" />
                </div>
                <p className="text-[13px] text-gray-500 leading-relaxed">{i.body}</p>
              </div>
            ))}
          </div>
          <Actions>
            <PrimaryAction to={T('/integrations')}>Explore integrations</PrimaryAction>
            <SecondaryAction to="/docs">Build with the API</SecondaryAction>
          </Actions>
        </Section>

        {/* FOUNDERS & RESEARCH */}
        <Section label="Founders and research" title="Built from years of corporate emissions research.">
          <Body>
            Before founding Aurora, Philip-Michael Weiner and Trey Pringle co-founded Recapture and spent three years collecting and studying corporate emissions data. Their work led to the publication of Recapture's inaugural Fortune 500 greenhouse gas emissions report.
          </Body>
          <Body className="mb-6">
            The experience revealed a much bigger opportunity: make corporate emissions information accessible to the businesses and software that can put it to work. That became Aurora Carbon.
          </Body>
          <Actions>
            <SecondaryAction to={T('/about')}>Our story</SecondaryAction>
            <SecondaryAction to={T('/research/fortune-500-emissions')}>Read the original research</SecondaryAction>
          </Actions>
        </Section>

        {/* CLOSING CTA */}
        <ClosingCta title="Start with one company. See where the data takes you." body="Try a company profile, explore the API, then bring emissions intelligence into your own workflow.">
          <PrimaryAction to={T('/pricing')} arrow>Try Aurora</PrimaryAction>
          <SecondaryAction to={T('/pricing')}>See pricing</SecondaryAction>
        </ClosingCta>
      </Panel>
    </TestLayout>
  );
}
