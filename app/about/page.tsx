import type { Metadata } from 'next';
import AboutPage from '@/components/about/pageAbout';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import { PageJsonLd } from '@/components/seo/PageJsonLd';

export const metadata: Metadata = withSocialDefaults({
  title: 'About Clickmasters AI Automation Agency | Clickmasters AI',
  description: 'Clickmasters (Click Masters) builds production AI agents and workflow automation your business owns. Meet founder Amjad Khan and see how we work.',
  alternates: {
    canonical: canonicalUrl('/about'),
  },
});

export default function About() {
  return (
    <>
      <PageJsonLd type="AboutPage" name="About" path="/about" description={String(metadata.description)} />
      <AboutPage />
    </>
  );
}