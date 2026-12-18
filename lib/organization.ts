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

// Public profile URLs (LinkedIn company page, Clutch, GoodFirms...).
// Leave empty until each profile exists (owner sign-off S-6).
export const PROFILE_URLS: string[] = [];

/** Author/publisher reference with the name inline, so Article checks do not depend on resolving the @id. */
export function organizationRef() {
  return { "@type": "Organization", "@id": ORGANIZATION_ID, name: BRAND_NAME, url: `${SITE_URL}/` };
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
      name: COMPANY_FACTS.founder.name,
      jobTitle: COMPANY_FACTS.founder.jobTitle,
    },
    parentOrganization: {
      "@type": "Organization",
      name: COMPANY_FACTS.parentName,
      url: COMPANY_FACTS.parentUrl,
      sameAs: COMPANY_FACTS.parentSameAs,
      address: { "@type": "PostalAddress", ...COMPANY_FACTS.parentAddress },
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
