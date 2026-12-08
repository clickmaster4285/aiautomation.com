// content/Solutions/document-automation.ts
// Solution hub: /solutions/document-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/document-automation/with-<platform> and for-<industry>.
// Primary keyword: "document automation", with "document automation services", "automated document generation",
// "document assembly" and "contract automation" (generation side).
// Reading documents ("AI document processing software", "automated document processing", "document workflow automation",
// "AI data extraction software", "AI OCR software", "intelligent document processing", "AI contract analysis") belongs to
// /products/ai-document-data-intelligence/*. Link, do not target. See seo-content/document-automation-seo/05-cannibalization-audit.md.
// Source package: seo-content/document-automation-seo/. Diagrams: scripts/content-images/pages/document-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/document-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'Document Automation Services for Business | Clickmasters';
const DESCRIPTION =
  'Document automation that drafts contracts, proposals and letters from your templates and data, routes them for approval and e-signature, and files them.';

const pillar: ServiceContent = {
  slug: 'document-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'document automation, document automation services, automated document generation, document generation automation, document assembly, contract automation, proposal automation, automate documents from crm, word template automation, e-signature automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Document Automation Services That Draft, Sign and File Your Documents',
      subheading:
        'Document automation is the use of templates, rules and integrations to produce and handle business documents without assembling them by hand: filling contracts, proposals, quotes and letters with data from your CRM or forms, routing them for approval and e-signature, and filing the signed copy in the right place. Clickmasters builds it on the tools you already use.',
      stats: [
        { label: 'WHAT', value: 'Contracts, proposals, quotes, letters, reports and packs' },
        { label: 'TOOLS', value: 'Word and SharePoint, Google Docs, PandaDoc, DocuSign, your CRM' },
        { label: 'CONTROL', value: 'Approved templates and clauses; people approve and sign' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all solutions', link: '/solutions' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Document Automation at a Glance',
      content: [
        '• **What we do:** design, build and maintain the templates and workflows that produce your business documents, get them approved and signed, and file them where they belong.\n• **Documents out:** proposals, quotes, contracts, engagement and offer letters, onboarding packs, statements, reports and certificates, built from approved templates and the data you already hold.\n• **Documents in:** forms, contracts and files you receive, read and filed; for the software side of reading documents see [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software).\n• **Where it runs:** on the tools you already use, such as Word and SharePoint, Google Docs, PandaDoc, DocuSign and your CRM, connected with Power Automate, n8n or Make.\n• **Who stays in charge:** your team. Templates and clauses are approved by the people who own them, and AI never sends or signs anything on its own.\n• **Start with** a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Document Automation Covers: Documents Out and Documents In',
      content: [
        'Document automation means two different jobs, and buyers often mean one while vendors sell the other:',
        '• **Producing documents (documents out).** A won deal needs a contract, a new hire needs an offer letter, a client needs a monthly report. Someone opens last month\'s version, changes the names and numbers, hopes nothing old is left behind, sends it for approval and signature, and saves it somewhere. This is document generation, also called document assembly, and it is the main focus of this page.\n• **Reading documents (documents in).** Forms, contracts and files arrive and someone has to read them and type the details into a system. This is document processing. We build it too, and the software side is covered by our [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) and [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) pages.',
        'The two meet in the middle. A signed contract that comes back from e-signature is a document in: its dates, values and parties can be read back into your CRM so renewals and invoices happen on time. Supplier bills and customer invoices are a special case with their own controls, covered on our [invoice automation](/solutions/invoice-automation) page.',
        'Done well, document automation means every document starts from an approved template, is filled from one source of data, goes through the right approvals, is signed by the right people in the right order, and ends up filed with a clear name and the right permissions, with a record of each step.',
      ],
      figure: fig(
        'document-flows',
        'Document automation in two directions. Documents out: a trigger such as a won deal, new hire or month end; a draft built from an approved template and data from the CRM or form, with optional AI drafting from approved clauses; review and approval by the document owner; e-signature in the right order; and filing with a clear name, permissions and retention. Documents in: files received, read by document AI, checked, sent for review when unsure, and filed with their data written to your systems.',
        1229,
        'Documents out and documents in: approved templates, one source of data, a record of every step.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'Document Automation We Build',
      subheading:
        'Most projects start with the one document type that takes the most time or carries the most risk, then add the rest.',
      items: [
        {
          title: 'Proposals and Quotes From Your CRM',
          description:
            'Proposals and quotes drafted from the deal, with the right products, prices, terms and contact details, ready for a rep to review and send.',
          icon: 'Target',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Contracts and Engagement Letters',
          description:
            'Contracts assembled from approved clauses, with conditional sections by service, region or deal size, and changes outside the template flagged for review.',
          icon: 'FileText',
          link: '/products/ai-document-data-intelligence/ai-contract-analysis',
        },
        {
          title: 'HR Letters and Onboarding Packs',
          description:
            'Offer letters, contracts of employment and onboarding packs generated from the hiring record, approved, signed and filed to the employee folder.',
          icon: 'Users',
          link: '/solutions/business-process-automation',
        },
        {
          title: 'Reports, Statements and Certificates',
          description:
            'Monthly client reports, account statements and completion certificates produced on a schedule from your systems, checked and sent.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
        {
          title: 'E-Signature and Filing',
          description:
            'Signing order, reminders and expiry set per document, and the signed copy filed with a clear name, the right permissions and its data written back.',
          icon: 'UserCheck',
          link: '/services/ai-workflow-automation',
        },
        {
          title: 'Reading Incoming Documents',
          description:
            'Forms, contracts and files received by email or upload, read by document AI, checked and filed, with uncertain values sent to a person.',
          icon: 'Database',
          link: '/products/ai-document-data-intelligence/ai-document-processing-software',
        },
      ],
    },

    // ========== EXAMPLES ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'ink',
      heading: 'Document Automation Examples: Trigger, Document and Who Checks',
      subheading: 'Common requests from our audits, and where a person stays in the loop.',
      columns: ['Trigger', 'Document produced', 'Who checks'],
      items: [
        {
          title: 'Deal reaches "Proposal" stage in the CRM',
          columns: ['Proposal with scope, pricing table and terms from the deal', 'The account owner before sending'],
        },
        {
          title: 'Proposal accepted',
          columns: ['Contract or engagement letter from the approved clause set, sent for e-signature', 'Legal or the partner if any clause is changed'],
        },
        {
          title: 'Candidate accepts verbally',
          columns: ['Offer letter and contract from the hiring record and salary band', 'The hiring manager and HR'],
        },
        {
          title: 'Contract signed',
          columns: ['Welcome pack, project folder and kickoff email; dates and values written back to the CRM', 'Delivery lead'],
        },
        {
          title: 'Month end',
          columns: ['Client report or account statement from your systems', 'The account owner reviews the draft'],
        },
        {
          title: 'Job marked complete',
          columns: ['Completion certificate or service report with photos and sign-off', 'The site lead'],
        },
        {
          title: 'Renewal date approaching',
          columns: ['Renewal letter or updated contract from the current terms', 'The account owner'],
        },
      ],
    },

    // ========== BY TOOL ==========
    {
      type: 'grid',
      eyebrow: 'By tool',
      tone: 'paper',
      heading: 'Document Automation in Word, Google Docs, PandaDoc, DocuSign and Your CRM',
      subheading:
        'Our rule: build on the document tools your team already uses, so templates stay editable by the people who own them. Features below are as published in December 2026 and depend on your plan.',
      columns: ['Tool', 'What it does well', 'Worth knowing', 'Where we add a workflow'],
      items: [
        {
          title: 'Word, SharePoint and Power Automate',
          columns: [
            'Power Automate\'s "Populate a Microsoft Word template" action fills Word templates from any data source; SharePoint content assembly builds documents from templates',
            'The Word Online (Business) connector is a premium connector in Power Automate, and the action supports plain text, drop-down, image and repeating-section fields but not rich text or check boxes',
            'Conditional clauses, data from non-Microsoft systems, approvals and filing rules',
          ],
        },
        {
          title: 'Google Docs and Drive',
          columns: [
            'Templates, and eSignature in Docs and Drive on eligible Workspace editions once an admin enables it',
            'Signing is simpler than in a dedicated e-signature tool',
            'Filling templates from your CRM or forms, signing order and filing',
          ],
        },
        {
          title: 'PandaDoc',
          columns: [
            'Proposals and quotes with variables, pricing tables and a content library',
            'Content library and CRM integrations are on Business and Enterprise plans; some CRM connections are add-ons',
            'Data from systems without a native integration, and write-back after signing',
          ],
        },
        {
          title: 'DocuSign',
          columns: [
            'Envelopes, templates and signing order; Intelligent Agreement Management adds agreement storage and no-code workflows',
            'API limits apply per account; DocuSign recommends status updates by webhook rather than polling',
            'Creating envelopes from your systems and writing signed data back',
          ],
        },
        {
          title: 'HubSpot and Salesforce',
          columns: [
            'HubSpot quotes from deals, with signatures and payments on Revenue Hub Professional or Enterprise; Salesforce Document Generation from Word and PowerPoint templates',
            'Templates live inside the CRM and suit sales documents best',
            'Non-sales documents, approvals outside the CRM and filing. See [Salesforce document automation](/solutions/document-automation/with-salesforce)',
          ],
        },
      ],
    },

    // ========== TEMPLATES ==========
    {
      type: 'text',
      eyebrow: 'Templates',
      tone: 'secondary',
      heading: 'Templates and Clause Libraries: Where Document Automation Succeeds or Fails',
      content: [
        'The workflow is the easy part. The quality of a document automation system depends on its templates, and most businesses start with dozens of near-identical files, each edited by someone at some point. We fix that first:',
        '• **One master per document type.** Variations by service, region or language become conditional sections in one template, not ten copies that drift apart.\n• **A clause library.** Standard clauses are written once, owned by a named person and reused, so a change to the liability clause happens in one place.\n• **Fields with rules.** Every field has a source, a format and a rule for when it is empty: block the document, ask a person, or use an approved default. A blank in a contract is worse than a delay.\n• **Versions and owners.** Each template has a version, an owner and a change log. Documents record which version they were built from.\n• **Tested like code.** Each template is generated with test data for every combination of conditions before it goes live, and checked as a PDF, because formatting that looks right in Word can break on conversion.',
        'This is also why we keep templates in the tool your team edits, such as Word or Google Docs, rather than in code. The people who own the wording can change it; the workflow only decides which template and which data to use.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: Proposals to Onboarding at a 20-Person Professional Services Firm',
      content: [
        'Take a professional services firm with twenty staff on HubSpot, Microsoft 365 and DocuSign. Each proposal starts from the last one a partner sent, engagement letters are edited by hand, and signed copies live in personal inboxes. Clients sometimes receive the wrong fee table or another client\'s name.',
        '1. **Proposal:** when a deal reaches the proposal stage, a Word proposal is built from the master template with the client, scope, fee table and team from the deal. The partner reviews and edits only the cover note.\n2. **Engagement letter:** when the client accepts, the engagement letter is assembled from the approved clause set for that service. Any change to a standard clause sends it to the managing partner first.\n3. **Signature:** the letter goes to DocuSign with the client signing first and the partner second, with reminders and an expiry date.\n4. **File:** the signed PDF is saved to the client\'s SharePoint folder with a standard name, and the firm\'s copy permissions are set by role.\n5. **Write back:** the signed date, fee and renewal date are written to HubSpot, which starts onboarding and schedules the renewal reminder.\n6. **Onboard:** the welcome pack and request list for the client go out, built from the same data.',
        'Partners review instead of retyping, and every client file has its signed letter in the same place. The same pattern suits [law firms](/industries/ai-automation-for-law-firms), [accounting firms](/industries/ai-automation-for-finance-accounting) and other [professional services](/industries/ai-automation-for-professional-services). This example is an illustration, not a client case.',
      ],
    },

    // ========== WHY IT MATTERS ==========
    {
      type: 'text',
      eyebrow: 'Why it matters',
      tone: 'paper',
      heading: 'What Manual Contracts and Documents Cost',
      content: [
        'World Commerce & Contracting, the contracting profession\'s industry body, said in August 2025 that the average business loses almost 9% of value each year through poor contract management, with the best performers losing about 3% and the worst 15% or more. Much of that loss comes from what happens after the document is signed: missed obligations, renewals and price changes. Documents that are generated from clean data and read back into your systems on signature are the foundation for catching those.',
        'You will see sharper claims quoted everywhere, such as "employees spend half their time on documents" or "21.3% of productivity is lost to document challenges". We could not trace either to a primary study, so we do not use them. In the audit we count your own numbers: how many documents of each type you produce, how long each takes, how often one goes out with an error, and where signed copies end up.',
      ],
    },

    // ========== AI DRAFTING ==========
    {
      type: 'text',
      eyebrow: 'AI drafting',
      tone: 'secondary',
      heading: 'Where AI Helps in Document Automation, and Where It Must Not Decide',
      content: [
        'AI is useful for the parts of a document that are different every time: summarising a discovery call into the scope section of a proposal, drafting a cover letter, suggesting which approved clauses apply, or reading a counterparty\'s changes and highlighting what differs from your template.',
        'It is risky when it writes terms. In a study published in May 2024, Stanford researchers found that leading AI legal research tools gave incorrect or misleading information more than 17% of the time, and one more than 34% of the time. A public database maintained by researcher Damien Charlotin listed 2,390 court and tribunal decisions dealing with AI-hallucinated material as of 2 December 2026. A model that invents a citation can also invent a clause.',
        'So our rules are simple:\n• **AI drafts only from approved material:** your clause library, your service descriptions and the data on the record.\n• **AI never changes legal terms on its own.** Anything outside the approved clauses is highlighted for the document owner.\n• **A person reviews before sending.** AI output is always a draft.\n• **Instructions inside documents are ignored.** A counterparty\'s file can contain text written to steer an AI; reading steps cannot approve, send or sign.',
        'For how AI agents compare with fixed workflow steps, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
      ],
    },

    // ========== E-SIGNATURE LAW ==========
    {
      type: 'text',
      eyebrow: 'E-signature',
      tone: 'paper',
      heading: 'E-Signatures in the US, EU and UK: What the Law Says',
      content: [
        'E-signature is usually the step that makes automation pay off, because it removes printing, scanning and chasing. The legal position, as of December 2026:',
        '• **United States.** Under the ESIGN Act (15 U.S.C. § 7001), a signature, contract or record "may not be denied legal effect, validity, or enforceability solely because it is in electronic form." Consumers must give clear consent to receive records electronically, and some documents are excluded, including wills, family law matters, court documents and certain notices such as foreclosure, eviction and insurance cancellation. Nearly every state has also adopted the Uniform Electronic Transactions Act; New York has its own law.\n• **European Union.** Under Article 25 of the eIDAS Regulation, an electronic signature cannot be denied legal effect solely because it is electronic, and a qualified electronic signature has the equivalent legal effect of a handwritten one. The updated regulation requires member states to offer EU Digital Identity Wallets to citizens by the end of 2026.\n• **United Kingdom.** The Law Commission concluded in September 2019 that an electronic signature is capable in law of being used to execute a document, including a deed. Deeds that need a witness still need the witness to be physically present.',
        'We set the signature type, signing order and evidence trail per document, and flag documents that need a wet signature, a witness or a qualified signature. Your legal adviser decides which documents need which. We do not provide legal advice.',
      ],
    },

    // ========== FILING & RETENTION ==========
    {
      type: 'text',
      eyebrow: 'Filing & retention',
      tone: 'secondary',
      heading: 'Filing, Permissions and Retention for Generated Documents',
      content: [
        'A generated document is only useful if people can find it, and only safe if the wrong people cannot. Filing is designed with the same care as the template:',
        '• **One place per document type,** with a standard name built from the client, document type, date and version.\n• **Permissions by role,** set when the file is created, not after someone remembers. HR letters go where only HR can read them.\n• **Retention rules.** Under Article 5(1)(e) of the GDPR, personal data must be kept no longer than necessary, and Article 32 requires appropriate security measures. UK limited companies must keep company records for six years from the end of the financial year they relate to. US employers covered by 29 CFR 1602.14 must keep hiring records, including applications, for at least one year. We tag each document with its retention rule so it can be reviewed or deleted on time.\n• **Data written back.** Dates, values and parties from signed documents go back to your CRM or HR system, so the document and the record agree.',
        'Retention periods vary by country, document and industry, so confirm them with your adviser.',
      ],
    },

    // ========== READINESS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'paper',
      heading: 'Are Your Documents Ready to Automate? Five Questions',
      content: [
        'Automating messy templates produces mistakes faster. We ask these questions in the audit, in this order, before recommending anything.',
        'If you are still choosing tools, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers tool choice and process design before anything is built.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before automating documents: if there are many versions of the same document in use, agree one master template first; if nobody owns the wording, name an owner for each template and clause; if the data behind the document lives in spreadsheets and inboxes, put it in one system first; if you produce only a few documents of a type each month, use a well-built template without automation; and if a document needs a witness, a wet signature or a qualified signature, confirm the signing method with your adviser first.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Build Document Automation: Six Phases, Each With a Gate',
      content: [
        'Document automation follows the same published process as all our work, from audit to production. Two things matter most here. Before building, we collect every version of each document in use and agree the master template and clause set with the people who own the wording. And before go-live, every template is generated with test data for every combination of conditions and checked as a PDF, including empty fields, long names, other languages and unusual signing orders.',
        'How long each phase takes depends on the number of document types, how many versions need merging and how quickly approvals and access are given, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a document automation project with the gate after each: discovery (document types, versions in use, data sources and where signed copies go), strategy and design (owners approve master templates, clause set, fields, approvals and signing order), development (templates and workflows built in your accounts), testing with every combination of conditions and empty fields, checked as PDF (document owners sign off), deployment one document type at a time, and monitoring of errors, turnaround and template changes.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Documents',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We list document types and volumes, collect the versions in use, find the data sources and see where signed copies end up',
            'Agreement on the first document types and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define master templates, the clause set, fields and their rules, approvals, signing order, filing and retention',
            'Each document owner approves the template and clauses in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build templates in the tool your team edits and the workflows around them, in accounts your business owns',
            'Documents generate correctly from test data',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Every condition combination, empty and long fields, other languages, signing orders and filing permissions, checked as PDF',
            'Document owners sign off on output and routing',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live one document type at a time, with old templates retired as new ones replace them',
            'A named owner for each template and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review generation errors, turnaround, edits made after generation and template change requests. Scope and terms are agreed per project',
            'Regular review and the next document type',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: How to Tell If Document Automation Is Working',
      content: [
        'Prices, services, laws and people change, and every change touches a template. These are the measures we review with clients:',
        '• **Edits after generation:** how often people change a generated document before sending, and which sections. Frequent edits mean the template or the data is wrong.\n• **Generation errors:** documents blocked by missing data, and the fields responsible.\n• **Turnaround:** from trigger to signed, by document type and by step.\n• **Signing:** documents waiting for signature, expired envelopes and declined signatures.\n• **Filing:** signed documents missing from their folder or record.\n• **Template changes:** requests waiting, and templates whose owner has left.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your document, e-signature and workflow tool providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Common Document Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons document automation gets bypassed, and people go back to copying last month\'s file.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Automating every old version',
          columns: [
            'Ten templates for one document drift apart, and nobody knows which clause is current',
            'One master per document type, conditional sections, a clause library with owners',
          ],
        },
        {
          title: 'Trusting the data blindly',
          columns: [
            'A blank field, an old address or the wrong fee table goes straight into a client contract',
            'Rules for every field: block, ask a person or use an approved default; review before sending',
          ],
        },
        {
          title: 'Forgetting what happens after signing',
          columns: [
            'Signed copies stay in inboxes, the CRM never hears about it, renewals and obligations are missed',
            'Filing, permissions and data write-back designed as part of the workflow, not left to people',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common document automation mistakes: automating every old version, avoided with one master template per document type, conditional sections and an owned clause library; trusting the data blindly, avoided with rules for every field and a review before sending; and forgetting what happens after signing, avoided by designing filing, permissions and data write-back into the workflow.',
        977
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Document Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one project is a single proposal template filled from your CRM, and another is contracts, HR letters and reports across several entities and languages. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. Document, e-signature and workflow subscriptions are paid by you directly to each provider, so there is no per-document mark-up.',
        'What moves the cost:',
        '• **Number of document types and versions.** Merging ten versions into one master takes longer than building one template.\n• **Conditional logic.** Clauses that change by service, region, language or deal size need design and testing for every combination.\n• **Data sources.** Each CRM, HR, finance or form tool adds connections.\n• **Signing and filing.** Several signers, witnesses, qualified signatures or strict filing rules add steps.\n• **AI drafting.** Drafting from approved clauses needs the clause library first and review rules after.\n• **Reading documents in.** Extracting data from incoming files adds document AI and review steps.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your documents, templates and tools, tell you which document type to automate first and what to leave alone, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Us on Document Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your document types, templates and tools, with a plain answer on what to automate first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Template clean-up',
          columns: [
            'Master templates and a clause library agreed with the owners, ready to automate or use by hand',
            'Businesses with many versions of the same document',
          ],
        },
        {
          title: 'Single document workflow',
          columns: [
            'One document type automated end to end: data, template, approval, signature, filing and write-back',
            'Teams that want proof before going further',
          ],
        },
        {
          title: 'Document automation programme',
          columns: [
            'Several document types and incoming documents on one set of templates, data and rules',
            'Businesses producing contracts, HR letters and reports at volume',
          ],
        },
        {
          title: 'Ongoing improvement',
          columns: [
            'Regular review of the measures above, with template changes as prices, services and rules change',
            'Teams whose offers or terms change often',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When We Are Not the Right Fit',
      content: [
        'We would rather say no early than automate documents your team does not trust. We are probably not the right partner if:',
        '• **You need the legal wording written.** We automate approved templates; your lawyers own the terms.\n• **You produce only a few documents of a type each month.** A well-built template used by hand is enough.\n• **You want AI to write and send contracts without review.** Every document we automate can be reviewed before it goes out, and AI never sends or signs.\n• **You need a document management system migration.** We file into your existing systems; we do not migrate large archives between platforms.\n• **You are replacing your CRM or document platform right now.** Automate after the move.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Mail Merge, a Document Tool, a Legal Ops Consultant or Clickmasters',
      subheading: 'Four common routes to faster documents, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Mail merge or copy-and-edit',
          columns: [
            'No new tools, and people already know how',
            'Errors come from old text and wrong data; nothing routes approval, signature or filing',
          ],
        },
        {
          title: 'Subscribe to a document generation tool',
          columns: [
            'Quick to start for proposals or quotes, with good editors and e-signature',
            'Often covers one document type well; other documents, data sources and filing are left to you',
          ],
        },
        {
          title: 'Hire a legal operations consultant',
          columns: [
            'Strong on clause libraries, contract policy and review processes',
            'May not build the data connections, workflows and filing behind them',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Templates, data, approvals, signature, filing and write-back designed together, on tools you own',
            'Costs more up front than one template. Needs time from document owners to agree wording and test',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **Document automation by platform:** [Salesforce](/solutions/document-automation/with-salesforce), [Airtable](/solutions/document-automation/with-airtable) and [self-hosted n8n](/solutions/document-automation/with-n8n).\n• **Reading documents:** [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software), [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing), [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software), [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis) and the [document and data intelligence](/products/ai-document-data-intelligence) range.\n• **Next to document automation:** [invoice automation](/solutions/invoice-automation), [CRM automation](/solutions/crm-automation), [reporting automation](/solutions/reporting-automation) and [business process automation](/solutions/business-process-automation).\n• **Services:** [robotic process automation](/services/robotic-process-automation), [AI workflow automation](/services/ai-workflow-automation) and [data and integration](/services/data-and-integration).\n• **Platforms and guides:** [n8n automation](/platforms/n8n-automation-services), [Airtable automation](/platforms/airtable-automation-services) and [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Document Automation FAQs',
      items: [
        {
          title: 'What is document automation?',
          description:
            'Document automation uses templates, rules and integrations to produce and handle business documents without assembling them by hand. Contracts, proposals, quotes and letters are filled with data from your CRM or forms, routed for approval and e-signature, and filed with the right name and permissions. It can also read incoming documents and write their data into your systems.',
        },
        {
          title: 'What is the difference between document automation and document processing?',
          description:
            'Document automation usually means producing documents: filling approved templates with data, then approving, signing and filing them. Document processing means reading documents you receive and extracting their data. Many businesses need both, joined in the middle: a signed contract is generated from a template, then its dates and values are read back into the CRM.',
        },
        {
          title: 'Which documents can be automated?',
          description:
            'Any document that follows a pattern and draws on data you already hold: proposals, quotes, contracts, engagement and offer letters, onboarding packs, client reports, account statements, completion certificates and renewal letters. Documents written from scratch every time benefit less, though AI can still help draft parts for a person to review.',
        },
        {
          title: 'Can you automate documents in Microsoft Word?',
          description:
            'Yes. Power Automate can fill Word templates from almost any data source, and SharePoint content assembly can build documents from templates. Templates stay in Word, so the people who own the wording can edit them. We add the conditional clauses, approvals, e-signature and filing around them.',
        },
        {
          title: 'Can documents be generated from our CRM?',
          description:
            'Yes. A deal, contact or project record can fill a proposal, quote or contract with the right client, products, prices and terms. HubSpot and Salesforce have their own quote and document tools, and we connect other tools such as Word, Google Docs, PandaDoc or DocuSign to your CRM when they fit better.',
        },
        {
          title: 'Are electronic signatures legally binding?',
          description:
            'In most cases, yes. The US ESIGN Act and Article 25 of the EU eIDAS Regulation say a signature cannot be denied legal effect just because it is electronic, and the UK Law Commission has said e-signatures can validly execute documents. Some documents are excluded or need a witness or a qualified signature. Your legal adviser should confirm which.',
        },
        {
          title: 'Can AI write our contracts?',
          description:
            'AI can draft the parts that change every time, such as a scope summary or cover letter, and suggest which approved clauses apply. It should not write legal terms on its own: studies of AI legal tools have found incorrect answers in a significant share of cases. We let AI draft only from approved material, and a person reviews every document before it is sent.',
        },
        {
          title: 'How do you stop errors in generated documents?',
          description:
            'With rules for every field and testing before go-live. Each field has a source, a format and a rule for when it is empty: block the document, ask a person or use an approved default. Every template is generated with test data for every combination of conditions and checked as a PDF, and documents are reviewed before sending.',
        },
        {
          title: 'Where are generated documents stored?',
          description:
            'In the systems you already use, such as SharePoint, Google Drive or your document management system, with a standard name, permissions set by role when the file is created, and a retention rule. Key data from signed documents is written back to your CRM or HR system so the document and the record agree.',
        },
        {
          title: 'Do we need a document generation tool like PandaDoc?',
          description:
            'Not always. If your team works in Word or Google Docs and signs with DocuSign or Google eSignature, we can build on those. A dedicated tool such as PandaDoc suits sales teams sending many proposals and quotes with pricing tables. We recommend the tool in the audit based on your documents, not on a partnership.',
        },
        {
          title: 'How much does document automation cost?',
          description:
            'It depends on the number of document types and versions, conditional logic, data sources, signing and filing rules, AI drafting and whether incoming documents are read too. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit, and software subscriptions are paid by you directly.',
        },
        {
          title: 'How long does a document automation project take?',
          description:
            'It depends on how many document types there are, how many versions need merging into one template and how quickly owners approve the wording. A single proposal template filled from a CRM is much quicker than contracts across several entities and languages. We go live one document type at a time, and the timeline is agreed in your proposal.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Which Documents Should Write Themselves',
      subheading:
        'Book a free automation audit. We look at the documents your team produces and receives, the templates and tools behind them, and where errors and delays happen, then send back which document to automate first, how approval, signing and filing should work, and a scoped proposal. If automation is not worth it yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/document-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const documentAutomation: SolutionPageContent = {
  url: '/solutions/document-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'document automation',
  sections: {},
  relatedSolutions: [
    { slug: 'invoice-automation', title: 'Invoice Automation', description: 'Capture, check, approve and post bills, and create, send and chase customer invoices.' },
    { slug: 'business-process-automation', title: 'Business Process Automation', description: 'Connect approvals, hand-offs, and back-office tasks into controlled end-to-end workflows.' },
    { slug: 'reporting-automation', title: 'Reporting Automation', description: 'Pull finance and operational data into consistent, scheduled reports without manual spreadsheet work.' },
  ],
  page: { schema: { name: 'Document Automation', serviceType: 'Document Automation' }, blocks: [] },
  pillar,
};
