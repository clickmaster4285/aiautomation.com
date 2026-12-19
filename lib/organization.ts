import { PHONES, SALES_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site-contact";
import { COMPANY_FACTS } from "@/lib/company-facts";

// One Organization entity for the whole site. Other JSON-LD nodes point at
// ORGANIZATION_ID instead of repeating a second Organization.
// No street address is published, so none is included.
// Do not add Review or AggregateRating markup: there are no verified reviews. FAQPage markup is fine
// where it mirrors a visible FAQ (homepage, service pages).

// Brand name in structured data (SEO ticket PF-02). SITE_NAME ("Clickmasters AI Automation") stays the
// visible site name elsewhere and is listed as an alternate name.
export const BRAND_NAME = COMPANY_FACTS.brandName;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;

// Public profile URLs (LinkedIn company page, Clutch, GoodFirms...).
// Leave empty until each profile exists (owner sign-off S-6).
export const PROFILE_URLS: string[] = [];

/** Author/publisher reference with the name inline, so Article checks do not depend on resolving the @id. */
export function organizationRef() {
  return { "@type": "Organization", "@id": ORGANIZATION_ID, name: BRAND_NAME, url: `${SITE_URL}/` };
}

/**
 * The founder as one Person node (PF-05). The Organization's founder and every blog post's author use this
 * same @id, and the visible byline links to the same /about section, so the byline and the schema match.
 */
export function founderNode() {
  const { founder } = COMPANY_FACTS;
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: founder.name,
    jobTitle: founder.jobTitle,
    url: `${SITE_URL}${founder.profilePath}`,
    image: `${SITE_URL}${founder.image}`,
    worksFor: { "@id": ORGANIZATION_ID },
    ...(founder.sameAs.length > 0 ? { sameAs: founder.sameAs } : {}),
  };
}

/**
 * BlogPosting author: the post's own author when it sets one (content/blog/types.ts), otherwise the founder,
 * who is the named author of the code-owned posts (owner decision, 19 Dec 2026). Used by the post page and
 * the /blog index so both say the same thing as the visible byline.
 */
export function blogAuthorNode(author?: { name: string; jobTitle?: string; url?: string }) {
  if (!author) return founderNode();
  return {
    "@type": "Person",
    name: author.name,
    ...(author.jobTitle ? { jobTitle: author.jobTitle } : {}),
    ...(author.url ? { url: author.url } : {}),
    worksFor: organizationRef(),
  };
}

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: BRAND_NAME,
    alternateName: [SITE_NAME, "ClickMasters", "Click Masters"],
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: `${SITE_URL}/images/logo.png`,
    },
    description: COMPANY_FACTS.description,
    email: SALES_EMAIL,
    // Confirmed by the owner (15 Dec 2026), see lib/company-facts.ts.
    foundingDate: COMPANY_FACTS.foundingYear,
    founder: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: COMPANY_FACTS.founder.name,
      jobTitle: COMPANY_FACTS.founder.jobTitle,
    },
    // The parent uses the @id clickmasters.pk gives itself. Its subOrganization list names the other
    // practices by the @id their own sites use (owner-confirmed, 19 Dec 2026), so the practices link up
    // through the parent without claiming that this site offers their services.
    parentOrganization: {
      "@type": "Organization",
      "@id": COMPANY_FACTS.parentId,
      name: COMPANY_FACTS.parentName,
      url: COMPANY_FACTS.parentUrl,
      founder: { "@id": FOUNDER_ID },
      sameAs: COMPANY_FACTS.parentSameAs,
      address: { "@type": "PostalAddress", ...COMPANY_FACTS.parentAddress },
      subOrganization: COMPANY_FACTS.sisterPractices.map((p) => ({
        "@type": "Organization",
        "@id": p.id,
        name: p.name,
        url: p.url,
      })),
    },
    contactPoint: PHONES.map((phone) => ({
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: phone.tel,
      areaServed: phone.schemaArea,
      availableLanguage: "en",
    })),
    areaServed: PHONES.map((phone) => phone.schemaArea),
    ...(PROFILE_URLS.length > 0 ? { sameAs: PROFILE_URLS } : {}),
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: BRAND_NAME,
    alternateName: SITE_NAME,
    url: `${SITE_URL}/`,
    publisher: { "@id": ORGANIZATION_ID },
  };
}
