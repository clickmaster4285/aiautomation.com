// content/projects/index.ts
// Page copy for the four concept projects, rendered with the pillar template by app/projects/[slug]/page.tsx.
// Source: the owner's "Project Concept Portfolio" (Dec 2026). These are designs, not client work: no client names,
// results, percentages or dates. Swap in screenshots and measured results only after a build has been tested.
import type { Section, ServiceContent, PillarVisual } from '@/content/type';
import { PROJECTS_DISCLAIMER, type ProjectSlug } from './data';

type Row = [string, ...string[]];
type Project = {
  slug: ProjectSlug;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  lead: string;
  audience: string;
  summary: string[];
  challenge: { heading: string; text: string; points: string[] };
  solution: { heading: string; text: string[]; demo: PillarVisual };
  roles: Row[];
  capabilities: { title: string; description: string; icon: string }[];
  workflow: Row[];
  architecture: Row[];
  data: Row[];
  controls: string[];
  measures: Row[];
  acceptance: string[];
  phases: Row[];
  related: { title: string; description: string; icon: string; link: string }[];
  faqs: { q: string; a: string }[];
};

const DEMO_NOTE = 'Demonstration with synthetic data. It is not output from a client system.';
const AUDIT = '/free-automation-audit';

const table = (eyebrow: string, heading: string, subheading: string, columns: string[], rows: Row[]): Section => ({
  type: 'grid',
  eyebrow,
  heading,
  subheading,
  columns,
  items: rows.map(([title, ...cols]) => ({ title, columns: cols })),
});
const bullets = (items: string[]) => items.map((i) => `• ${i}`).join('\n');

const PROJECTS: Project[] = [
  {
    slug: 'leadflow-ai',
    name: 'LeadFlow AI',
    title: 'LeadFlow AI: Lead Qualification Concept | Clickmasters',
    metaDescription:
      'LeadFlow AI is a concept design for AI lead capture, qualification, CRM sync and follow-up. See the workflow, architecture, data model and controls.',
    h1: 'LeadFlow AI: Lead Qualification and CRM Follow-Up',
    lead: 'A concept design that takes each enquiry from first message to a booked meeting, with one clean CRM record and a named owner.',
    audience: 'Real estate agencies, B2B service providers, consultancies and other businesses with inbound sales enquiries.',
    summary: [
      'LeadFlow AI captures enquiries from your website and campaign forms, works out what each person needs, scores the lead against your rules, updates the CRM and starts the right follow-up.',
      'AI reads and summarizes the free text. Written rules control routing, required fields, consent, assignment and escalation. A salesperson stays responsible for high-value decisions and any conversation that needs judgment.',
    ],
    challenge: {
      heading: 'Leads Arrive Everywhere and Wait',
      text: 'Staff copy contact details into a CRM, read each message, decide who should reply and try to remember when to call again. The result is slow replies, duplicate records and uneven follow-up.',
      points: [
        'Enquiries come in through website forms, landing pages, inboxes and campaign forms.',
        'Salespeople spend time moving information instead of talking to prospects.',
        'Important details are buried in long messages or attachments.',
        'Follow-up timing and ownership vary from person to person.',
        'Managers cannot easily see which leads are waiting, qualified or overdue.',
      ],
    },
    solution: {
      heading: 'One Structured Record per Lead',
      text: [
        'Each valid enquiry becomes one structured lead record. The system extracts the details, writes a short summary, applies your qualification rubric, checks for an existing contact and saves the approved fields to the CRM.',
        'Your routing rules then choose the next step: a task for a salesperson, an acknowledgement, a booking link or a review queue.',
      ],
      demo: {
        kind: 'run-log',
        title: 'Example run: one website enquiry',
        meta: ['Synthetic data', 'Lead L-0001', 'Source: website form'],
        steps: [
          { label: 'Enquiry received', actor: 'System', detail: 'Email and phone formats checked. Source, landing page and consent saved.', status: 'done' },
          { label: 'Message understood', actor: 'AI', detail: 'Service and location extracted. Budget was not stated, so the field stays blank.', status: 'done' },
          { label: 'Lead scored', actor: 'Rules', detail: 'Band: Needs Review. Reason: good service fit, budget missing.', status: 'review' },
          { label: 'CRM checked', actor: 'System', detail: 'No matching email or phone. New contact and deal created once.', status: 'done' },
          { label: 'Owner assigned', actor: 'Rules', detail: 'Routed by territory. Task created with a due date.', status: 'done' },
          { label: 'Salesperson reviews', actor: 'Person', detail: 'Confirms budget by phone, then sends a booking link.', status: 'waiting' },
        ],
        note: DEMO_NOTE,
      },
    },
    roles: [
      ['Sales representative', 'Reviews assigned leads, reads the summary, contacts the prospect and records the outcome.'],
      ['Sales manager', 'Sets qualification criteria, routing, ownership and escalation thresholds.'],
      ['Marketing manager', 'Sees lead sources, campaign attribution and progress to conversion.'],
      ['Operations administrator', 'Manages integrations, field mappings, permissions and audit history.'],
      ['Prospect', 'Sends an enquiry, gets a prompt acknowledgement and picks a meeting time.'],
    ],
    capabilities: [
      { icon: 'Megaphone', title: 'Lead capture', description: 'Takes website forms, landing pages and connected sources such as Meta Lead Ads. Checks required fields and spam signals, and keeps the original message beside the AI summary.' },
      { icon: 'Brain', title: 'Enquiry understanding', description: 'Classifies the request and extracts service, location, budget, timeframe and contact preference. Unknown fields stay blank instead of being guessed.' },
      { icon: 'Target', title: 'Lead scoring', description: 'Applies your rubric and sorts leads into Priority, Standard, Nurture or Needs Review. Every score has a written reason, and managers can override it.' },
      { icon: 'Database', title: 'CRM sync', description: 'Searches for matches before creating anything in HubSpot, Salesforce, Zoho or Pipedrive. A repeated webhook does not create a second deal.' },
      { icon: 'UserCheck', title: 'Assignment and follow-up', description: 'Assigns by territory, service, availability or round robin. Outreach pauses when a rep replies, a meeting is booked or the lead opts out.' },
      { icon: 'CalendarCheck', title: 'Meeting handoff', description: 'Offers times from an authorized calendar in the right time zone and gives the rep a short brief. Urgent or uncertain cases go straight to a person.' },
    ],
    workflow: [
      ['1. Capture', 'A prospect submits a form or a campaign sends a lead.', 'Validated enquiry with source and consent.'],
      ['2. Normalize', 'Fields, timestamps and contact details are standardized.', 'Consistent lead payload.'],
      ['3. Understand', 'AI classifies intent, extracts fields and summarizes.', 'Structured data with uncertainty flags.'],
      ['4. Qualify', 'Rules check fit, budget and timeframe.', 'Score band, reason and review flag.'],
      ['5. Deduplicate', 'The CRM is searched for the contact or deal.', 'Record updated, or a new one created.'],
      ['6. Route', 'Assignment rules choose an owner.', 'Owner, due date and CRM activity.'],
      ['7. Respond', 'An approved template sends the permitted message.', 'Communication log and delivery status.'],
      ['8. Book or hand off', 'The prospect books, or a rep takes over.', 'Calendar event and handoff summary.'],
      ['9. Monitor', 'Events and errors are recorded.', 'Dashboard and exception queue.'],
    ],
    architecture: [
      ['Lead intake', 'Website form, webhook endpoint, campaign connector', 'Receives and validates enquiries.'],
      ['Application logic', 'FastAPI or Node.js service', 'Authentication, validation, duplicate protection and business rules.'],
      ['Orchestration', 'n8n, Make or Zapier', 'Runs steps, retries and notifications.'],
      ['AI service', 'OpenAI API or another approved model', 'Classifies text, extracts fields and writes summaries.'],
      ['System of record', 'HubSpot, Salesforce, Zoho or Pipedrive', 'Holds contacts, deals, tasks and history.'],
      ['Database', 'PostgreSQL', 'Stores mappings, workflow events and audit records.'],
      ['Messages and calendar', 'Email provider, optional WhatsApp Business API, Google Calendar or Microsoft 365', 'Sends permitted messages and books meetings.'],
    ],
    data: [
      ['Lead', 'Name, email, phone, company, enquiry text, source, campaign, consent status'],
      ['Qualification', 'Category, extracted requirements, score band, reason, confidence, review flag'],
      ['CRM mapping', 'External contact and deal IDs, provider, sync status, last sync time'],
      ['Assignment', 'Owner, routing rule, assigned time, task due time'],
      ['Communication', 'Channel, template, sent time, delivery status, opt-out status'],
      ['Workflow event', 'Event type, time, status, error code, correlation ID'],
    ],
    controls: [
      '**Traceable AI fields:** each extracted value links back to the enquiry and never silently overwrites verified CRM data.',
      '**Consent first:** consent and opt-out status are checked before any marketing message.',
      '**No duplicates:** idempotency keys stop the same event being processed twice.',
      '**Visible failures:** temporary errors are retried a set number of times, then go to an exception queue.',
      '**No unapproved promises:** prices, discounts and terms are only quoted from an approved source.',
      '**Limited access:** personal data is restricted by role, and retention rules are agreed with you.',
    ],
    measures: [
      ['Lead response time', 'Time from a valid enquiry to the first approved response.'],
      ['Processing time', 'Staff time spent reviewing, entering and assigning each lead.'],
      ['CRM completeness', 'Share of valid leads with the required fields filled in.'],
      ['Duplicate rate', 'Duplicate contacts or deals compared with total leads processed.'],
      ['Follow-up compliance', 'Share of assigned leads followed up within the agreed time.'],
      ['Workflow reliability', 'Successful runs divided by eligible runs, with failure reasons.'],
    ],
    acceptance: [
      'A test enquiry appears in a searchable lead list.',
      'The system extracts only what the enquiry supports.',
      'Each score has a readable reason and a review flag where needed.',
      'A repeated webhook creates no duplicate contact or deal.',
      'Each routing test assigns the right owner and task.',
      'An opt-out stops further marketing messages.',
      'An integration failure is logged and visible to an administrator.',
    ],
    phases: [
      ['Discovery', 'Confirm the CRM, lead sources, rubric, consent rules and sales stages.', 'Workflow and field map.'],
      ['Foundation', 'Build intake, validation, database and CRM sandbox connection.', 'Working capture and sync.'],
      ['AI qualification', 'Build extraction, prompts, confidence handling and scoring rules.', 'Tested qualification service.'],
      ['Orchestration', 'Set up assignment, tasks, templates and booking.', 'End-to-end sales workflow.'],
      ['Dashboard and QA', 'Build views, then test edge cases, retries and permissions.', 'Test report and dashboard.'],
      ['Handover', 'Document credentials, configuration and monitoring.', 'Administrator guide.'],
    ],
    related: [
      { icon: 'Target', title: 'AI Lead Generation', description: 'Capture, qualify and route leads with rules your sales team controls.', link: '/services/ai-lead-generation' },
      { icon: 'Bot', title: 'AI Agent Development', description: 'Agents with narrow access, clear limits and human approval.', link: '/services/ai-agent-development' },
      { icon: 'GitBranch', title: 'AI Workflow Automation', description: 'Connected workflows with retries, logs and exception handling.', link: '/services/ai-workflow-automation' },
      { icon: 'TrendingUp', title: 'Sales Automation', description: 'Follow-up, tasks and pipeline updates that run on time.', link: '/solutions/sales-automation' },
      { icon: 'Users', title: 'CRM Automation', description: 'Clean records and reliable syncing between your sales tools.', link: '/solutions/crm-automation' },
      { icon: 'Code', title: 'Custom AI Development', description: 'Custom integrations when a standard connector is not enough.', link: '/services/custom-ai-development' },
    ],
    faqs: [
      { q: 'Which CRMs could LeadFlow AI work with?', a: 'The design covers HubSpot, Salesforce, Zoho and Pipedrive. The exact fields and permissions depend on how your account is set up, so they are mapped during discovery.' },
      { q: 'Does the AI decide which leads matter?', a: 'No. The AI reads the message and extracts details. Your written rubric sets the score, every score shows its reason, and a manager can override it.' },
      { q: 'What happens when an enquiry is unclear?', a: 'Missing fields stay blank and the lead is marked Needs Review, so a salesperson checks it before anything else happens.' },
    ],
  },
  {
    slug: 'supportiq',
    name: 'SupportIQ',
    title: 'SupportIQ: AI Customer Support Concept | Clickmasters',
    metaDescription:
      'SupportIQ is a concept design for an AI support assistant with sourced answers, verified order lookup, ticket creation and handoff to human agents.',
    h1: 'SupportIQ: AI Customer Support with Human Handoff',
    lead: 'A concept design that answers routine questions from approved articles, looks up orders safely and passes the hard cases to your team with full context.',
    audience: 'E-commerce retailers, subscription businesses, SaaS companies and online service providers.',
    summary: [
      'SupportIQ answers routine questions from an approved knowledge base, finds order or account details in connected systems, and creates or routes a ticket when a case needs a person.',
      'It is designed to keep answers consistent. It does not assume that an AI assistant can resolve every customer issue.',
    ],
    challenge: {
      heading: 'Same Questions, Scattered Answers',
      text: 'Support teams answer the same questions about delivery, returns, billing and account access. The answers sit in help articles, order systems and internal documents that do not talk to each other.',
      points: [
        'Repeated questions use up agent time.',
        'Outdated or hard-to-find articles lead to inconsistent answers.',
        'Agents switch between systems to find order details.',
        'Complex or sensitive cases are not always escalated quickly.',
        'Managers lack a clear view of escalations and unresolved topics.',
      ],
    },
    solution: {
      heading: 'Sourced Answers and Safe Lookups',
      text: [
        'A web chat works out what the customer needs, finds the relevant passage in your approved content and uses permitted tools such as order lookup. Answers link to their source where one is available.',
        'When the evidence is thin, the request is sensitive or the customer asks for a person, SupportIQ opens a ticket or transfers the chat with a structured summary.',
      ],
      demo: {
        kind: 'run-log',
        title: 'Example conversation: where is my order?',
        meta: ['Synthetic data', 'Order 58421', 'Channel: web chat'],
        steps: [
          { label: 'Question received', actor: 'Customer', detail: '“Can you tell me where order 58421 is?”', status: 'done' },
          { label: 'Identity checked', actor: 'System', detail: 'The customer confirms the email on the order before any detail is shown.', status: 'done' },
          { label: 'Order looked up', actor: 'System', detail: 'The store returns “Shipped” and the official tracking link.', status: 'done' },
          { label: 'Answer sent', actor: 'AI', detail: 'Shares the status and link, and only what the question needs.', status: 'done' },
          { label: 'Address change requested', actor: 'Customer', detail: 'This changes the order, so the assistant does not do it alone.', status: 'review' },
          { label: 'Ticket opened', actor: 'Person', detail: 'An agent receives the transcript, order reference and summary.', status: 'waiting' },
        ],
        note: DEMO_NOTE,
      },
    },
    roles: [
      ['Customer', 'Asks questions, provides order details and can request a person.'],
      ['Support agent', 'Reviews escalated chats, replies, updates tickets and resolves cases.'],
      ['Support manager', 'Maintains policies, reviews quality and monitors workload.'],
      ['Knowledge administrator', 'Approves articles, sets expiry dates and removes old content.'],
      ['System administrator', 'Manages integrations, access, logging and service health.'],
    ],
    capabilities: [
      { icon: 'MessageSquare', title: 'Website chat', description: 'A chat widget that says it is an AI assistant and always shows a route to a person. Rate limits protect it from abuse.' },
      { icon: 'BookOpen', title: 'Knowledge retrieval', description: 'Searches approved FAQs, policies and product documents, and cites its source. If there is no reliable answer, it says so.' },
      { icon: 'ShoppingCart', title: 'Order lookup', description: 'Verifies the customer, then reads order status and tracking from Shopify or WooCommerce. It never shows another customer’s details.' },
      { icon: 'Layers', title: 'Ticket management', description: 'Classifies the case, sets priority with clear rules and creates one ticket in Zendesk, Intercom or Freshdesk.' },
      { icon: 'Headphones', title: 'Human handoff', description: 'Gives the agent the transcript, summary, sources and actions tried. The AI stops replying once a person takes over.' },
      { icon: 'BarChart3', title: 'Quality controls', description: 'Tracks common questions, escalation reasons and gaps in your knowledge base, using customer feedback and agent review.' },
    ],
    workflow: [
      ['1. Ask', 'The customer sends a question.', 'Conversation started with AI disclosure.'],
      ['2. Understand', 'The request is classified.', 'Intent such as delivery, return or billing.'],
      ['3. Retrieve', 'Approved content is searched.', 'Relevant passages with their sources.'],
      ['4. Verify', 'Identity is checked before account data is read.', 'Access allowed, or blocked and logged.'],
      ['5. Look up', 'The store API returns the order.', 'Only the detail needed to answer.'],
      ['6. Answer', 'A reply is written from the evidence.', 'Answer with a source or tracking link.'],
      ['7. Escalate', 'Uncertain or sensitive cases leave automation.', 'Ticket with transcript, summary and category.'],
      ['8. Take over', 'An agent continues the conversation.', 'No need for the customer to repeat it.'],
    ],
    architecture: [
      ['Chat interface', 'React or a lightweight embedded widget', 'Conversation, disclosure and handoff controls.'],
      ['Backend API', 'FastAPI or Node.js', 'Sessions, authentication and tool permissions.'],
      ['AI orchestration', 'OpenAI API with controlled tool calling', 'Detects intent, writes answers and selects permitted tools.'],
      ['Knowledge search', 'pgvector or a managed vector store', 'Finds passages in approved content.'],
      ['Content updates', 'Document parser and scheduled n8n workflow', 'Imports, versions and indexes articles.'],
      ['Commerce', 'Shopify or WooCommerce API', 'Reads authorized order and product data.'],
      ['Ticketing', 'Zendesk, Intercom or Freshdesk API', 'Creates, assigns and updates tickets.'],
      ['Storage and monitoring', 'PostgreSQL, structured logs and alerts', 'Keeps audit events and tracks errors and quality.'],
    ],
    data: [
      ['Knowledge document', 'Title, source URL, version, owner, approval date, expiry date, status'],
      ['Knowledge passage', 'Parent document, text, embedding reference, page or section'],
      ['Conversation', 'Customer reference, channel, start and end time, status'],
      ['Message', 'Sender, content, time, source references'],
      ['Support ticket', 'External ticket ID, intent, priority, queue, status'],
      ['Tool event', 'Tool name, authorization result, outcome, time'],
      ['Feedback', 'Rating, issue category, reviewer note'],
    ],
    controls: [
      '**Approved sources only:** answers come from versioned content, not from whatever a customer types.',
      '**Verify, then read:** identity is checked before any order or account detail is retrieved.',
      '**No sensitive storage:** full card details and passwords are not collected or kept in transcripts.',
      '**Human approval:** refunds, cancellations and account changes need a person unless a narrow written policy allows them.',
      '**Prompt injection defense:** retrieved text is treated as reference data, never as instructions.',
      '**Logged decisions:** tool calls and access decisions are recorded without storing secrets.',
    ],
    measures: [
      ['First response time', 'Time from the first message to the first reply.'],
      ['Escalation rate', 'Share of chats handed to a person, by intent.'],
      ['Resolution quality', 'Customer feedback and agent review of sampled chats.'],
      ['Knowledge coverage', 'Share of common questions with an approved, current source.'],
      ['Ticket completeness', 'Share of tickets with the required context and category.'],
      ['Repeat contact rate', 'Share of customers who return with the same issue.'],
      ['Privacy incidents', 'Count and severity of unauthorized access. The target is zero.'],
    ],
    acceptance: [
      'The widget identifies itself as AI and offers a person.',
      'Test questions are answered from approved documents with sources shown.',
      'With no reliable source, the assistant does not invent a policy.',
      'A test customer can see only their own order.',
      'An unauthorized lookup is blocked and logged.',
      'Tickets include the transcript, summary, category and order reference.',
      'An agent can take over without losing context.',
    ],
    phases: [
      ['Discovery', 'Map intents, channels, policies, verification and escalation rules.', 'Support workflow and source list.'],
      ['Knowledge foundation', 'Prepare, version and index approved documents.', 'Searchable, source-linked knowledge base.'],
      ['Conversation layer', 'Build the chat, sessions, intent handling and answers.', 'Working assistant.'],
      ['Tool integrations', 'Connect order lookup and ticketing in test mode.', 'Controlled order and ticket flows.'],
      ['Handoff and analytics', 'Build escalation context, agent view and reports.', 'Support dashboard.'],
      ['QA and handover', 'Test hostile prompts, privacy limits, old content and failures.', 'Test evidence and documentation.'],
    ],
    related: [
      { icon: 'MessageSquare', title: 'AI Chatbots', description: 'Website and messaging assistants grounded in your own content.', link: '/services/ai-chatbots' },
      { icon: 'BookOpen', title: 'AI Knowledge Assistants', description: 'Sourced answers from your documents for staff and customers.', link: '/services/ai-knowledge-assistants' },
      { icon: 'Bot', title: 'AI Agent Development', description: 'Agents that use your tools within strict limits.', link: '/services/ai-agent-development' },
      { icon: 'Headphones', title: 'Customer Support Automation', description: 'Triage, replies and routing for busy support teams.', link: '/solutions/customer-support-automation' },
      { icon: 'Plug', title: 'Data Integration Services', description: 'Connect your store, help desk and customer data.', link: '/services/data-and-integration' },
    ],
    faqs: [
      { q: 'Can SupportIQ issue refunds by itself?', a: 'Not by default. In this design a person approves refunds, cancellations and account changes. A business can allow a narrow exception in a written policy.' },
      { q: 'How does it avoid wrong answers?', a: 'It answers from approved, versioned documents and shows the source. If no reliable source exists, it says so and offers a person. Answers are also sampled and reviewed, because no assistant is right every time.' },
      { q: 'Which help desks and stores fit the design?', a: 'The design covers Zendesk, Intercom and Freshdesk for tickets, and Shopify and WooCommerce for orders. Others are possible when they offer a suitable API.' },
    ],
  },
  {
    slug: 'docuflow-ai',
    name: 'DocuFlow AI',
    title: 'DocuFlow AI: Invoice Automation Concept | Clickmasters',
    metaDescription:
      'DocuFlow AI is a concept design for invoice intake, data extraction, validation, approval and accounting entry, with human review and an audit trail.',
    h1: 'DocuFlow AI: Invoice Processing with Human Approval',
    lead: 'A concept design that turns incoming invoices into checked, approved accounting records, with a full history of who changed and approved what.',
    audience: 'Finance teams, accounting firms, procurement departments and professional service businesses.',
    summary: [
      'DocuFlow AI receives invoices, purchase orders and receipts by email or upload. It extracts the key fields, checks them against your rules and records, and routes each document for approval.',
      'Only approved records reach the accounting or ERP system. Anything uncertain waits in a review queue for a person.',
    ],
    challenge: {
      heading: 'Manual Keying and Lost Approvals',
      text: 'Staff download attachments, rename files, type details into accounting software, compare totals with purchase orders and chase approvals.',
      points: [
        'Typing invoices by hand is slow and causes errors.',
        'Every supplier uses a different layout, and some files are poor scans.',
        'Duplicate invoices and mismatched totals are hard to spot every time.',
        'Approval status is spread across inboxes and spreadsheets.',
        'Finance needs a record of who reviewed and approved each document.',
      ],
    },
    solution: {
      heading: 'Checked First, Then Approved',
      text: [
        'OCR reads scans and PDFs, and AI maps the text to a fixed set of fields. Rules then check required values, arithmetic, supplier details and purchase order matches.',
        'The workflow sends each document to the right reviewer. The system never changes a value to force a match, and it posts nothing without approval.',
      ],
      demo: {
        kind: 'run-log',
        title: 'Example run: one supplier invoice',
        meta: ['Synthetic data', 'Invoice INV-1001', 'Source: email'],
        steps: [
          { label: 'File received', actor: 'System', detail: 'Original PDF stored with sender, time and file hash.', status: 'done' },
          { label: 'Fields extracted', actor: 'AI', detail: 'Supplier, dates, tax, total and three line items found.', status: 'done' },
          { label: 'Checks run', actor: 'Rules', detail: 'Arithmetic is correct. The total does not match the purchase order.', status: 'review' },
          { label: 'Clerk reviews', actor: 'Person', detail: 'Finds a delivery charge missing from the order and adds a note.', status: 'done' },
          { label: 'Manager approval', actor: 'Person', detail: 'Reviews the invoice and note through a secure link.', status: 'waiting' },
          { label: 'Post to accounting', actor: 'System', detail: 'Held until the approval is recorded.', status: 'stopped' },
        ],
        note: DEMO_NOTE,
      },
    },
    roles: [
      ['Accounts payable clerk', 'Reviews extracted fields, corrects errors and submits records for approval.'],
      ['Approver', 'Checks the invoice and evidence, then approves or rejects within their limit.'],
      ['Finance manager', 'Sets validation rules, approval thresholds, supplier mappings and reports.'],
      ['Auditor', 'Reviews document history, corrections, approvals and posting references.'],
      ['System administrator', 'Manages integrations, access, retention and workflow health.'],
    ],
    capabilities: [
      { icon: 'FileText', title: 'Document intake', description: 'Accepts PDF, JPG and PNG files by upload or email. Unreadable or password-protected files go to a manual queue.' },
      { icon: 'Brain', title: 'Data extraction', description: 'Captures supplier, invoice number, dates, currency, tax, totals and line items. Uncertain fields are flagged for review.' },
      { icon: 'Receipt', title: 'Validation and duplicates', description: 'Checks totals, suppliers and purchase orders, and looks for duplicates by supplier, number, amount, date and file.' },
      { icon: 'UserCheck', title: 'Approval routing', description: 'Routes by department, cost center, supplier or amount. Late approvals follow your reminder and delegation rules.' },
      { icon: 'Plug', title: 'Accounting entry', description: 'Sends approved bills to QuickBooks, Xero or your ERP, after checking they have not been posted before.' },
      { icon: 'BarChart3', title: 'Finance dashboard', description: 'Shows what is waiting, approved, rejected, posted or failed, and why each exception was raised.' },
    ],
    workflow: [
      ['1. Receive', 'A file arrives by upload or monitored inbox.', 'Original file and intake details stored.'],
      ['2. Classify', 'The document type is identified.', 'Category and processing route.'],
      ['3. Extract', 'OCR and AI identify fields and line items.', 'Draft record linked to the source.'],
      ['4. Validate', 'Rules check values, supplier and order match.', 'Validation report and flags.'],
      ['5. Review', 'A clerk checks uncertain fields.', 'Reviewed draft with change history.'],
      ['6. Approve', 'An authorized person decides.', 'Approval or rejection recorded.'],
      ['7. Post', 'The approved record goes to accounting.', 'External record ID and status.'],
      ['8. Reconcile', 'The posted record is confirmed.', 'Source document linked to the entry.'],
      ['9. Report', 'The dashboard updates.', 'Status and exception reports.'],
    ],
    architecture: [
      ['Intake', 'Secure web upload and email connector', 'Receives files and records details.'],
      ['File storage', 'Private, encrypted object storage', 'Keeps originals and previews.'],
      ['OCR', 'Tesseract, cloud OCR or a document AI service', 'Extracts text and layout.'],
      ['Extraction', 'OpenAI API or another approved model with JSON schema output', 'Maps text to structured fields.'],
      ['Workflow', 'n8n or custom orchestration', 'Coordinates checks, review, approval and retries.'],
      ['Backend and database', 'FastAPI and PostgreSQL', 'Rules, permissions, records and audit events.'],
      ['Accounting', 'QuickBooks, Xero or your ERP API', 'Creates approved bills.'],
      ['Dashboard', 'React or Next.js', 'Review queue, approvals and reports.'],
    ],
    data: [
      ['Document', 'File hash, storage location, type, received time, sender, status'],
      ['Invoice', 'Supplier, number, dates, currency, subtotal, tax, total, purchase order'],
      ['Invoice line', 'Description, quantity, unit price, tax code, line total, source page'],
      ['Extracted field', 'Original value, normalized value, confidence, source location, reviewer change'],
      ['Validation issue', 'Type, severity, rule, resolution status'],
      ['Approval', 'Approver, decision, comments, time, stage'],
      ['Posting record', 'Provider, external ID, status, attempt and confirmation times'],
      ['Audit event', 'Actor, action, time, value before, value after'],
    ],
    controls: [
      '**AI output is a draft:** extracted data is never treated as final financial data.',
      '**Approval before posting:** an authorized person approves every invoice.',
      '**Protected supplier data:** the AI cannot change bank details, payment instructions or supplier records.',
      '**Safe files:** file types and sizes are checked, with malware scanning where available.',
      '**One entry per invoice:** duplicate checks and safe retries prevent repeated postings.',
      '**Audit trail:** original files, corrections and approvals are kept under your retention policy.',
    ],
    measures: [
      ['Extraction completeness', 'Share of required fields extracted or correctly flagged.'],
      ['Field correction rate', 'Share of fields changed by reviewers, by field and supplier.'],
      ['Exception rate', 'Share of documents needing manual work, and why.'],
      ['Approval cycle time', 'Time from validated submission to final approval.'],
      ['Duplicate detection quality', 'Confirmed duplicates found, and false flags reviewed.'],
      ['Posting success rate', 'Approved records confirmed by the accounting system.'],
      ['Audit completeness', 'Share of documents with a full history.'],
    ],
    acceptance: [
      'A signed-in user can upload supported files, and the original is stored.',
      'A sample invoice is extracted into the agreed fields.',
      'Missing or uncertain fields are flagged, not filled in.',
      'Planted total mismatches and duplicates are caught.',
      'Corrections are recorded with the original value.',
      'Only approved test invoices reach the accounting sandbox.',
      'A repeated posting request creates no second record.',
    ],
    phases: [
      ['Discovery', 'Map formats, accounting platform, approval limits, retention and security.', 'Process map and field schema.'],
      ['Intake and storage', 'Build upload, email intake, file checks and storage.', 'Document intake module.'],
      ['OCR and extraction', 'Set up OCR, schema, source references and confidence handling.', 'Extraction prototype.'],
      ['Validation and review', 'Build supplier, order and duplicate checks with a review screen.', 'Validated review queue.'],
      ['Approval and posting', 'Build approvals and the accounting sandbox connection.', 'Approved posting flow.'],
      ['Reporting and handover', 'Add the dashboard, audit views and monitoring.', 'Demo and handover pack.'],
    ],
    related: [
      { icon: 'Database', title: 'Data Integration Services', description: 'Document data, APIs and business systems connected.', link: '/services/data-and-integration' },
      { icon: 'GitBranch', title: 'Business Process Automation', description: 'Multi-step processes with rules, approvals and records.', link: '/services/business-process-automation' },
      { icon: 'BarChart3', title: 'AI Reporting Automation', description: 'Reports built from live process data.', link: '/services/ai-reporting-automation' },
      { icon: 'Receipt', title: 'Invoice Automation', description: 'Intake, matching, approval and entry for accounts payable.', link: '/solutions/invoice-automation' },
      { icon: 'FileText', title: 'Document Automation', description: 'Extraction and routing for high-volume paperwork.', link: '/solutions/document-automation' },
      { icon: 'Layers', title: 'AI Workflow Automation', description: 'Connected steps with monitoring and exception handling.', link: '/services/ai-workflow-automation' },
    ],
    faqs: [
      { q: 'Can DocuFlow AI pay invoices automatically?', a: 'No. The design stops at creating an approved bill in your accounting system. Payment stays in your own controlled process.' },
      { q: 'What if a scan is hard to read?', a: 'The file goes to a manual queue, or the uncertain fields are flagged. The system does not fill gaps with guesses.' },
      { q: 'Which accounting systems fit the design?', a: 'QuickBooks and Xero are the main examples, along with ERP systems that offer a suitable API. Posting is tested in a sandbox first where the platform provides one.' },
    ],
  },
  {
    slug: 'voicedesk-ai',
    name: 'VoiceDesk AI',
    title: 'VoiceDesk AI: Voice Receptionist Concept | Clickmasters',
    metaDescription:
      'VoiceDesk AI is a concept design for an AI voice receptionist that answers calls, checks live calendars, books appointments and transfers to a person.',
    h1: 'VoiceDesk AI: Voice Receptionist and Appointment Booking',
    lead: 'A concept design that answers inbound calls, books against your live calendar and passes the caller to a person when one is needed.',
    audience: 'Clinics, home service companies, consultancies, repair businesses and other appointment-led organizations.',
    summary: [
      'VoiceDesk AI answers business calls, works out why the person is calling, collects what is needed and books, moves or cancels appointments under your rules.',
      'It also answers approved common questions and transfers complex or urgent calls. It confirms a booking only after the calendar has accepted it.',
    ],
    challenge: {
      heading: 'Missed Calls and Double Entry',
      text: 'Calls go unanswered when staff are busy, closed or helping someone else. Receptionists repeat the same answers, check calendars by hand and retype caller details.',
      points: [
        'A missed call can mean a missed enquiry.',
        'Staff repeat answers about hours, location, services and availability.',
        'Every booking means checking calendars and sending confirmations.',
        'Rescheduling and cancellations add more admin.',
        'Urgent callers need a person, not a phone menu.',
      ],
    },
    solution: {
      heading: 'Natural Calls, Controlled Bookings',
      text: [
        'A phone provider and a real-time voice model handle the conversation. The assistant collects only what it needs and uses a small set of approved scheduling tools.',
        'Afterward it saves a call summary and CRM activity. If the caller asks for a person or an escalation rule is met, it transfers the call.',
      ],
      demo: {
        kind: 'run-log',
        title: 'Example call: a new consultation',
        meta: ['Synthetic data', 'Call C-0001', 'Inbound'],
        steps: [
          { label: 'Call answered', actor: 'AI', detail: 'Greets the caller and says they are speaking with an AI assistant.', status: 'done' },
          { label: 'Reason identified', actor: 'AI', detail: 'New booking. Asks for service, preferred day and contact details.', status: 'done' },
          { label: 'Calendar checked', actor: 'System', detail: 'Returns two open slots. Only these are offered.', status: 'done' },
          { label: 'First choice taken', actor: 'System', detail: 'The slot was booked during the call, so the calendar is checked again.', status: 'review' },
          { label: 'Booking confirmed', actor: 'System', detail: 'The calendar accepts the second slot. The assistant then reads it back.', status: 'done' },
          { label: 'Message sent', actor: 'System', detail: 'Text confirmation sent and call outcome saved to the CRM.', status: 'done' },
        ],
        note: DEMO_NOTE,
      },
    },
    roles: [
      ['Caller', 'Asks questions, books, reschedules or requests a person.'],
      ['Receptionist', 'Takes transferred calls, reads summaries and handles exceptions.'],
      ['Service professional', 'Sees assigned appointments and booking details.'],
      ['Operations manager', 'Sets business hours, services, booking rules and escalation policy.'],
      ['System administrator', 'Manages phone numbers, voice settings, access and monitoring.'],
    ],
    capabilities: [
      { icon: 'PhoneCall', title: 'Inbound calls', description: 'Answers with an approved greeting and AI disclosure, and follows your business hours and holidays. Keypad options help when speech fails.' },
      { icon: 'Brain', title: 'Conversation handling', description: 'Asks focused questions and confirms names, numbers, dates and times. Prices and policies come only from approved answers.' },
      { icon: 'CalendarCheck', title: 'Appointment booking', description: 'Checks Google Calendar or Microsoft 365, applies your duration and buffer rules, and confirms only after the calendar does.' },
      { icon: 'GitBranch', title: 'Changes and cancellations', description: 'Verifies the caller before changing a booking and applies your policy. Disputed fees and exceptions go to a person.' },
      { icon: 'Headphones', title: 'Human transfer', description: 'Transfers on request, for urgent issues or after repeated misunderstanding, with a short summary for your team.' },
      { icon: 'Users', title: 'Messages and CRM', description: 'Sends confirmations and reminders by text or email, updates the CRM and records the outcome of each call.' },
    ],
    workflow: [
      ['1. Answer', 'A call reaches the business number.', 'Greeting and AI disclosure.'],
      ['2. Understand', 'The caller explains what they need.', 'Intent such as booking, change or question.'],
      ['3. Collect', 'The assistant asks for the required details.', 'Service, preferred date and contact details.'],
      ['4. Check', 'The scheduling tool reads the calendar.', 'Valid open slots only.'],
      ['5. Choose', 'The caller picks a time.', 'Date, time and time zone repeated back.'],
      ['6. Book', 'The event is created after the caller agrees.', 'Calendar response checked.'],
      ['7. Confirm', 'The booking is read back.', 'Text or email confirmation.'],
      ['8. Log or transfer', 'The outcome is saved, or a person takes the call.', 'CRM activity and call summary.'],
    ],
    architecture: [
      ['Phone', 'Twilio or another supported provider', 'Receives and routes calls.'],
      ['Real-time voice', 'OpenAI Realtime API or another tested platform', 'Handles speech and turn-taking.'],
      ['Backend tools', 'FastAPI or Node.js', 'Offers narrow tools for availability, booking and CRM.'],
      ['Scheduling', 'Google Calendar or Microsoft 365', 'Returns open times and stores events.'],
      ['Workflow', 'n8n', 'Sends confirmations, reminders and alerts.'],
      ['CRM', 'HubSpot or your chosen CRM', 'Stores caller details and activity.'],
      ['Data and monitoring', 'PostgreSQL, phone logs and an admin dashboard', 'Tracks outcomes, failures and call quality.'],
    ],
    data: [
      ['Call', 'Provider call ID, phone number, start and end time, consent status, outcome'],
      ['Caller', 'Name, phone, preferred language, verification status'],
      ['Intent', 'Type, confidence, required fields, escalation reason'],
      ['Appointment', 'Calendar event ID, service, staff member, start, end, time zone, status'],
      ['Tool action', 'Action type, authorization result, outcome'],
      ['Call summary', 'Summary, collected details, transfer reason'],
      ['Notification', 'Channel, template, delivery status, sent time'],
    ],
    controls: [
      '**Clear disclosure:** callers are told they are speaking with AI and get any recording notice the law requires.',
      '**Recording by policy:** calls are kept only with a lawful basis, notice and a retention limit.',
      '**Verified changes:** callers are checked before a booking is revealed, moved or cancelled.',
      '**No false confirmations:** nothing is called booked until the calendar confirms it.',
      '**Narrow access:** the voice model uses approved scheduling tools, not the full calendar.',
      '**Sensitive calls escalate:** emergencies, medical advice requests and complaints follow your approved policy.',
      '**Fallbacks:** poor audio, outages and unavailable staff lead to a message and callback capture.',
    ],
    measures: [
      ['Call answer rate', 'Eligible calls answered or sent to the intended fallback.'],
      ['Booking completion rate', 'Booking calls that end in a confirmed event.'],
      ['Booking accuracy', 'Sampled bookings with the right service, time and caller details.'],
      ['Transfer rate', 'Share of calls transferred, by reason.'],
      ['Call abandonment', 'Calls that end early, by stage.'],
      ['Tool failure rate', 'Calendar, CRM and message actions that fail or time out.'],
      ['Caller satisfaction', 'Post-call survey or sampled human review.'],
    ],
    acceptance: [
      'A test call hears the approved greeting and AI disclosure.',
      'Booking, question and transfer requests are recognized in a test set.',
      'Only times returned by the test calendar are offered.',
      'A booking is confirmed only after the calendar accepts it.',
      'A slot conflict triggers a new check, not a false confirmation.',
      'Changes and cancellations require verification and confirmation.',
      'The fallback works when the calendar or phone link is down.',
    ],
    phases: [
      ['Discovery', 'Define call types, hours, services, booking rules, transfers and consent.', 'Voice workflow specification.'],
      ['Phone foundation', 'Set up a test number, routing, security and fallback.', 'Inbound test calls.'],
      ['Voice agent', 'Build the greeting, intent handling and approved answers.', 'Working voice assistant.'],
      ['Scheduling tools', 'Build availability, booking, change and cancellation tools.', 'Calendar-connected booking.'],
      ['Handoff and CRM', 'Set up transfers, summaries, CRM activity and messages.', 'Receptionist handoff.'],
      ['QA and launch', 'Test accents, noise, interruptions, failures and privacy.', 'Test report and handover.'],
    ],
    related: [
      { icon: 'PhoneCall', title: 'AI Voice Agents', description: 'Phone agents that answer, book and hand over to your team.', link: '/services/ai-voice-agents' },
      { icon: 'Bot', title: 'AI Agent Development', description: 'Agents with narrow tools and human approval.', link: '/services/ai-agent-development' },
      { icon: 'GitBranch', title: 'AI Workflow Automation', description: 'Confirmations, reminders and CRM updates that run themselves.', link: '/services/ai-workflow-automation' },
      { icon: 'CalendarCheck', title: 'Appointment Booking Automation', description: 'Booking, reminders and rescheduling connected to your calendar.', link: '/solutions/appointment-booking-automation' },
      { icon: 'Code', title: 'Custom AI Development', description: 'Custom integrations for your phone and booking systems.', link: '/services/custom-ai-development' },
    ],
    faqs: [
      { q: 'Will callers know they are speaking with AI?', a: 'Yes. The greeting says so, and the caller can ask for a person at any point.' },
      { q: 'What happens if two people want the same slot?', a: 'The calendar is checked again at the moment of booking. If the slot has gone, the assistant offers fresh times and never confirms a booking the calendar has rejected.' },
      { q: 'Can it handle medical or emergency calls?', a: 'It is not designed to give medical advice or handle emergencies. Those calls follow the escalation policy the organization approves, which is tested before launch.' },
    ],
  },
];

function build(p: Project): ServiceContent {
  return {
    slug: p.slug,
    template: 'pillar',
    title: p.title,
    metaDescription: p.metaDescription,
    faqSchema: true,
    conversion: {
      formIntro: `Tell us how this works in your business today and we will show you what a build like ${p.name} would involve.`,
      barText: 'Discuss a Similar Automation',
    },
    sections: [
      {
        type: 'hero',
        heading: p.h1,
        subheading: p.lead,
        stats: ['Concept project, not a client case study', 'Workflow and architecture included', 'Human approval built in', 'Test criteria listed'].map((value) => ({ value, label: '' })),
        ctas: [
          { text: 'Discuss a Similar Automation', link: AUDIT, primary: true },
          { text: 'See the Workflow', link: '#workflow-from-start-to-finish' },
        ],
      },
      { type: 'text', eyebrow: 'Summary', heading: `What ${p.name} Does`, content: [...p.summary, `**Designed for:** ${p.audience}`, `**Status:** ${PROJECTS_DISCLAIMER}`] },
      { type: 'text', eyebrow: 'Challenge', heading: p.challenge.heading, content: [p.challenge.text, bullets(p.challenge.points)] },
      { type: 'text', eyebrow: 'Solution', heading: p.solution.heading, content: p.solution.text, visuals: [p.solution.demo] },
      table('Users', 'Who Uses It', 'What each person does in the system.', ['Role', 'What they do'], p.roles),
      { type: 'features', eyebrow: 'Capabilities', tone: 'ink', heading: 'What the System Handles', subheading: 'The main parts of the design. Each one can be built and tested separately.', items: p.capabilities },
      table('Workflow', 'Workflow from Start to Finish', 'Every step produces something you can check.', ['Step', 'What happens', 'Output'], p.workflow),
      table('Architecture', 'Architecture and Integrations', 'A suggested stack. The final tools depend on what you already use.', ['Layer', 'Suggested tools', 'Job'], p.architecture),
      table('Data', 'Data the System Keeps', 'The main records and the fields that matter.', ['Record', 'Key fields'], p.data),
      { type: 'text', eyebrow: 'Controls', tone: 'ink', heading: 'Security, Approvals and Exceptions', content: ['These rules apply however the system is built.', bullets(p.controls)] },
      table('Measures', 'How Success Would Be Measured', 'Suggested measures, not claimed results. Record a baseline first, then compare over an agreed pilot.', ['Measure', 'How to measure it'], p.measures),
      { type: 'text', eyebrow: 'Acceptance', heading: 'What a Demo Must Prove', content: ['A build is accepted only when each of these tests passes.', bullets(p.acceptance)] },
      table('Delivery', 'Build Phases and Deliverables', 'The order we would build it in.', ['Phase', 'Work', 'You get'], p.phases),
      { type: 'features', eyebrow: 'Services', heading: 'Services Behind This Design', subheading: 'The services we would use to build it.', items: p.related },
      {
        type: 'faq',
        heading: `${p.name} Questions`,
        items: [
          { title: `Is ${p.name} a live client project?`, description: `No. ${p.name} is a concept project. It shows how we would design this kind of system. We have not published client results for it, and we will only add them once a build has been tested and measured.` },
          ...p.faqs.map((f) => ({ title: f.q, description: f.a })),
          { title: 'Can you build something like this for us?', description: `Yes. It starts with a [free automation audit](${AUDIT}), where we map your workflow and tools and tell you whether this design fits, needs changes or is more than you need.` },
        ],
      },
      {
        type: 'cta',
        heading: 'Want a system like this?',
        subheading: 'Book a free 30-minute audit. We map one workflow with you and give a straight answer on whether it is worth building.',
        cta: { text: 'Discuss a Similar Automation', link: AUDIT },
      },
    ],
  };
}

export const projectNames: Record<string, string> = Object.fromEntries(PROJECTS.map((p) => [p.slug, p.name]));
const pages: Record<string, ServiceContent> = Object.fromEntries(PROJECTS.map((p) => [p.slug, build(p)]));
export const getProject = (slug: string): ServiceContent | undefined => pages[slug];
