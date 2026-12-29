import type { Metadata } from 'next';
import ConceptProjects from '@/components/projects/ConceptProjects';
import { PROJECT_SLUGS } from '@/content/projects/data';
import ContactPage from '@/components/contact/pageContact';
import { canonicalUrl } from '@/lib/canonical';
import { withSocialDefaults } from '@/lib/seo';
import { PageJsonLd } from '@/components/seo/PageJsonLd';

export const metadata: Metadata = withSocialDefaults({
  title: 'Contact Clickmasters for an Automation Audit | Clickmasters',
  description: 'Contact Clickmasters by form, email or phone in the US, UK or Pakistan to book a free automation audit or ask a question. We reply with an honest read.',
  alternates: {
    canonical: canonicalUrl('/contact'),
  },
});

export default function Contact() {
  return (
    <>
      <PageJsonLd type="ContactPage" name="Contact" path="/contact" description={String(metadata.description)} />
      <ContactPage>
        <ConceptProjects slugs={PROJECT_SLUGS} />
      </ContactPage>
    </>
  );
}