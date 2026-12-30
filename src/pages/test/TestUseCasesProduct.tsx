// /test/use-cases, /test/use-cases/marketing, /test/use-cases/market-intelligence, /test/product
import TestLayout, { T } from './TestLayout';
import {
  Actions, Body, Card, CardRow, DataTable, Panel, PageHero, PrimaryAction, SecondaryAction, Section, Steps,
} from './ui';

export function TestUseCases() {
  return (
    <TestLayout title="Use cases | Aurora Carbon">
      <Panel>
        <PageHero
          title="Where corporate emissions data meets the work you already do."
          lede="Whether you're reaching new customers, researching a market or developing a product, Aurora helps bring corporate climate information into your existing systems."
        />
        <CardRow>
          <Card title="Marketing automation" link={{ label: 'See the workflow', to: T('/use-cases/marketing') }}>
            Build more relevant campaigns using emissions context from your target accounts.
          </Card>
          <Card title="Market intelligence" link={{ label: 'Explore market intelligence', to: T('/use-cases/market-intelligence') }}>
            Add emissions fields to your company and market research.
          </Card>
          <Card title="Custom applications" link={{ label: 'Read the docs', to: '/docs' }}>
            Integrate corporate climate profiles into your own tools through the Aurora API.
          </Card>
        </CardRow>
      </Panel>
    </TestLayout>
  );
}

export function TestMarketing() {
  return (
    <TestLayout
      title="Climate Data for B2B Marketing Automation | Aurora Carbon"
      description="Enrich your CRM and target account lists with corporate emissions data to build more relevant campaigns for decarbonisation technology."
    >
      <Panel>
        <PageHero
          title="Give every decarbonisation campaign more context."
          lede="Selling climate technology starts with understanding the companies that could benefit from it. Aurora adds corporate emissions intelligence to your existing accounts, so your team can develop a more relevant message based on each company's climate profile."
        />

        <Section label="How it works">
          <Steps
            items={[
              { title: 'Bring your existing account list.', body: 'Start with a spreadsheet, CRM or enrichment table containing company domains.' },
              { title: 'Add Aurora.', body: 'Request the emissions profile for each company and map the returned fields into your automation workflow.' },
              {
                title: 'Put the information to use.',
                body: 'Give your sales team more context for account research, tailor campaign messaging and identify questions worth exploring with each prospect.',
              },
            ]}
          />
        </Section>

        <Section title="A practical example: industrial heat pumps">
          <Body>
            A supplier of industrial heat pumps targets food manufacturers. The team has a table of companies, domains, sectors and contacts. It adds an Aurora lookup to the table and uses the returned Scope 1 emissions field to inform its outreach about process heat.
          </Body>
          <p className="text-[12px] italic text-gray-400 mb-5">Illustrative account, not an actual customer.</p>
          <DataTable
            head={['Account field', 'Example result']}
            rows={[
              ['Company', 'Foodworks Manufacturing (fictional)'],
              ['Domain', 'foodworks.example'],
              ['Industry', 'Food manufacturing'],
              ['Reporting year', '2024'],
              ['Scope 1', '12,000 tCO₂e'],
              ['Scope 2', '4,000 tCO₂e'],
              ['Scope 3', '34,000 tCO₂e'],
              ['Total', '50,000 tCO₂e'],
              ['Data status', 'Reported (illustrative)'],
            ]}
          />
          <Body className="mt-6">
            The workflow passes the reporting year and direct emissions context into the company's outreach tool. The resulting message opens with a question that is relevant to the account: <span className="text-gray-900 font-medium">Is production heat part of your emissions reduction plan?</span>
          </Body>
        </Section>

        <Section title="Adapt to the result">
          <DataTable
            head={['When Aurora returns', 'How your workflow can respond']}
            rows={[
              ['A reported Scope 1 figure', 'Refer to the relevant reporting period and ask about direct-emissions plans.'],
              ['An estimated value', 'Use the context to ask a general question about reducing direct emissions.'],
              ['A parent company match', "Refer to the parent company and ask about the individual facility's priorities."],
              ['No result', 'Continue with the company and sector information already in your list.'],
            ]}
          />
        </Section>

        <Section title="Work with the tools you have">
          <Body className="mb-6">
            Connect the Aurora API to your preferred automation workflow, from Clay account enrichment to n8n, Zapier and Make. Your team stays in control of the messaging and the way each campaign is sent.
          </Body>
          <Actions>
            <PrimaryAction to={T('/integrations')}>Explore integrations</PrimaryAction>
            <SecondaryAction to={T('/#sample')}>Try a company lookup</SecondaryAction>
          </Actions>
        </Section>
      </Panel>
    </TestLayout>
  );
}

export function TestMarketIntelligence() {
  return (
    <TestLayout title="Market intelligence | Aurora Carbon">
      <Panel>
        <PageHero
          title="Add emissions intelligence to your company research."
          lede="Revenue, employee numbers and sector information tell you a great deal about a company. Corporate climate profiles add another dimension, helping teams understand how emissions relate to the markets and organisations they're studying."
        />
        <Section title="Bring a new data layer into your analysis" />
        <CardRow>
          <Card title="Market research">Compare the emissions profiles of the companies on your existing research list.</Card>
          <Card title="Account research">Give commercial teams a view of company-level emissions before engaging a prospect.</Card>
          <Card title="Custom analysis">Combine the returned data with your own models, datasets and dashboards.</Card>
        </CardRow>
        <Section>
          <Body className="mb-6">
            The Aurora API makes it possible to retrieve corporate climate profiles by company domain, so you can enrich the information you already work with.
          </Body>
          <Actions>
            <PrimaryAction to={T('/product')}>Explore the API</PrimaryAction>
            <SecondaryAction to={T('/enterprise')}>Discuss a data project</SecondaryAction>
          </Actions>
        </Section>
      </Panel>
    </TestLayout>
  );
}

export function TestProduct() {
  return (
    <TestLayout title="Corporate emissions enrichment API | Aurora Carbon">
      <Panel>
        <PageHero
          title="Corporate emissions intelligence for the software you build."
          lede="Give your applications, dashboards and automation workflows access to corporate climate profiles using Aurora's company-domain enrichment API."
        />
        <Section title="Start with a domain">
          <Body>
            Send a company domain to Aurora and retrieve the available corporate emissions fields. Use the response to enrich the data in your application, CRM, analytics environment or custom workflow.
          </Body>
        </Section>
        <Section title="Build around the information you need">
          <ul className="space-y-3 mb-8">
            {[
              'Scope 1, 2 and 3 emissions, where available',
              'Total corporate emissions',
              'Reporting year and reported or estimated status',
              'Structured response fields for your application',
            ].map((li) => (
              <li key={li} className="flex items-center gap-3">
                <span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                <span className="text-sm text-gray-500">{li}</span>
              </li>
            ))}
          </ul>
          <Actions>
            <PrimaryAction to="/docs">View the developer quick start</PrimaryAction>
            <SecondaryAction to={T('/pricing')}>See pricing</SecondaryAction>
          </Actions>
        </Section>
        <Section title="Need to work with company lists at scale?">
          <Body className="mb-6">Tell us how you're using the data, the volumes you expect and which workflows you want to support.</Body>
          <SecondaryAction to={T('/enterprise')}>Talk to Aurora</SecondaryAction>
        </Section>
      </Panel>
    </TestLayout>
  );
}

