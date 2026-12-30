// /test/enterprise and /test/contact
import TestLayout, { useRequestAccess } from './TestLayout';
import { Body, CONTACT_EMAIL, Panel, PageHero, PrimaryAction, SecondaryAction, Section, Actions } from './ui';

export function TestEnterprise() {
  // Reuses the existing Request Access form (enterprise tier) rather than a new form backend.
  const { modal, openModal } = useRequestAccess();
  return (
    <TestLayout title="Enterprise | Aurora Carbon">
      <Panel>
        <PageHero
          title="Corporate emissions data for projects at scale."
          lede="Working with a large account list, developing a data product or exploring a custom application? Talk to us about how Aurora can support your requirements."
        />
        <Section title="Tell us what you're building">
          <ul className="space-y-3 mb-8">
            {[
              'Bulk company enrichment across existing account lists',
              'Climate information for commercial and analytical applications',
              'Custom dataset and licensing requirements',
              'API integration and volume requirements',
            ].map((li) => (
              <li key={li} className="flex items-center gap-3">
                <span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0" />
                <span className="text-sm text-gray-500">{li}</span>
              </li>
            ))}
          </ul>
          <Actions>
            <PrimaryAction onClick={() => openModal('enterprise')}>Discuss your project</PrimaryAction>
            <SecondaryAction href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</SecondaryAction>
          </Actions>
        </Section>
      </Panel>
      {modal}
    </TestLayout>
  );
}

export function TestContact() {
  return (
    <TestLayout title="Contact | Aurora Carbon">
      <Panel>
        <PageHero title="Let's talk about what you're building." lede="Have a question about the API, an integration or a commercial use case? Get in touch with our team.">
          <Actions center>
            <PrimaryAction href={`mailto:${CONTACT_EMAIL}`}>Send enquiry</PrimaryAction>
            <SecondaryAction to="/docs">Explore API documentation</SecondaryAction>
          </Actions>
        </PageHero>
        <Section>
          <Body>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-gray-900 underline">{CONTACT_EMAIL}</a> · 64 Fulton Street, London, United Kingdom
          </Body>
        </Section>
      </Panel>
    </TestLayout>
  );
}
