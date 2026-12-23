// content/products/industry-specific-ai-automation/ai-logistics-automation.ts
// Copy + SEO for /products/industry-specific-ai-automation/ai-logistics-automation.
// Rewritten 9 December 2026. Package: content/seo-content/products-ai-logistics-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Angle: the office side of freight for forwarders, brokers, 3PLs and carriers: the TMS as the record, the
//   messages around it (email, EDI, portals, visibility platforms), and the connections we build between them,
//   traced through one load from tender to paid invoice. There is no /industries logistics page, so this page
//   carries the sector rules that change the build (fraud, broker records, claims, customs, dangerous goods).
// - Administrative and operational workflows only. Clickmasters does NOT build route optimisation, fleet
//   telematics, load planning, warehouse robotics or electronic bill of lading title registries. Automation does
//   NOT set rates, accept or reject loads, choose or approve carriers, release loads, decide claims, file customs
//   entries or ISF, sign dangerous goods declarations, or change or confirm bank details. People do.
// - TMS, WMS, visibility platforms, carrier portals and accounting systems connect only "where the system offers
//   an API or integration, confirmed during discovery". Vendors are named only with facts from their own pages;
//   none is presented as a standard integration or a partner.
// - Extraction accuracy depends on document quality; extracted data is checked against the load record and
//   unclear documents go to a person.
// - Vendor facts (Oracle OTM REST, McLeod Innovation Hub, Rose Rocket and its Zapier app, Alvys, Magaya Open API,
//   Descartes Aljex, CargoWise eAdaptor listing, project44 and FourKites webhooks, X12 204/990/214/210, DCSA
//   B/L 3.0 and Track & Trace 3.0.0, Azure Document Intelligence, Google Document AI, Power Automate JBHunt and
//   Uber Freight connectors) and rules (UK Electronic Trade Documents Act 2023, eFTI, ICS2, 19 CFR 111.2 and
//   149.2, 49 CFR 371.3, the 2024 broker transparency proposal, 49 U.S.C. 14706, 49 CFR 370.5 and 370.9,
//   49 CFR 172.204, IATA Res. 809 handbook, FBI PSA of 30 Apr 2026, FMCSA Motus notice of 29 Apr 2026, IC3
//   2025 report, EU AI Act Art. 4, 50 and 113) were opened on 9 December 2026 and are listed in the package's
//   06 file and in content/products/sources.ts. CFR text is the govinfo 2024 annual edition (ecfr.gov could not
//   be opened). Not used because the primary page could not be opened: FMCSA QCMobile/SAFER and FMCSA fraud
//   pages, UNCITRAL MLETR, the eFTI Regulation text on EUR-Lex, Turvo, Revenova, MercuryGate, MacroPoint
//   ownership. Re-check vendor rows and the broker transparency rule before 1 March 2027.
// - No statistics, prices, testimonials, client names or guarantees about Clickmasters. The worked example is
//   labelled as an illustration. Monitoring after launch: "scope and terms are agreed per project". The client
//   owns automations, accounts and documentation and pays platform and AI usage costs directly.
//
// Keyword ownership: this page owns "AI logistics automation" and the freight office terms in
// `aiLogisticsAutomationKeywords`. "AI data extraction software" belongs to the document intelligence child.
// "Proof of delivery automation" belongs to /blog/proof-of-delivery-automation (21 Dec 2026): body text and link only.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain text.
// Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_LOGISTICS_AUTOMATION_PATH = '/products/industry-specific-ai-automation/ai-logistics-automation';

export const aiLogisticsAutomationSeo: HubSeo = {
  name: 'AI Logistics Automation',
  path: AI_LOGISTICS_AUTOMATION_PATH,
  title: 'AI Logistics Automation for Freight & 3PL | Clickmasters',
  description:
    'AI logistics automation for freight forwarders, brokers and 3PLs: documents, status updates, carrier emails and invoicing, with your team approving.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Industry-Specific AI Automation', path: '/products/industry-specific-ai-automation' },
    { name: 'AI Logistics Automation', path: AI_LOGISTICS_AUTOMATION_PATH },
  ],
};

export const aiLogisticsAutomationKeywords = [
  'AI logistics automation',
  'freight forwarder automation',
  'freight broker automation',
  'AI for freight forwarders',
  'logistics document automation',
  'bill of lading data extraction',
  'rate confirmation automation',
  'shipment status update automation',
  'where is my shipment emails',
  'carrier email automation',
  'freight invoicing automation',
  'TMS integration',
  'logistics exception alerts',
  'how to automate shipment status emails',
];

// Contextual internal links used in the copy below (all indexable; checked 9 Dec 2026).
export const internalLinks = [
  { anchor: 'industry-specific automation', href: '/products/industry-specific-ai-automation', section: 'What Is AI Logistics Automation?' },
  { anchor: 'AI workflow automation software', href: '/products/ai-workflow-business-process-automation/ai-workflow-automation-software', section: 'Three Layers of Freight Office Software' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Three Layers of Freight Office Software' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Three Layers of Freight Office Software' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Three Layers of Freight Office Software' },
  { anchor: 'how n8n, Zapier and Make compare', href: '/blog/n8n-vs-zapier-vs-make', section: 'Three Layers of Freight Office Software' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'What We Automate Around Each Load' },
  { anchor: 'invoice automation', href: '/solutions/invoice-automation', section: 'What We Automate Around Each Load' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'What We Automate Around Each Load' },
  { anchor: 'AI data extraction software', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'Where AI Reads and People Decide' },
  { anchor: 'intelligent document processing', href: '/products/ai-document-data-intelligence/intelligent-document-processing', section: 'Where AI Reads and People Decide' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'TMS Integration: What Each System Opens Up' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'TMS Integration: What Each System Opens Up' },
  { anchor: 'custom AI automation software', href: '/products/general-ai-automation/custom-ai-automation-software', section: 'TMS Integration: What Each System Opens Up' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'TMS Integration: What Each System Opens Up' },
  { anchor: 'AI OCR software', href: '/products/ai-document-data-intelligence/ai-ocr-software', section: 'Freight Documents: Bills of Lading, PODs and Rate Confirmations' },
  { anchor: 'Proof of delivery automation', href: '/blog/proof-of-delivery-automation', section: 'Freight Documents: Bills of Lading, PODs and Rate Confirmations' },
  { anchor: 'customer support automation', href: '/solutions/customer-support-automation', section: 'Shipment Status Updates and “Where Is My Shipment” Emails' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'Shipment Status Updates and “Where Is My Shipment” Emails' },
  { anchor: 'AI customer support', href: '/products/ai-customer-support', section: 'Shipment Status Updates and “Where Is My Shipment” Emails' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Freight Fraud: What Automation Never Does' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'How a Logistics Automation Project Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How a Logistics Automation Project Runs' },
] as const;

export const aiLogisticsAutomation: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Logistics Automation',
    heading: 'AI Logistics Automation for the Freight Office Behind Every Load',
    accentWords: 3,
    subheading:
      'Freight moves by road, sea and air, but the office still runs on email, PDFs and phone calls. Clickmasters builds AI logistics automation around the TMS you already have, so rate confirmations and proofs of delivery are read, status updates go out, carrier emails are logged and invoices are drafted, with your team approving every step that needs judgment.',
    primaryCta: { text: 'Book a Free Logistics Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-logistics-automation/og.webp',
    imageAlt:
      'AI logistics automation by Clickmasters: one load moving from tender to rate confirmation, tracking, proof of delivery and invoice, with people approving rates, carriers, exceptions and billing',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Load tenders', 'Rate confirmations', 'Carrier emails', 'Status updates', 'Proofs of delivery', 'Exception alerts', 'Freight invoicing'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is AI Logistics Automation?',
    paragraphs: [
      'AI logistics automation is the set of rules, workflows and AI steps that handle the office work around each shipment. It reads freight documents, logs carrier emails, updates the TMS, sends status messages, flags exceptions and drafts invoices. Rules handle the predictable steps. AI reads, sorts and drafts. Your team approves anything that involves money, carriers, customers or the law.',
      'This page covers the software side for freight forwarders, freight brokers, third-party logistics providers and carriers: what your TMS and other tools already do, how they connect, what we build between them, and one load traced from tender to paid invoice. It is one of our pages on [industry-specific automation](/products/industry-specific-ai-automation), and it also covers the rules that change how freight automation should be built, from fraud to cargo claims.',
      'We are an automation agency, not a TMS vendor. We do not sell a transport management system, and we do not replace the one you have. We build in your accounts, around the tools your coordinators already know, and hand over the result with full documentation. Freight forwarder automation and freight broker automation done this way take the retyping off people. They do not take decisions about rates, carriers or claims away from them.',
    ],
    problems: [
      'Rate confirmations, bills of lading and PODs arrive as PDFs, scans and phone photos, and someone keys the details into the TMS by hand.',
      'Customers email “where is my shipment?” all day, and a coordinator looks up each load and types the same answer again.',
      'Carriers send updates by email, text and phone, so pickups, delays and changes are logged late or not at all.',
      'Invoices wait for the POD, and the POD waits in someone’s inbox.',
      'A missed pickup or a short delivery is found when the customer complains, not when it happens.',
      'Fake carriers and spoofed emails look like normal work, and a busy office can approve the wrong one.',
    ],
  },

  explainer: {
    eyebrow: 'Your Stack',
    heading: 'Three Layers of Freight Office Software, and Where the Gaps Are',
    paragraphs: [
      'Most freight offices run on three layers. The first is the system of record: a TMS for brokers and carriers, or a forwarding system for forwarders, holding loads, shipments, customers, carriers, rates and invoices. Many offices also have an accounting system beside it. The second layer is everything that talks to that record from outside: email inboxes, carrier and customer portals, EDI, visibility platforms, phones and the documents attached to all of them.',
      'EDI is the oldest of these messages and still widely used. The X12 standards body defines a set of transactions for trucking. A 204 lets a shipper tender a full truckload shipment to a motor carrier. A 990 is the carrier’s response to that tender. A 214 gives the status of a shipment in dates, times, locations and identifying numbers. A 210 is the motor carrier’s freight invoice; checking those invoices against rates and accessorial evidence before payment is covered in our guide to [freight invoice audit automation](/blog/freight-invoice-audit-automation). Visibility platforms add another feed: project44, for example, pushes shipment updates by webhook as well as through its GET APIs, and FourKites says its Standard Webhooks is a licensed solution. Both only help if your account includes them.',
      'The third layer is the connections between the first two. That is where most of the admin lives. A rate confirmation in the inbox does not update the load. A carrier’s “delivered” email does not request the POD. A POD does not trigger the invoice. People carry the details across by hand. This connecting layer is what we build, with [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software) and platforms such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services). If you are choosing between them, here is [how n8n, Zapier and Make compare](/blog/n8n-vs-zapier-vs-make). n8n can be self-hosted, which some logistics companies prefer for customer and rate data.',
    ],
    points: [
      { title: 'Layer 1: The Record', description: 'TMS or forwarding system, plus accounting: loads, shipments, carriers, rates and invoices.' },
      { title: 'Layer 2: The Messages', description: 'Email, portals, EDI 204, 990, 214 and 210, visibility feeds, phones and documents.' },
      { title: 'Layer 3: The Connections', description: 'Workflows that carry details from messages into the record and back out to people.' },
      { title: 'Use What You Pay For', description: 'Built-in TMS features and existing EDI are set up first; we build only what they cannot do.' },
      { title: 'You Own the Result', description: 'Automations, accounts and documentation belong to your company.' },
    ],
  },

  features: {
    eyebrow: 'What We Automate',
    heading: 'What We Automate Around Each Load',
    intro:
      'Each area is a building block, scoped per company. Most offices start with documents or status updates, because that is where coordinators lose the most time. The paperwork side draws on our [document automation](/solutions/document-automation) work, billing on [invoice automation](/solutions/invoice-automation), and management summaries on [reporting automation](/solutions/reporting-automation). This is logistics document automation and office work. The freight decisions stay with your people.',
    items: [
      { title: 'Load and Quote Intake', description: 'Quote requests and tenders from email or portals are read, the lane, dates and equipment captured, and a draft prepared for pricing.' },
      { title: 'Rate Confirmation Automation', description: 'Carrier rate confirmations are read and checked against the load, and any difference in rate, dates or terms is flagged.' },
      { title: 'Bill of Lading Data Extraction', description: 'References, parties, pieces, weights and notes are pulled from BOLs and matched to the shipment record.' },
      { title: 'Carrier Email Automation', description: 'Carrier messages are sorted by load, pickups and delays logged, and changes sent to the dispatcher.' },
      { title: 'Shipment Status Update Automation', description: 'Milestones from the TMS, EDI 214 or a visibility feed become customer updates from approved templates.' },
      { title: 'POD Collection and Matching', description: 'PODs are requested, collected, read and matched to the load, with damage or shortage notes sent to a person.' },
      { title: 'Freight Invoicing Automation', description: 'Invoices are drafted from the load, the agreed rate and approved extras, with the POD attached, for billing to approve.' },
      { title: 'Logistics Exception Alerts', description: 'Missed pickups, late check-ins, missing documents and mismatched data are flagged to the right person.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Load, From Tender to Paid Invoice',
    intro:
      'This is how a single brokered truckload moves through connected AI logistics automation. The triggers, rules and approval points are mapped with your team and approved before anything is built.',
    steps: [
      { title: 'Tender or Quote Request', description: 'A tender or quote request arrives by email, portal or EDI 204. The lane, dates, equipment and references are captured, and a draft goes to the person who prices it.' },
      { title: 'Carrier Assigned', description: 'Your team chooses and vets the carrier. The automation only prepares the details and records who approved the choice.' },
      { title: 'Rate Confirmation', description: 'The rate confirmation is drafted from the load and sent for signature. The signed copy is read and checked against the load, and differences go to the dispatcher.' },
      { title: 'Tracking and Updates', description: 'Status arrives by EDI 214, a visibility feed or carrier email. The TMS is updated and the customer gets an approved milestone message.' },
      { title: 'Exceptions', description: 'A missed check-in, late pickup or changed appointment is flagged to the coordinator, who decides what to tell the customer and the carrier.' },
      { title: 'Proof of Delivery', description: 'When the load is delivered, the POD is requested and read. A clean POD is matched to the load; a damage or shortage note goes to a person.' },
      { title: 'Invoice and Carrier Pay', description: 'The customer invoice is drafted with the POD attached, and the carrier bill is matched to the rate confirmation. Billing approves both before anything is sent or paid.' },
    ],
  },

  benefits: {
    eyebrow: 'Benefits',
    heading: 'What Changes for Coordinators, Dispatch and Billing',
    intro: 'The office work around each load moves on its own, so people spend their time on carriers, customers and exceptions.',
    items: [
      { title: 'Typed Once', description: 'Load details captured at tender flow into the confirmation, the updates and the invoice.' },
      { title: 'Fewer Status Calls', description: 'Customers get milestone updates before they have to ask.' },
      { title: 'Exceptions Found Early', description: 'Missed check-ins and missing documents are flagged when they happen.' },
      { title: 'Billing Waits Less', description: 'The POD is chased and matched as soon as the load delivers.' },
      { title: 'A Clear Record', description: 'Every update, document and approval is logged against the load.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Where AI Reads and People Decide',
    paragraphs: [
      'AI is useful in a freight office where it reads, sorts and drafts. It can pull the load number, pickup and delivery dates, rate and terms out of a rate confirmation, read a POD photo, match a carrier email to the right load, and draft a status update or a quote for a person to check. Freight documents need some setup first. Microsoft’s Azure AI Document Intelligence has prebuilt models for invoices and receipts but none for bills of lading or proofs of delivery, so those need a custom extraction model, which Microsoft says can start from five examples of a document type. Google Document AI likewise offers an Invoice Parser and a Custom Extractor, but no freight document processor. Our pages on [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) and [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) explain that step in more depth.',
      'Accuracy depends on the document. Handwriting, stamps, folded paper and blurred phone photos all make extraction harder, and Microsoft notes that its custom neural model does not recognise values split across page boundaries. So every extracted field is checked against the load record, and a document that is unclear or does not match goes to a person with the image and the fields side by side. AI never sets a rate, chooses or approves a carrier, releases a load, decides a claim, or changes payment details. Those stay with your team.',
    ],
    aiDoes: [
      'Reads rate confirmations, BOLs and PODs',
      'Matches documents and emails to the right load',
      'Logs carrier updates in the TMS',
      'Drafts status updates from approved templates',
      'Drafts quotes and invoices for review',
      'Flags missed check-ins and mismatched data',
    ],
    peopleDo: [
      'Set rates and approve every quote',
      'Choose, vet and approve every carrier',
      'Decide on exceptions, rebooking and claims',
      'Approve every invoice and carrier payment',
      'Handle customs, dangerous goods and bank details',
    ],
  },

  spotlight: {
    eyebrow: 'TMS Integration',
    heading: 'TMS Integration: What Each System Opens Up',
    paragraphs: [
      'TMS integration is where most freight automation succeeds or fails, so we read the vendor’s own documentation before we plan anything. Systems open up in very different ways. Oracle Transportation Management has a REST API that can view, create, update and delete business objects; it supports the OAuth 2 client credentials flow, and each user needs a role for each resource. McLeod lists its APIs on its Innovation Hub, each with its own “Request an API key” link. Rose Rocket issues OAuth 2.0 credentials through its developer portal, and Alvys users generate API credentials inside the app, on a page that needs an Admin or Partner Admin role.',
      'Forwarding and brokerage systems vary in the same way. Magaya describes its Open API as a collection of web services covering bills, quotes, bookings, shipments, invoices, shipping events and document attachments. Descartes publishes an Aljex Live REST API covering a shipment’s whole life cycle, with sign-in through Descartes’ own SSO service. CargoWise lists its eAdaptor interfaces as part of its product modules. Ready-made connectors are rarer than many expect. Rose Rocket has a Zapier app that can start a workflow when a new order or quote is created. Microsoft’s Power Automate list has connectors for J.B. Hunt’s 360 platform and for Uber Freight, but the Uber Freight connector was built for Dynamics 365 Intelligent Order Management, and Microsoft says support outside it is limited.',
      'So every connection is confirmed during discovery, against your system, your plan and your permissions. Where a system offers an API or integration, confirmed during discovery, we connect to it. Where it does not, there are fallbacks: the TMS’s own email notifications, scheduled exports, an EDI provider you already use, or, as a last resort, [robotic process automation](/services/robotic-process-automation) that works the screens like a person. If none is practical, we say so, and that step stays a clear task for a person. Our [data and integration](/services/data-and-integration) work, [AI integration services](/products/general-ai-automation/ai-integration-services) and [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software) cover the connections in between.',
    ],
    points: [
      { title: 'Read the Docs First', description: 'Each connection is planned from the vendor’s own API documentation and your plan level.' },
      { title: 'Company-Held Access', description: 'API keys and accounts are set up under your company and documented at handover.' },
      { title: 'Fallbacks Named', description: 'Email, exports, EDI or screen automation, chosen in that order.' },
      { title: 'Honest About Limits', description: 'If a connection is not practical, the step stays with a person.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Documents',
      heading: 'Freight Documents: Bills of Lading, PODs and Rate Confirmations',
      accentWords: 4,
      paragraphs: [
        'Most freight documents arrive as attachments. Rate confirmation automation reads the carrier’s signed copy and compares it with the load: rate, accessorials, pickup and delivery windows, equipment and payment terms. Bill of lading data extraction pulls references, shipper and consignee, pieces, weight and special instructions. [Proof of delivery automation](/blog/proof-of-delivery-automation) reads the delivery date, the receiver’s name and any exception notes, such as damage, shortage or refusal. In each case the record in your TMS stays the truth. The document is checked against it, not copied over it. For poor scans and photos, our page on [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software) covers the text recognition step.',
        'Electronic bills of lading are a different matter. In the UK, the Electronic Trade Documents Act 2023 came into force on 20 September 2023. It says an electronic trade document has the same effect as the paper one, but only if a reliable system is used to tell it apart from copies, protect it from unauthorised change, and make sure only one person can control it at a time. A PDF copy of a bill of lading in an inbox does not meet that test. Ocean carriers are also moving to shared standards: DCSA released its final Bill of Lading 3.0 standard in February 2025, adding a digital signature to the electronic bill of lading. We do not build title registries for electronic bills of lading. Workflows read the data from them, or from paper copies, and leave transfer of title to the platform that holds it.',
        'Europe is also changing how freight data reaches authorities. Under the eFTI Regulation, the European Commission says authorities in every member state will have to accept freight information shared electronically by operators through certified eFTI platforms, with the Regulation applying in full from 9 July 2027. Workflows we build keep the structured data from each shipment in one place, so it can be passed to a certified platform later without retyping.',
      ],
      points: [
        { title: 'The TMS Is the Truth', description: 'Documents are checked against the load record, not copied over it.' },
        { title: 'Mismatches Go to People', description: 'Any difference in rate, dates or terms is flagged, never fixed silently.' },
        { title: 'Copies Are Not Titles', description: 'A PDF bill of lading is data, not an electronic trade document.' },
        { title: 'Structured From the Start', description: 'Shipment data is kept in one place, ready for eFTI platforms.' },
      ],
    },
    {
      eyebrow: 'Status Updates',
      heading: 'Shipment Status Updates and “Where Is My Shipment” Emails',
      accentWords: 5,
      paragraphs: [
        'How do you automate shipment status emails? Start with where status comes from. Some carriers send EDI 214 messages. Some loads are tracked through a visibility platform. Many carriers still just email or text. Ocean shipping has its own standard: DCSA Track & Trace sorts visibility into shipment, transport, equipment, IoT and reefer events. Version 3.0.0 was published on 30 September 2026, first for DCSA members and partners, with public release planned for the second half of 2027. The workflow reads whichever source each load has, updates the TMS, and turns each milestone into a short customer message from a template your team has approved.',
        'Where is my shipment emails are the other half. The workflow reads the email, finds the load from the reference, PO or container number, and drafts or sends a reply from the latest status. It does not reply on its own when the load cannot be identified for certain, when the status is older than your set limit, when the customer is upset or mentions a claim, or when the account is one your team handles personally. Those go to a person with the draft ready. Our [customer support automation](/solutions/customer-support-automation) and [AI customer support](/products/ai-customer-support) pages cover help desk setups, and [AI voice agents](/services/ai-voice-agents) can answer routine status calls and transfer anything unusual to dispatch.',
        'If customers can chat with an assistant, it says it is automated. Under Article 50 of the EU AI Act, providers of AI systems that talk directly with people must make sure those people are told they are dealing with an AI system, and that duty applies from 2 August 2026. We build the disclosure in for every company, wherever it operates.',
      ],
      points: [
        { title: 'One Status Source per Load', description: 'EDI 214, a visibility feed or carrier email, recorded in the TMS.' },
        { title: 'Approved Templates', description: 'Customer messages use wording your team has signed off.' },
        { title: 'Clear Hold Rules', description: 'Unclear loads, old status, complaints and key accounts go to a person.' },
        { title: 'Disclosed as Automated', description: 'Chat and voice assistants say they are not a person.' },
      ],
    },
    {
      eyebrow: 'Fraud',
      heading: 'Freight Fraud: What Automation Never Does',
      accentWords: 3,
      paragraphs: [
        'Freight is a target, and automation must not make fraud easier. In April 2026 the FBI warned that cyber-enabled cargo theft was surging, with estimated losses of nearly $725 million in the US and Canada in 2025. It described criminals who impersonate and spoof brokers by email, sending links for a carrier broker agreement, who break into the systems of brokers and carriers, who post fake loads from compromised carrier accounts, and who double-broker loads to drivers who may not know what is happening. The FBI advises multi-channel verification of shipment requests and pickups before a load is released. In the same month, FMCSA said it had seen a significant increase in presumed fraudulent activity, and that its new registration system, Motus, will require identity proofing and verification for all new applicants.',
        'Payment fraud adds to this. The FBI’s Internet Crime Complaint Center recorded business email compromise losses of $3,046,598,558 in 2025, and said businesses reported losses of over $30 million to business email compromise scams involving AI. So our rules are fixed. Automation never approves a new carrier, never releases a load, never changes or confirms bank or remittance details, and never acts on a link in an unexpected email. New carrier setups, changed contact details and changed bank details go to a person, who checks them through a separate channel. For carrier bills and supplier invoices, [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) can read and match them, with the same rule that payment details are checked by a person.',
      ],
      points: [
        { title: 'No Carrier Approval', description: 'Vetting and approving carriers stays with your team.' },
        { title: 'No Load Release', description: 'Pickups are confirmed by a person through a second channel.' },
        { title: 'No Bank Changes', description: 'Changed payment details are always checked by a person, never by a workflow.' },
        { title: 'Suspicious Mail Flagged', description: 'Unexpected links, new domains and urgent payment requests go to a person.' },
      ],
    },
    {
      eyebrow: 'Rules',
      heading: 'Rules That Change How Logistics Automation Is Built',
      accentWords: 3,
      paragraphs: [
        'A few rules change the design of the workflows, not just the wording of messages. In the US, a property broker must keep a record of each transaction for three years, under 49 CFR 371.3, including the bill of lading or freight bill number, the compensation received and the freight charges paid to the carrier. In November 2024 FMCSA proposed that brokers keep these records electronically and provide them within 48 hours when a party to the transaction asks; when we checked the Federal Register on 9 December 2026, it was still a proposal. So workflows store each load’s documents and approvals against the load, where they can be found.',
        'Cargo claims have their own clock. Under 49 U.S.C. 14706, a carrier may not allow less than nine months for filing a claim, or less than two years to sue after it disallows one in writing. Under 49 CFR Part 370, a carrier must acknowledge a claim in writing within 30 days, and pay, decline or make a firm settlement offer in writing within 120 days. Automation can log a claim, gather the POD, photos and rate confirmation, and remind people of these dates. People decide every claim.',
        'Customs and dangerous goods stay with qualified people. Under 19 CFR 111.2, a licence is needed to transact customs business as a broker. US Importer Security Filings are due no later than 24 hours before cargo is laden aboard the vessel at the foreign port, and CBP warns that failing to comply can mean penalties, more inspections and delayed cargo. In the EU, all consignments entering by any means of transport from 1 June 2026 should have a valid entry summary declaration under ICS2. Automation can gather and check the data for these filings; licensed and authorised people file them. For dangerous goods, US rules require the shipper’s certification to be signed by a principal, officer, partner or employee of the shipper or its agent, and IATA says only people with appropriate dangerous goods training may sign the air Shipper’s Declaration. No workflow we build signs either.',
      ],
      points: [
        { title: 'Records Kept per Load', description: 'Documents and approvals stored where broker records can be produced.' },
        { title: 'Claim Dates Tracked', description: 'Reminders for the 30-day and 120-day steps; people decide.' },
        { title: 'Customs Data, Not Filings', description: 'Data gathered and checked; licensed people file.' },
        { title: 'No Signed Declarations', description: 'Dangerous goods declarations are signed by trained people only.' },
      ],
    },
    {
      eyebrow: 'Illustration',
      heading: 'Example: A 25-Person Freight Broker on a Cloud TMS',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of a typical project, not a client result. A 25-person truckload broker uses a cloud TMS with a REST API, Microsoft 365 for email, and a separate accounting system. Tenders arrive by email and from two shipper portals. Rate confirmations go out as PDFs and come back signed by email. Carriers send updates by phone, text and email. Customers email for status all day, PODs sit in a shared inbox for days, and invoices go out a week or more after delivery.',
        'The project would run in three stages. First, the shared inboxes are sorted: tenders, rate confirmations, carrier updates, PODs and customer questions each go to their own queue, matched to the load where the reference is clear. Second, signed rate confirmations are read and checked against the load, carrier updates are logged in the TMS through its API, and customers receive milestone updates from approved templates, with clear hold rules. Third, delivery triggers a POD request, the POD is read and matched, and an invoice draft with the POD attached goes to billing for approval. Carrier vetting, rates, load release and bank details stay with people throughout, with any change of bank details checked by phone on a number already on file.',
      ],
      points: [
        { title: 'Stage 1: Inbox Sorting', description: 'Tenders, confirmations, updates, PODs and questions each in their own queue.' },
        { title: 'Stage 2: Confirmations and Status', description: 'Checked confirmations, logged updates and approved customer messages.' },
        { title: 'Stage 3: POD to Invoice', description: 'Delivery triggers the POD request, the match and an invoice draft.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When AI Logistics Automation Is Not the Right Fit',
      accentWords: 3,
      paragraphs: [
        'Some requests we turn down, and it is better to say so up front. We do not build route optimisation, load planning, fleet telematics or warehouse robotics, though a workflow can read from those systems where they offer an API. We do not build tools that set rates on their own, accept or reject loads, choose carriers, release loads, decide claims, file customs entries or sign dangerous goods declarations. We do not build title systems for electronic bills of lading.',
        'If your TMS already includes document capture, customer notifications or EDI that nobody has switched on, the better first step is to set those up, and the audit will tell you so. If you move a handful of loads a week, the time saved may not justify a build. And if the office has not yet agreed how a load should be handled, from tender to invoice, automating it only makes the confusion faster.',
      ],
      points: [
        { title: 'No Routing or Robotics', description: 'Planning, telematics and warehouse machines stay outside this work.' },
        { title: 'No Freight Decisions', description: 'Rates, carriers, load release and claims stay with people.' },
        { title: 'No Filings or Signatures', description: 'Customs filings and dangerous goods declarations stay with qualified people.' },
        { title: 'Built-In First', description: 'If your TMS can already do it, we set that up instead.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Logistics Automation Is For',
    items: [
      { title: 'Freight Brokers', description: 'Brokerages handling tenders, rate confirmations, carrier updates and PODs across many loads.' },
      { title: 'Freight Forwarders', description: 'Forwarders handling bookings, arrival notices, documents and customer updates across modes.' },
      { title: 'Third-Party Logistics Providers', description: '3PLs managing paperwork, status and reporting across many client accounts.' },
      { title: 'Carriers and Trucking Companies', description: 'Offices processing tenders, rate confirmations, PODs and freight invoices.' },
      { title: 'Customer Service Teams', description: 'Teams answering tracking questions by email, chat and phone.' },
      { title: 'Billing and Accounts Teams', description: 'Finance staff waiting on PODs and matching carrier bills.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Technologies and Integrations',
    paragraphs: [
      'We build on your existing stack. Your TMS or forwarding system, accounting system, visibility platform, carrier portals and EDI provider are connected where each system offers an API or integration, confirmed during discovery. Visibility platforms usually need the right licence or account set-up: project44 asks customers to contact their representative to finish webhook set-up, and FourKites licenses its Standard Webhooks. Where a system has no usable connection, the workflow hands that step to a person.',
      'AI models read documents, sort emails and draft updates and quotes. Microsoft’s Azure AI Document Intelligence and Google Document AI are two of the services that can read freight documents once trained on your samples. Messages run through Outlook or Gmail, Twilio for SMS and calls, and Microsoft Teams or Slack for internal alerts.',
    ],
    groups: [
      { label: 'TMS and Forwarding (Where an API Exists)', items: ['Oracle Transportation Management', 'McLeod', 'Rose Rocket', 'Alvys', 'Magaya', 'Descartes Aljex', 'CargoWise'] },
      { label: 'Visibility and EDI', items: ['project44', 'FourKites', 'EDI 204, 990, 214, 210', 'DCSA Track & Trace'] },
      { label: 'Document Reading', items: ['Azure AI Document Intelligence', 'Google Document AI', 'OpenAI GPT', 'Anthropic Claude'] },
      { label: 'Automation Platforms', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
      { label: 'Communication', items: ['Outlook', 'Gmail', 'Twilio', 'Microsoft Teams', 'Slack'] },
      { label: 'Connections', items: ['REST APIs', 'Webhooks', 'SFTP and exports', 'SQL databases'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Freight Offices Work With Clickmasters',
    intro: 'We automate the systems your office already uses, with people kept in charge of every freight decision.',
    items: [
      { title: 'Built Around Your TMS', description: 'Your TMS stays the record; we build the connections it lacks.' },
      { title: 'People Stay in Charge', description: 'Rates, carriers, load release, claims and payments are always decided by a person.' },
      { title: 'Fraud Rules in the Design', description: 'No carrier approval, load release or bank change ever happens in a workflow.' },
      { title: 'You Own the Result', description: 'You own the automations, accounts and documentation, and pay platform and AI costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How a Logistics Automation Project Runs',
    intro:
      'Every project follows our six published steps, and you approve the plan before we build. It starts with a [free automation audit](/free-automation-audit) of how loads, documents and messages move through your office today. Where a process has steps that add nothing, we suggest simplifying it first, which is the idea behind [AI process optimization](/products/general-ai-automation/ai-process-optimization).',
    steps: [
      { title: 'Discovery', description: 'We follow a load from tender to invoice with your team, and confirm which systems offer an API on your plan.' },
      { title: 'Strategy and Mapping', description: 'We map triggers, hold rules, approval points and the record of truth for each detail.' },
      { title: 'Development', description: 'We build in your accounts, starting with one workflow, usually inbox sorting or status updates.' },
      { title: 'Testing', description: 'We test with real samples: poor scans, missing references, wrong rates, unknown senders and failed connections.' },
      { title: 'Deployment', description: 'The workflows go live in your environment, with documentation and access handed to your team.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'The free audit looks at your current process and tools, with no obligation to proceed.',
  },

  cta: {
    bandHeading: 'Not sure which workflow to automate first?',
    heading: 'Book a Free Logistics Automation Audit',
    description:
      'We look at how tenders, documents, carrier updates and invoices move through your office today, show you where work waits or gets retyped, and tell you what to automate first and what your TMS already does.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Logistics Automation: Common Questions',
  faqSideText: 'Not sure whether your TMS can connect, or whether it already does what you need? Book a free audit and we will check with you.',
  faqs: [
    {
      question: 'What is AI logistics automation?',
      answer:
        'It is the set of rules, workflows and AI steps that handle the office work around each shipment: reading freight documents, logging carrier emails, updating the TMS, sending status updates, flagging exceptions and drafting invoices. People approve rates, carriers, exceptions and billing.',
    },
    {
      question: 'How can AI help a freight forwarder or broker?',
      answer:
        'It takes on the reading and retyping. It reads rate confirmations, bills of lading and PODs, matches emails to loads, drafts quotes and status updates, and drafts invoices with the POD attached. Pricing, carrier choice, customs and claims stay with your team.',
    },
    {
      question: 'Can AI read bills of lading and proofs of delivery?',
      answer:
        'Yes, once it is set up for your documents. General services have prebuilt invoice models but not bill of lading or POD models, so a custom model is trained on your samples. Every extracted field is checked against the load, and unclear documents go to a person.',
    },
    {
      question: 'How do you automate shipment status emails?',
      answer:
        'The workflow reads status from EDI 214 messages, a visibility platform or carrier emails, updates the TMS, and sends the customer a milestone message from an approved template. Unclear loads, old status, complaints and key accounts go to a person first.',
    },
    {
      question: 'Can “where is my shipment” emails be answered automatically?',
      answer:
        'Routine ones can. The workflow finds the load from the reference in the email and replies with the latest status. If the load cannot be identified for certain, the status is out of date, or the customer is upset, it drafts a reply for a person instead.',
    },
    {
      question: 'Will it work with our TMS?',
      answer:
        'Where your TMS offers an API or integration, confirmed during discovery. Systems differ: some issue API keys on request, some need an admin role, and some have ready-made connectors. Where there is no API, we look at email notifications, exports, EDI or screen automation, and tell you if none is practical.',
    },
    {
      question: 'What if our carriers only send updates by email?',
      answer:
        'That is common. The workflow reads each carrier email, matches it to the load, logs the update in the TMS and flags anything unusual to the dispatcher. EDI and visibility feeds are used where carriers or your account already have them.',
    },
    {
      question: 'Can automation help prevent freight fraud?',
      answer:
        'It can flag warning signs, such as new sender domains, changed contact or bank details and unexpected links, and send them to a person. It never approves carriers, releases loads or changes bank details. Those are checked by people through a second channel.',
    },
    {
      question: 'Can AI file customs entries or ISF?',
      answer:
        'No. In the US a licence is needed to transact customs business as a broker, and ISF is filed by the importer or an authorised agent. Automation can gather and check the data from commercial invoices and packing lists; licensed and authorised people file.',
    },
    {
      question: 'Do we need to replace our TMS?',
      answer:
        'No. We build around the TMS, inboxes and accounting system you already use, and set up features you already pay for before building anything new. You own the automations and documentation and pay platform and AI usage costs directly.',
    },
    {
      question: 'Is this route optimisation or warehouse software?',
      answer:
        'No. This work covers office workflows: documents, emails, status updates, billing and reporting. We do not build route optimisation, load planning, telematics or warehouse robotics, although a workflow can read from those systems where they offer an API.',
    },
    {
      question: 'Where should a small logistics company start?',
      answer:
        'Usually with the shared inbox: sorting tenders, confirmations, carrier updates, PODs and customer questions into queues matched to loads. It needs little integration and shows quickly where the rest of the work is. The free audit helps you choose.',
    },
  ],
};
