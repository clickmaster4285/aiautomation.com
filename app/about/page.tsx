import type { Metadata } from 'next';
import AboutPage from '@/components/about/pageAbout';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import ConceptProjects from '@/components/projects/ConceptProjects';
import { PROJECT_SLUGS } from '@/content/projects/data';
import { PageJsonLd } from '@/components/seo/PageJsonLd';
import { signOff } from '@/content/services/homepage';
import { founderNode } from '@/lib/organization';

export const metadata: Metadata = withSocialDefaults({
  title: 'About Clickmasters | Our Team and AI Automation Approach',
  description: 'Meet the Clickmasters team and our approach to AI automation: business workflows built in your existing tools, documented and handed over for you to own.',
  alternates: {
    canonical: canonicalUrl('/about'),
  },
});

export default function About() {
  return (
    <>
      {/* The founder Person in full here, where its url (/about#founder) points; blog bylines link to it. */}
      <PageJsonLd
        type="AboutPage"
        name="About Clickmasters"
        path="/about"
        description={String(metadata.description)}
        extraNodes={[founderNode()]}
      />
      {/* The case study link follows the same owner sign-off as the homepage (H-07). */}
      <AboutPage showCaseStudy={signOff.caseStudyReady} projects={<ConceptProjects slugs={PROJECT_SLUGS} />} />
    </>
  );
}
