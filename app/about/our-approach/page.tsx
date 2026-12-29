import type { Metadata } from 'next';
import ConceptProjects from '@/components/projects/ConceptProjects';
import { PROJECT_SLUGS } from '@/content/projects/data';
import Link from 'next/link';

import AboutSubPage from '@/components/about/AboutSubPage';
import { PageJsonLd } from '@/components/seo/PageJsonLd';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import { APPROACH, OWNERSHIP } from '@/content/about';

const path = '/about/our-approach';
const title = 'Our Approach to AI Automation | Clickmasters';
const description =
  'How Clickmasters approaches AI automation: working systems, honest tool advice, automating only what is worth it, and a system you own.';

export const metadata: Metadata = withSocialDefaults({
  title,
  description,
  alternates: { canonical: canonicalUrl(path) },
  openGraph: { title, description, url: canonicalUrl(path), type: 'website' },
});

const link = 'text-brand underline underline-offset-2 hover:text-ink transition-colors';

export default function OurApproachPage() {
  return (
    <>
      <PageJsonLd name="Our Approach" path={path} description={description} parent={{ name: 'About', path: '/about' }} />
      <AboutSubPage
        path={path}
        eyebrow="Our Approach"
        title="How we think about"
        titleAccent="AI automation."
        intro="Four principles decide what we build, which tools we build it on and what you are left with at the end: a working system, chosen honestly, aimed at the work that matters most, and owned by you."
        formProduct="AI automation (our approach page)"
        proof={<ConceptProjects slugs={PROJECT_SLUGS} />}
        sections={[
          {
            kind: 'cards',
            id: 'principles',
            eyebrow: 'Principles',
            heading: 'Four rules we work by.',
            items: APPROACH,
            columns: 4,
          },
          {
            kind: 'prose',
            id: 'where-ai-fits',
            eyebrow: 'Where AI Fits',
            heading: 'AI for the reading and judgement, people for the decisions.',
            paragraphs: [
              'Most of our projects take a repetitive process, such as answering new enquiries, moving data between systems or processing documents, and automate it in the software you already pay for.',
              'AI handles the steps that need reading or judgement: understanding an email, pulling fields from a document, deciding where a request should go. The decisions that matter stay with your people, and every workflow is mapped with the points where a person approves.',
              <>
                We build on the platform that fits your tools and budget, whether that is n8n, Make, Zapier, HubSpot, GoHighLevel or Airtable. See the{' '}
                <Link href="/platforms" className={link}>platforms we build on</Link>.
              </>,
            ],
          },
          {
            kind: 'cards',
            id: 'what-you-own',
            eyebrow: 'What You Own',
            heading: 'What “you own it” means.',
            intro: 'Ownership is the reason we exist, so we are precise about it. The automation is yours. The software it runs on usually belongs to someone else.',
            items: OWNERSHIP,
            columns: 3,
          },
          {
            kind: 'prose',
            id: 'in-practice',
            eyebrow: 'In Practice',
            heading: 'How the principles show up in a project.',
            paragraphs: [
              <>
                Every project follows the same six steps, from discovery to monitoring, and you approve the plan before anything is built. Read{' '}
                <Link href="/about/our-process" className={link}>our development process</Link>.
              </>,
              <>
                To see what we build with this approach, browse our{' '}
                <Link href="/services" className={link}>AI automation services</Link> or the{' '}
                <Link href="/solutions" className={link}>business problems we automate</Link>.
              </>,
            ],
          },
        ]}
      />
    </>
  );
}
