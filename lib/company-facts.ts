// Company facts: the one source for claims about Clickmasters as a company.
// Confirmed by the company owner on 15 Dec 2026. Do not add other figures (clients, team size,
// countries, ratings, awards, certifications, partner status or "N years") unless the owner confirms them.
// - Founded in 2022. No other year may be given as the founding or start year.
// - 1,000+ projects delivered, company-wide. Never write "1,000+ <service> projects"
//   (e.g. "1,000+ AI projects"): the figure covers the whole company, not one service.
// Contact details live in lib/site-contact.ts; the Organization JSON-LD in lib/organization.ts reads from here.

import { PHONES, SALES_EMAIL, SERVICE_AREA, SITE_NAME, SITE_URL } from "@/lib/site-contact";

export const COMPANY_FACTS = {
  /** Brand name used in structured data. */
  brandName: "Clickmasters",
  /** Visible site / practice name. */
  siteName: SITE_NAME,
  /** Parent agency. */
  parentName: "Clickmasters",
  parentUrl: "https://clickmasters.pk/",
  /**
   * The parent agency's own public profiles and office address, as clickmasters.pk publishes them
   * (its footer links and its own Organization JSON-LD), each URL checked on 18 Dec 2026 (HTTP 200).
   * They describe the parent agency, so they go on parentOrganization only. The YouTube URL in
   * clickmasters.pk's JSON-LD (@ClickMasters-DigitalMarketing) returned 404, so the channel its footer
   * links to is used instead. Do not move these onto the Clickmasters AI Automation node unless the
   * owner confirms the AI practice shares them; never add a US address (there is no US office).
   */
  parentSameAs: [
    "https://www.facebook.com/clickmasterspvtltd",
    "https://www.linkedin.com/company/clickmasters-digital-marketing-agency/",
    "https://www.youtube.com/@clickmastersofficial",
    "https://www.pinterest.com/Clickmasters00/",
  ],
  parentAddress: {
    streetAddress: "Main PWD Rd, PWD Housing Society Sector A PWD Society",
    addressLocality: "Islamabad",
    addressRegion: "Islamabad Capital Territory",
    postalCode: "45710",
    addressCountry: "PK",
  },
  founder: { name: "Amjad Khan", jobTitle: "Founder and CEO" },

  /** The one description of the parent agency. Use it everywhere the agency is described. */
  agencyType: "digital marketing and software agency",

  foundingYear: "2022",
  /** Visible wording for the founding year. */
  foundedText: "Founded in 2022",

  /** Company-wide total. Use projectsDeliveredText in copy, projectsDelivered alone only in tight UI such as stat tiles. */
  projectsDelivered: "1,000+",
  projectsDeliveredText: "1,000+ projects delivered",

  description:
    "Clickmasters AI Automation is an AI automation agency that designs, builds and maintains AI agents, workflow automations and system integrations for businesses.",

  url: SITE_URL,
  email: SALES_EMAIL,
  phones: PHONES,
  serviceArea: SERVICE_AREA,

  /** No partnerships are documented as confirmed for this site. */
  partnerships: [] as string[],
} as const;

/** One-line company summary for trust lines, e.g. "Founded in 2022. 1,000+ projects delivered." */
export const COMPANY_FACTS_LINE = `${COMPANY_FACTS.foundedText}. ${COMPANY_FACTS.projectsDeliveredText}.`;
