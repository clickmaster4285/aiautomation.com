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
  brandName: "ClickMasters",
  /** Visible site / practice name. */
  siteName: SITE_NAME,
  /** Parent agency. */
  parentName: "Clickmasters",
  parentUrl: "https://clickmasters.pk/",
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
