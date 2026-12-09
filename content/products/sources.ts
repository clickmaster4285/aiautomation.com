// content/products/sources.ts
// Primary sources behind the facts on product pages, shown as a "Sources" list near the end of the page.
//
// Rules for adding a source:
// - It must back a fact the page states. Each row in the page's seo-content/<page>-seo/06-fact-check-and-evidence.md
//   names the claim, the source and the date it was checked.
// - Link the primary page itself (vendor docs, regulator, legislation, journal DOI), never a news summary
//   unless the primary page is not online (say so in 06).
// - Open the URL before adding it. Sites that block automated checks (EUR-Lex, eCFR, gartner.com) are left
//   out until someone has opened them by hand.
// Last checked: 9 December 2026.

export type ProductSource = {
  /** What the document is, in plain words. Used as the link text. */
  label: string;
  /** Who published it. */
  publisher: string;
  href: string;
};

const P = '/products';

export const PRODUCT_SOURCES: Record<string, ProductSource[]> = {
  [`${P}/ai-finance-accounting`]: [
    { label: 'State of ePayables 2025: AP benchmarks and best-in-class performance', publisher: 'Ardent Partners', href: 'https://payablesplace.ardentpartners.com/2026/01/state-of-epayables-part-nine-ap-benchmarks-and-best-in-class-performance/' },
    { label: 'Payables Agent overview in Business Central', publisher: 'Microsoft Learn', href: 'https://learn.microsoft.com/en-us/dynamics365/business-central/payables-agent' },
    { label: 'Internet Crime Report 2025', publisher: 'FBI Internet Crime Complaint Center', href: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf' },
    { label: 'Business Email Compromise: The $55 Billion Scam (public service announcement)', publisher: 'FBI Internet Crime Complaint Center', href: 'https://www.ic3.gov/PSA/2024/PSA240911' },
    { label: '2026 Payments Fraud and Control Survey press release', publisher: 'Association for Financial Professionals', href: 'https://www.financialprofessionals.org/about/learn-more/press-releases/Details/over-75-percent-of-us-firms-experienced-payments-fraud-in-2025-while-ai-adoption-for-fraud-mitigation-lags' },
    { label: 'Record keeping (VAT Notice 700/21)', publisher: 'HM Revenue & Customs', href: 'https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021' },
    { label: 'How long should I keep records?', publisher: 'Internal Revenue Service', href: 'https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records' },
    { label: 'Roadmap for e-invoicing implementation', publisher: 'HM Revenue & Customs', href: 'https://www.gov.uk/government/publications/e-invoicing-implementation-roadmap/roadmap-for-e-invoicing-implementation' },
    { label: 'Find out if and when you need to use Making Tax Digital for Income Tax', publisher: 'HM Revenue & Customs', href: 'https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax' },
  ],
  [`${P}/ai-ecommerce-automation`]: [
    { label: 'Shopify Flow: plans and actions', publisher: 'Shopify Help Center', href: 'https://help.shopify.com/en/manual/shopify-flow' },
    { label: "Winter '26 Edition announcement", publisher: 'Shopify', href: 'https://www.shopify.com/news/winter-26-edition-merchant' },
    { label: 'Selling on Google AI Mode and Gemini', publisher: 'Shopify Help Center', href: 'https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google' },
    { label: 'Powering product discovery in ChatGPT', publisher: 'OpenAI', href: 'https://openai.com/index/powering-product-discovery-in-chatgpt/' },
    { label: 'New tech and tools for retailers in an agentic shopping era (Universal Commerce Protocol)', publisher: 'Google', href: 'https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms' },
    { label: 'Policy Statement Regarding Advertising Substantiation', publisher: 'US Federal Trade Commission', href: 'https://www.ftc.gov/legal-library/browse/ftc-policy-statement-regarding-advertising-substantiation' },
  ],
  [`${P}/ai-document-data-intelligence`]: [
    { label: 'Azure Document Intelligence pricing', publisher: 'Microsoft Azure', href: 'https://azure.microsoft.com/en-us/pricing/details/ai-document-intelligence/' },
    { label: 'Document AI pricing', publisher: 'Google Cloud', href: 'https://cloud.google.com/document-ai/pricing' },
    { label: 'Amazon Textract pricing', publisher: 'Amazon Web Services', href: 'https://aws.amazon.com/textract/pricing/' },
    { label: 'End of AI Builder credits', publisher: 'Microsoft Learn', href: 'https://learn.microsoft.com/en-us/ai-builder/endofaibcredits' },
    { label: 'Payables Agent overview in Business Central', publisher: 'Microsoft Learn', href: 'https://learn.microsoft.com/en-us/dynamics365/business-central/payables-agent' },
    { label: 'LLM01:2025 Prompt Injection', publisher: 'OWASP GenAI Security Project', href: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/' },
    { label: 'Data controls in the OpenAI platform', publisher: 'OpenAI', href: 'https://developers.openai.com/api/docs/guides/your-data' },
  ],
  [`${P}/ai-agents-platforms`]: [
    { label: 'Building effective agents', publisher: 'Anthropic', href: 'https://www.anthropic.com/engineering/building-effective-agents' },
    { label: 'LLM06:2025 Excessive Agency', publisher: 'OWASP GenAI Security Project', href: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/' },
    { label: 'AI at Work Is Here. Now Comes the Hard Part (2024 Work Trend Index)', publisher: 'Microsoft and LinkedIn', href: 'https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part' },
    { label: 'Introducing ChatGPT agent', publisher: 'OpenAI', href: 'https://openai.com/index/introducing-chatgpt-agent/' },
    { label: 'Continuously hardening ChatGPT Atlas against prompt injection', publisher: 'OpenAI', href: 'https://openai.com/index/hardening-atlas-against-prompt-injection/' },
    { label: 'Test and control agent credit usage', publisher: 'HubSpot Knowledge Base', href: 'https://knowledge.hubspot.com/ai/test-and-control-agent-credit-usage' },
    { label: 'Agentforce pricing', publisher: 'Salesforce', href: 'https://www.salesforce.com/agentforce/pricing/' },
    { label: 'Copilot Studio billing and licensing', publisher: 'Microsoft Learn', href: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing' },
    { label: 'How Gemini Enterprise bills for licenses and usage', publisher: 'Google Cloud', href: 'https://docs.cloud.google.com/gemini/enterprise/docs/manage-costs-overview' },
    { label: 'Microsoft Agent 365, now generally available', publisher: 'Microsoft Security blog', href: 'https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/' },
  ],
  [`${P}/general-ai-automation`]: [
    { label: '2024 Work Trend Index on the state of AI at work', publisher: 'Microsoft and LinkedIn', href: 'https://blogs.microsoft.com/blog/2024/05/08/microsoft-and-linkedin-release-the-2024-work-trend-index-on-the-state-of-ai-at-work/' },
    { label: 'AI use at US businesses (Business Trends and Outlook Survey)', publisher: 'US Census Bureau', href: 'https://www.census.gov/library/stories/2026/05/ai-use-businesses.html' },
    { label: 'What is Microsoft Copilot?', publisher: 'Microsoft Learn', href: 'https://learn.microsoft.com/en-us/copilot/overview' },
    { label: 'Google Workspace enables AI-powered work for every business', publisher: 'Google Workspace', href: 'https://workspace.google.com/blog/product-announcements/empowering-businesses-with-AI' },
    { label: 'Test and control agent credit usage', publisher: 'HubSpot Knowledge Base', href: 'https://knowledge.hubspot.com/ai/test-and-control-agent-credit-usage' },
    { label: 'LLM01:2025 Prompt Injection', publisher: 'OWASP GenAI Security Project', href: 'https://genai.owasp.org/llmrisk/llm01-prompt-injection/' },
  ],
  [`${P}/industry-specific-ai-automation`]: [
    { label: 'Randomized trial of AI scribes in outpatient care (Lukac et al., NEJM AI 2025)', publisher: 'NEJM AI', href: 'https://doi.org/10.1056/AIoa2501000' },
    { label: 'Hallucination-free? Assessing the reliability of leading AI legal research tools (Magesh et al., 2025)', publisher: 'Journal of Empirical Legal Studies', href: 'https://doi.org/10.1111/jels.12413' },
    { label: 'Data privacy overview (business associate agreements)', publisher: 'Zapier', href: 'https://zapier.com/help/data-privacy/' },
    { label: 'Getting a business associate agreement for the OpenAI API', publisher: 'OpenAI Help Center', href: 'https://help.openai.com/en/articles/8660679-how-can-i-get-a-business-associate-agreement-baa-with-openai' },
    { label: '34 CFR 99.31: disclosure without prior consent (FERPA)', publisher: 'Cornell Legal Information Institute', href: 'https://www.law.cornell.edu/cfr/text/34/99.31' },
    { label: 'Declaratory Ruling FCC 24-17 on AI-generated voices under the TCPA', publisher: 'US Federal Communications Commission', href: 'https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf' },
    { label: 'Electronic Trade Documents Act 2023', publisher: 'legislation.gov.uk', href: 'https://www.legislation.gov.uk/ukpga/2023/38' },
    { label: 'AI Act Service Desk: education and vocational training', publisher: 'European Commission', href: 'https://ai-act-service-desk.ec.europa.eu/en/education-and-vocational-training' },
    { label: '2015 Edition Cures Update fact sheet', publisher: 'Office of the National Coordinator for Health IT', href: 'https://www.healthit.gov/sites/default/files/page/2022-03/Cures-Update-Fact-Sheet.pdf' },
    { label: 'RESO Web API', publisher: 'Real Estate Standards Organization', href: 'https://www.reso.org/reso-web-api/' },
  ],
};
