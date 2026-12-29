import type { Metadata } from 'next';
import ConceptProjects from '@/components/projects/ConceptProjects';
import { PROJECT_SLUGS } from '@/content/projects/data';
import Link from 'next/link';

import AboutSubPage from '@/components/about/AboutSubPage';
import { PageJsonLd } from '@/components/seo/PageJsonLd';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import { STEPS } from '@/content/about';

const path = '/about/our-process';
const title = 'Our AI Automation Development Process | Clickmasters';
const description =
  'The six steps Clickmasters follows on every AI automation project, from discovery and mapping to testing and monitoring. You approve the plan first.';

export const metadata: Metadata = withSocialDefaults({
  title,
  description,
  alternates: { canonical: canonicalUrl(path) },
  openGraph: { title, description, url: canonicalUrl(path), type: 'website' },
});

const link = 'text-brand underline underline-offset-2 hover:text-ink transition-colors';
const darkLink = 'text-white underline underline-offset-2 decoration-brand hover:text-brand transition-colors';

export default function OurProcessPage() {
  return (
    <>
      <PageJsonLd name="Our Development Process" path={path} description={description} parent={{ name: 'About', path: '/about' }} />
      <AboutSubPage
        path={path}
        eyebrow="Our Development Process"
        title="From audit to"
        titleAccent="production."
        intro="Every project follows the same six steps, whether it is one workflow or work across several departments. You approve the plan before anything is built, and you end with a tested system, its documentation and the access to run it."
        formProduct="AI automation (our process page)"
        proof={<ConceptProjects slugs={PROJECT_SLUGS} />}
        sections={[
          {
            kind: 'steps',
            id: 'steps',
            eyebrow: 'The Six Steps',
            heading: 'What happens at each step.',
            steps: STEPS,
          },
          {
            kind: 'prose',
            id: 'before-work-starts',
            eyebrow: 'Before Work Starts',
            heading: 'Agreed in writing, approved by you.',
            paragraphs: [
              'What is included in a project, any support after launch and who looks after the system are set out in writing before work starts.',
              'The plan from step two is yours to approve. Nothing is built until you have seen which tasks will be automated, where AI is used and where a person stays in the loop.',
              <>
                The easiest way to start is the{' '}
                <Link href="/free-automation-audit" className={link}>free automation audit</Link>: we review your current processes and tools and tell you which tasks are worth automating first and which are not. There is no obligation to proceed.
              </>,
            ],
          },
          {
            kind: 'prose',
            id: 'after-launch',
            eyebrow: 'After Launch',
            heading: 'A system you can run without us.',
            paragraphs: [
              <>
                At deployment we hand over the documentation, the accounts and the access. The workflows, custom code and integrations we build are yours; the platforms they run on are used under each provider’s terms. Read{' '}
                <Link href="/about/our-approach#what-you-own" className={darkLink}>what “you own it” means</Link>.
              </>,
              <>
                To see the steps applied to a real build, browse our{' '}
                <Link href="/case-studies" className={darkLink}>case studies</Link>.
              </>,
            ],
          },
        ]}
      />
    </>
  );
}
