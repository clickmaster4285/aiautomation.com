import type { Metadata } from 'next';
import Link from 'next/link';
import { Hammer, Scale, FileCheck, Plug, Target } from 'lucide-react';

import AboutSubPage from '@/components/about/AboutSubPage';
import ConceptProjects from '@/components/projects/ConceptProjects';
import { PROJECT_SLUGS } from '@/content/projects/data';
import { PageJsonLd } from '@/components/seo/PageJsonLd';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import { COMPANY_FACTS } from '@/lib/company-facts';

const path = '/about/why-clickmasters';
const title = 'Why Choose Clickmasters for AI Automation';
const description =
  'Why businesses choose Clickmasters for AI automation: working systems in your existing tools, honest advice, and documented systems you own.';

export const metadata: Metadata = withSocialDefaults({
  title,
  description,
  alternates: { canonical: canonicalUrl(path) },
  openGraph: { title, description, url: canonicalUrl(path), type: 'website' },
});

const link = 'text-brand underline underline-offset-2 hover:text-ink transition-colors';
const darkLink = 'text-white underline underline-offset-2 decoration-brand hover:text-brand transition-colors';

export default function WhyClickmastersPage() {
  return (
    <>
      <PageJsonLd name="Why Choose Clickmasters" path={path} description={description} parent={{ name: 'About', path: '/about' }} />
      <AboutSubPage
        path={path}
        eyebrow="Why Choose Clickmasters"
        title="Close the gap between strategy"
        titleAccent="and production."
        intro="Many AI initiatives stall in the gap between a strategy and a system in production. We exist to close that gap: to be the partner that actually builds, that tells you the truth about what is worth doing, and that hands you something you own and understand."
        formProduct="AI automation (why Clickmasters page)"
        proof={<ConceptProjects slugs={PROJECT_SLUGS} />}
        sections={[
          {
            kind: 'prose',
            id: 'why-we-exist',
            eyebrow: 'Why We Exist',
            heading: 'Why we exist: systems that keep working after launch.',
            paragraphs: [
              'Too many businesses were sold AI strategy and slide decks that never became working systems, and too many automation projects broke the moment they met real data, real customers and real staff.',
              'So we build the version that works and keeps working: connected to your real tools, tested before launch, documented and handed over to you.',
            ],
          },
          {
            kind: 'cards',
            id: 'what-you-get',
            eyebrow: 'What You Get',
            heading: 'What working with us looks like.',
            columns: 3,
            items: [
              { icon: Hammer, title: 'A working system, not a deck', desc: 'We ship automations that run in production. The value is in a system your team uses, not in a recommendation.' },
              { icon: Scale, title: 'Honest advice on tools', desc: 'We recommend the right platform for your situation, even the cheaper one, even when it means less work for us.' },
              { icon: Target, title: 'Honest advice on scope', desc: 'We start with the tasks that cost your team the most time or cause the most errors, and we tell you when a task is not worth automating.' },
              { icon: Plug, title: 'Built in your tools', desc: 'We build inside the software you already pay for wherever we can, so your team keeps working where it works today.' },
              { icon: FileCheck, title: 'Documented and handed over', desc: 'Transparent, documented systems with no black boxes and no lock-in. Take it in-house at any time.' },
            ],
          },
          {
            kind: 'prose',
            id: 'who-you-work-with',
            eyebrow: 'Who You Work With',
            heading: 'The team behind the work.',
            paragraphs: [
              <>
                Clickmasters AI Automation is the AI automation practice of{' '}
                <a href={COMPANY_FACTS.parentUrl} className={darkLink}>Clickmasters</a>, a {COMPANY_FACTS.agencyType} founded by {COMPANY_FACTS.founder.name} in {COMPANY_FACTS.foundingYear} and based in Pakistan, with {COMPANY_FACTS.projectsDeliveredText}. We work remotely with businesses in the United States and the United Kingdom, as well as in Pakistan.
              </>,
              <>
                Read more <Link href="/about" className={darkLink}>about Clickmasters and our founder</Link>, how we work in{' '}
                <Link href="/about/our-approach" className={darkLink}>our approach</Link> and{' '}
                <Link href="/about/our-process" className={darkLink}>our development process</Link>, or see a{' '}
                <Link href="/case-studies" className={darkLink}>documented build</Link>.
              </>,
            ],
          },
          {
            kind: 'prose',
            id: 'next-step',
            eyebrow: 'Next Step',
            heading: 'See it on one of your workflows.',
            paragraphs: [
              <>
                The quickest way to judge us is on your own work. In the{' '}
                <Link href="/free-automation-audit" className={link}>free automation audit</Link> we map one workflow with you and show what is worth automating first. There is no obligation to proceed.
              </>,
            ],
          },
        ]}
      />
    </>
  );
}
