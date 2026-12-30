// /test/about, /test/research, /test/research/fortune-500-emissions — new pages from copy deck v02.
import TestLayout, { T } from './TestLayout';
import { Actions, Body, ClosingCta, Panel, PageHero, PrimaryAction, REPORT_PDF, SecondaryAction, Section } from './ui';

const REPORT_TITLE = '2018–2019 Fortune 500 Companies Greenhouse Gas Emissions';

// Headshots and LinkedIn URLs have not been supplied yet. Fill these in to replace the placeholders.
const FOUNDERS = [
  {
    name: 'Philip-Michael Weiner',
    role: 'Co-founder & Data Science Lead',
    initials: 'PW',
    photo: null as string | null,
    linkedin: null as string | null,
    bio: [
      "Philip-Michael's background spans digital product development, systems design and climate finance. As a co-founder of Recapture, his work included the development of Terra Nova OS, a digital operating system for nature-based projects, and the creation of Recapture's inaugural Fortune 500 emissions publication.",
      'At Aurora, he leads data science and brings his experience designing digital products and climate data models to the challenge of making corporate emissions data commercially useful.',
    ],
  },
  {
    name: 'Trey Pringle',
    role: 'Co-founder',
    initials: 'TP',
    photo: null as string | null,
    linkedin: null as string | null,
    bio: [
      'Trey co-founded Recapture with Philip-Michael and was part of the work that led to the inaugural Fortune 500 emissions report. As co-founder of Aurora, he is building on that research to make corporate emissions information accessible through software and useful to a wider range of businesses.',
    ],
  },
];

function ReportDownload({ label = 'Download report (PDF)', primary }: { label?: string; primary?: boolean }) {
  const Btn = primary ? PrimaryAction : SecondaryAction;
  if (REPORT_PDF) return <Btn href={REPORT_PDF}>{label}</Btn>;
  return (
    <span className="inline-flex flex-col">
      <Btn disabled>{label}</Btn>
      <span className="text-[11px] text-gray-400 mt-1 pl-3">PDF not yet added to the site</span>
    </span>
  );
}

export function TestAbout() {
  return (
    <TestLayout
      title="About Aurora Carbon | Founders and Our Story"
      description="Discover how Philip-Michael Weiner and Trey Pringle turned years of Recapture corporate emissions research into Aurora Carbon's enrichment API."
    >
      <Panel>
        <PageHero
          title="From corporate emissions research to a new commercial opportunity."
          lede="Aurora was founded by Philip-Michael Weiner and Trey Pringle to make corporate emissions data useful to the companies building the technologies that will help businesses decarbonise."
        />

        <Section label="Our story" title="It began at Recapture">
          <Body>
            As co-founders of Recapture, Philip-Michael and Trey spent three years gathering corporate emissions information. They wanted to understand the scale of corporate greenhouse gas emissions and what companies would need to do to reduce them.
          </Body>
          <Body>
            They independently funded and published Recapture's inaugural <em>{REPORT_TITLE}</em> report, bringing reported and estimated emissions together across America's largest companies. A comment letter drawing on that research was subsequently cited in the US Securities and Exchange Commission's 2024 climate disclosure rule.
          </Body>
          <Body>
            The research also revealed an opportunity beyond the original report. Companies developing decarbonisation technologies needed a way to use emissions data in their everyday commercial decisions, and developers needed that information in a format their software could consume.
          </Body>
        </Section>

        <Section title="Turning research into a digital product">
          <Body>
            Aurora was built around a simple starting point: a company domain. By making corporate emissions profiles available through an API, we bring climate intelligence into the systems businesses already use, from account research to marketing automation and custom applications.
          </Body>
          <Body>Our ambition is to help the businesses developing solutions for decarbonisation reach the companies that need them.</Body>
        </Section>

        <Section label="Meet the founders" />
        <div className="grid md:grid-cols-2 gap-px">
          {FOUNDERS.map((f) => (
            <div key={f.name} className="bg-white p-8 md:p-10 flex flex-col">
              <div className="flex items-center gap-4 mb-5">
                {f.photo ? (
                  <img src={f.photo} alt={f.name} className="w-16 h-16 rounded-full object-cover" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gray-100 border border-dashed border-gray-300 flex items-center justify-center text-gray-500 font-semibold" title="Headshot pending">
                    {f.initials}
                  </div>
                )}
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.01em] text-gray-900">{f.name}</h3>
                  <p className="text-[13px] text-gray-500">{f.role}</p>
                </div>
              </div>
              <div className="flex-1">
                {f.bio.map((p) => (
                  <p key={p.slice(0, 20)} className="text-sm text-gray-500 leading-relaxed mb-3">{p}</p>
                ))}
              </div>
              {f.linkedin ? (
                <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-900 hover:underline mt-2">
                  LinkedIn
                </a>
              ) : (
                <span className="text-sm text-gray-400 mt-2">LinkedIn (link pending)</span>
              )}
            </div>
          ))}
        </div>

        <ClosingCta>
          <SecondaryAction to={T('/research')}>Explore our research</SecondaryAction>
          <PrimaryAction to={T('/pricing')} arrow>Try Aurora</PrimaryAction>
        </ClosingCta>
      </Panel>
    </TestLayout>
  );
}

export function TestResearch() {
  return (
    <TestLayout title="Corporate Emissions Research | Aurora Carbon">
      <Panel>
        <PageHero
          title="The research that started it all."
          lede="Aurora grew out of original research into corporate greenhouse gas emissions. Our work at Recapture helped us understand both the scale of the decarbonisation challenge and the opportunity to make corporate climate data more accessible."
        />

        <Section label="Publications" title={REPORT_TITLE}>
          <p className="text-[13px] italic text-gray-400 mb-4">2021 inaugural report · Recapture</p>
          <Body className="mb-6">
            An analysis of reported and estimated greenhouse gas emissions across the 2018 and 2019 Fortune 500 lists. The research examined gaps in corporate emissions reporting and brought together information from public disclosures and emissions inventories to better understand the footprint of America's largest companies.
          </Body>
          <Actions>
            <PrimaryAction to={T('/research/fortune-500-emissions')}>View publication</PrimaryAction>
            <ReportDownload />
          </Actions>
        </Section>

        <Section title="From research to Aurora">
          <Body className="mb-6">
            The experience of gathering and working with corporate emissions information helped inform the creation of Aurora Carbon. Today, our API makes company-level climate information available to developers, analysts and commercial teams.
          </Body>
          <SecondaryAction to={T('/about')}>Meet the founders</SecondaryAction>
        </Section>
      </Panel>
    </TestLayout>
  );
}

export function TestReport() {
  return (
    <TestLayout title={`${REPORT_TITLE} | Aurora Carbon`}>
      <Panel>
        <PageHero
          meta="2021 inaugural report · Recapture · Publicly announced 26 January 2022"
          title={REPORT_TITLE}
          lede="An examination of corporate greenhouse gas emissions across the 2018 and 2019 Fortune 500 lists. By comparing reported and estimated emissions, the report explored the extent to which corporate disclosures captured the climate impact of the largest US companies."
        />

        <Section label="About the publication">
          <Body>
            The publication includes analysis of corporate reporting and accounting practices, reported and estimated emissions, and an appendix setting out the approach taken in the original research.
          </Body>
          <Body>A comment letter drawing on the report was subsequently cited in the SEC's 2024 climate disclosure rule.</Body>
        </Section>

        <Section title="Read the original research">
          <div className="mb-6">
            <ReportDownload label="Download the full report (PDF)" primary />
          </div>
          <Body>
            The work helped lay the foundation for Aurora Carbon and our mission to make emissions intelligence available in a form that businesses and software can use.
          </Body>
        </Section>

        <ClosingCta>
          <SecondaryAction to={T('/about')}>About Aurora</SecondaryAction>
          <PrimaryAction to={T('/product')}>Explore the API</PrimaryAction>
        </ClosingCta>
      </Panel>
    </TestLayout>
  );
}
