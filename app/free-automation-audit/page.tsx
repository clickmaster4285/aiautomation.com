import type { Metadata } from 'next';
import ContactPage from '@/components/contact/pageContact';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import ConceptProjects from '@/components/projects/ConceptProjects';
import { PROJECT_SLUGS } from '@/content/projects/data';
import { PageJsonLd } from '@/components/seo/PageJsonLd';

export const metadata: Metadata = withSocialDefaults({
  title: 'Schedule Your Free Automation Audit | Clickmasters',
  description: 'Book a free automation audit. We map one workflow, show where the hours go, and tell you honestly whether automation, and Clickmasters, is the right fit.',
  alternates: {
    canonical: canonicalUrl('/free-automation-audit'),
  },
});

// What the audit is, so this page is not a copy of /contact. Every point repeats what the site
// already promises elsewhere (30 minutes, one workflow, no obligation, scoped proposal, no fixed prices).
const AUDIT_POINTS = [
  {
    title: 'A 30-minute call, no obligation',
    body: 'One conversation with the people who would build the automation. You are not signing up for anything.',
  },
  {
    title: 'One workflow, mapped with you',
    body: 'We walk through the steps, the tools you already pay for, the data involved and who decides what, then show where the hours go.',
  },
  {
    title: 'A straight answer',
    body: 'We tell you whether automation is worth it, whether a simpler fix would do, or whether the task is best left as it is.',
  },
  {
    title: 'A scoped proposal if there is a fit',
    body: 'If it makes sense to build, the written proposal sets out scope, platforms, deliverables, usage costs and timeline. We do not publish fixed prices.',
  },
];

export default function FreeAutomationAuditPage() {
  return (
    <>
      <PageJsonLd type="ContactPage" name="Free automation audit" path="/free-automation-audit" description={String(metadata.description)} />
      <ContactPage
        heading={{ lead: 'Book your free', accent: 'automation audit.' }}
        crumb={{ label: 'Free automation audit', href: '/free-automation-audit' }}
        intro="We map one workflow with you, show where the hours go, and give you a straight answer on whether automation, and Clickmasters, is the right fit."
      >
        <section aria-labelledby="audit-covers" className="border-t border-border bg-secondary py-12 md:py-16">
          <div className="mx-auto w-full max-w-[84vw] px-6">
            <p className="eyebrow mb-3 text-xs text-brand md:text-sm">What to expect</p>
            <h2 id="audit-covers" className="mb-8 text-2xl font-semibold md:text-3xl">
              What the free automation audit covers
            </h2>
            <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {AUDIT_POINTS.map((p, i) => (
                <li key={p.title} className="border border-border bg-paper p-5">
                  <span className="text-sm text-brand">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 mb-2 text-lg font-semibold">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.body}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-3xl text-sm text-muted-foreground">
              To get the most from the call, bring a rough description of the task, how often it happens and which tools it touches.
            </p>
          </div>
        </section>
        <ConceptProjects slugs={PROJECT_SLUGS} />
      </ContactPage>
    </>
  );
}
