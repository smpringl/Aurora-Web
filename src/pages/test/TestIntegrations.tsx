// /test/integrations and /test/integrations/:slug
import { Navigate, useParams } from 'react-router-dom';
import TestLayout, { T } from './TestLayout';
import { Body, Card, CardRow, FlowDiagram, Panel, PageHero, PrimaryAction, SecondaryAction, Section, Actions } from './ui';

type Integration = {
  slug: string;
  name: string;
  logo: string;
  summary: string;
  cta: string;
  title: string;
  lede: string;
  heading: string;
  flow?: string[];
  steps?: string[];
  body?: string;
  actions: { label: string; to: string; primary?: boolean }[];
  note?: string;
};

const INTEGRATIONS: Integration[] = [
  {
    slug: 'clay',
    name: 'Clay',
    logo: '/clay_gs.png',
    summary: 'Enrich account tables with corporate climate profiles.',
    cta: 'Explore Clay',
    title: 'Enrich your Clay tables with corporate emissions data.',
    lede: "You've already built your account list in Clay. Add Aurora's emissions intelligence to those company records and give your campaigns a new layer of context.",
    heading: 'Build your enrichment workflow',
    steps: [
      'Start with a Clay table containing company domains.',
      'Connect Aurora using the available integration or an HTTP request configured from the API docs.',
      'Map the emissions fields you need into additional columns in your table.',
      'Use those columns in your account research, campaign rules or message templates.',
    ],
    // No Clay setup guide exists yet, so per the deck the button falls back to the API docs.
    actions: [
      { label: 'Read the API docs', to: '/docs', primary: true },
      { label: "Explore Aurora's API", to: T('/product') },
    ],
    note: 'For integration-specific credit usage, refer to the current Clay setup and billing instructions.',
  },
  {
    slug: 'n8n',
    name: 'n8n',
    logo: '/n8n_gs.png',
    summary: 'Add a company lookup to your automated data workflows.',
    cta: 'Explore n8n',
    title: 'Add corporate climate profiles to your n8n workflows.',
    lede: "Connect the account and company records you already process in n8n to Aurora's API. Retrieve emissions information, then pass the response into whatever your workflow does next.",
    heading: 'An example workflow',
    flow: ['Company record', 'HTTP Request to Aurora', 'Map emissions fields', 'Update your CRM or database'],
    body: 'Use the API documentation to configure the request and authentication. Map the response fields into the next step, and route missing results separately so your workflow keeps moving.',
    actions: [
      { label: 'Read the API docs', to: '/docs', primary: true },
      { label: 'Try Aurora', to: T('/pricing') },
    ],
  },
  {
    slug: 'zapier',
    name: 'Zapier',
    logo: '/zapier_gs.png',
    summary: 'Bring emissions fields into workflows that connect your favourite business tools.',
    cta: 'Explore Zapier',
    title: 'Bring emissions intelligence into your Zaps.',
    lede: 'When a company enters your marketing or sales workflow, use Aurora to retrieve its climate profile and send the result to the apps you already use.',
    heading: 'An example workflow',
    flow: ['New CRM company', 'API request', 'Map emissions fields', 'Update company record'],
    body: "Configure the request using Aurora's documented endpoint, map the returned fields to your destination app and test the Zap with a sample record.",
    actions: [
      { label: 'Read the API docs', to: '/docs', primary: true },
      { label: 'Try Aurora', to: T('/pricing') },
    ],
  },
  {
    slug: 'make',
    name: 'Make',
    logo: '/make_gs.png',
    summary: 'Include corporate emissions data in your automated scenarios.',
    cta: 'Explore Make',
    title: 'Build climate-aware automation with Make.',
    lede: 'Add an Aurora lookup to your Make scenario and use the returned corporate emissions data in the rest of your business process.',
    heading: 'An example scenario',
    flow: ['Read company domain', 'HTTP request', 'Parse response', 'Route by available result', 'Update destination'],
    body: 'Use the Aurora API reference to configure authentication and map the response into your workflow. From there, choose where the emissions information should go.',
    actions: [
      { label: 'Read the API docs', to: '/docs', primary: true },
      { label: 'Try Aurora', to: T('/pricing') },
    ],
  },
];

export function TestIntegrations() {
  return (
    <TestLayout title="Aurora Integrations | Clay, n8n, Zapier and Make">
      <Panel>
        <PageHero
          title="Connect climate data to the tools that run your business."
          lede="Aurora's API lets you bring company-level emissions information into the workflows you already use to enrich accounts, research prospects and automate business processes."
        />
        <CardRow cols={4}>
          {INTEGRATIONS.map((i) => (
            <div key={i.slug} className="bg-white flex flex-col">
              <div className="px-8 pt-8">
                <img src={i.logo} alt="" className="h-8 max-w-[110px] object-contain" />
              </div>
              <Card title={i.name} link={{ label: i.cta, to: T(`/integrations/${i.slug}`) }}>
                {i.summary}
              </Card>
            </div>
          ))}
        </CardRow>
        <Section title="Building something of your own?">
          <Body className="mb-6">Connect directly to the Aurora API and work with the structured response in your own application.</Body>
          <PrimaryAction to="/docs">Read the API docs</PrimaryAction>
        </Section>
      </Panel>
    </TestLayout>
  );
}

export function TestIntegrationDetail() {
  const { slug } = useParams();
  const i = INTEGRATIONS.find((x) => x.slug === slug);
  if (!i) return <Navigate to={T('/integrations')} replace />;

  return (
    <TestLayout title={`${i.name} | Aurora Integrations`}>
      <Panel>
        <PageHero title={i.title} lede={i.lede}>
          <img src={i.logo} alt={i.name} className="h-10 mx-auto object-contain" />
        </PageHero>
        <Section title={i.heading}>
          {i.steps && (
            <ol className="space-y-3 mb-6 list-decimal pl-5">
              {i.steps.map((s) => (
                <li key={s} className="text-sm text-gray-500 leading-relaxed pl-1">{s}</li>
              ))}
            </ol>
          )}
          {i.flow && <FlowDiagram steps={i.flow} />}
          {i.body && <Body className="mb-6">{i.body}</Body>}
          <Actions>
            {i.actions.map((a) =>
              a.primary ? (
                <PrimaryAction key={a.label} to={a.to}>{a.label}</PrimaryAction>
              ) : (
                <SecondaryAction key={a.label} to={a.to}>{a.label}</SecondaryAction>
              ),
            )}
          </Actions>
          {i.note && <p className="text-[12px] text-gray-400 mt-6">{i.note}</p>}
        </Section>
      </Panel>
    </TestLayout>
  );
}
