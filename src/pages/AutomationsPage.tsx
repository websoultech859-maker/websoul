import { Reveal } from '../motion';
import {
  AUTOMATIONS,
  AutomationCard,
  BOOKING_URL,
  CaseStudyShell,
  CtaRow,
  Pill,
  Accent,
  Section,
  SectionHeading,
  TrustChecks,
  heading,
} from '../components/caseStudy/CaseStudyKit';

// Cards are plain links; the app's global link handler routes them client-side.
export function AutomationsPage() {
  return (
    <CaseStudyShell>
      {/* Page Hero Header */}
      <header className="pt-28 sm:pt-36 pb-8 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <Reveal className="mx-auto max-w-4xl text-center">
            <Pill dot>Automation &amp; AI Solutions</Pill>
            <h1 className="mt-6 text-[2.6rem] sm:text-6xl lg:text-[4.1rem] font-bold tracking-[-0.03em] leading-[1.04] text-[#0B192C] dark:text-white" style={heading}>
              Automations that <Accent>keep work moving.</Accent>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-8 text-[#475569] dark:text-slate-400">
              Explore autonomous AI pipelines and workflow integrations built to connect your tools,
              eliminate manual bottlenecks, and execute operations reliably without human intervention.
            </p>
            <div className="mt-9">
              <CtaRow
                center
                primary={{ label: 'Book a free call', href: BOOKING_URL, external: true }}
                secondary={{ label: 'Explore automations', href: '#automation-list' }}
              />
            </div>
            <div className="mt-8">
              <TrustChecks center items={['Tested end-to-end', 'Dashboards included', 'Connects to your existing tools']} />
            </div>
          </Reveal>
        </div>
      </header>

      {/* Workflow & Data Automations Grid */}
      <Section id="automation-list" labelledBy="automations-heading">
        <SectionHeading id="automations-heading" pill="Integration Pipelines" title="Workflow &" accent="Data Automations" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {AUTOMATIONS.map((item) => (
            <Reveal key={item.key}>
              <AutomationCard item={item} />
            </Reveal>
          ))}
        </div>
      </Section>
    </CaseStudyShell>
  );
}
