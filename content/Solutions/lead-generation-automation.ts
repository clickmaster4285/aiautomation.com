// content/Solutions/lead-generation-automation.ts
// Solution hub: /solutions/lead-generation-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/lead-generation-automation/for-<industry> (noindex) and
// /with-hubspot, /with-salesforce.
// Primary keyword: "lead generation automation" (bare), angled on examples by lead source and business model, the lead
// pipeline from source to sales outcome, finding where leads leak, routing, enrichment and sending results back to ad
// platforms: "lead generation automation examples", "automated lead generation", "lead capture automation",
// "lead routing automation", "lead enrichment automation", "automate lead generation", "offline conversion tracking".
// Not targeted here (link, do not target): "AI lead generation services/agency" and "AI lead qualification"
// (/services/ai-lead-generation), "AI lead generation tools" (/products/ai-sales-crm/ai-lead-generation-tools),
// "lead management software" (/products/ai-sales-crm/ai-lead-management-software), qualified lead to deal
// (/solutions/sales-automation), nurture and consent journeys (/solutions/marketing-automation), record hygiene
// (/solutions/crm-automation). Inbound and opted-in leads only: no bought lists, scraping, cold email or LinkedIn automation.
// See content/seo-content/lead-generation-automation-solution-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/lead-generation-automation-solution-seo/.
// Diagrams: scripts/content-images/pages/lead-generation-automation-solution.mjs (the service page has its own script).
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/lead-generation-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'Lead Generation Automation Examples | Clickmasters';
const DESCRIPTION =
  'Lead generation automation explained with examples by lead source: capture, matching, enrichment, routing and sending results back to your ad platforms.';

const pillar: ServiceContent = {
  slug: 'lead-generation-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'lead generation automation, lead generation automation examples, automated lead generation, automate lead generation, lead capture automation, lead routing automation, lead enrichment automation, lead generation workflow, offline conversion tracking, lead generation automation tools',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Lead Generation Automation: Examples and Where Your Leads Leak',
      subheading:
        'Lead generation automation moves every new enquiry from the place it arrives to the person who should answer it, without anyone copying, chasing or guessing. It captures the lead, matches it to records you already have, fills in the gaps, sends it to the right owner and reports the result back to the channel that produced it. This page shows how that works for each lead source and type of business, where leads usually go missing, and how to fix the first leak.',
      stats: [
        { label: 'WHAT', value: 'Every lead from source to the right owner' },
        { label: 'COVERS', value: 'Capture, matching, enrichment, routing, feedback' },
        { label: 'LEADS', value: 'Inbound and opted-in only' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See AI lead generation services', link: '/services/ai-lead-generation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Lead Generation Automation at a Glance',
      content: [
        '• **What it is:** the connections and rules that take each new lead from its source, such as a form, an ad, a call or an event, to one clean record and the right person, then report what happened next.\n• **Common examples:** quote forms that reach the nearest branch, ad leads that land in the CRM in seconds, trade-show scans that are matched and followed up the same day, and sales outcomes sent back to Google and Meta.\n• **Where leads leak:** slow or missing imports, duplicates, leads routed to people who are away, no follow-up after the first attempt, and ad platforms optimising for form fills instead of customers.\n• **What it is not:** buying lists, scraping profiles or sending cold email at volume. We only work with leads who contacted you or agreed to hear from you.\n• **What people keep:** the conversation, the judgement on fit and every promise about price or delivery.\n• **If you want AI to reply and qualify:** see our [AI lead generation](/services/ai-lead-generation) service or start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== THE PIPELINE ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'paper',
      heading: 'The Lead Pipeline: From Source to Sales Outcome in Ten Steps',
      content: [
        'Most businesses already generate leads. What lets them down is the stretch between a lead arriving and a person talking to them. Lead generation automation covers that stretch in two halves.',
        '• **From source to record.** The lead is captured from its source the moment it arrives, matched against existing contacts and companies so it is not duplicated, stored with its source and consent, enriched with the details the form did not ask for, and scored on fit.\n• **From record to result.** It is routed to an owner by your rules, the owner is alerted and makes contact, follow-up tasks keep going until there is an answer, the outcome is logged, and the result is sent back to the ad platform or channel that produced the lead.',
        'The conversation itself, such as an instant reply or an AI assistant asking qualifying questions, is covered by our [AI lead generation](/services/ai-lead-generation) service. What happens once a lead is worth a sales conversation belongs to [sales automation](/solutions/sales-automation), and keeping records accurate over time to [CRM automation](/solutions/crm-automation).',
      ],
      figure: fig(
        'lead-pipeline',
        'The lead pipeline in two halves. From source to record: the lead is captured from a form, ad, call or event the moment it arrives; matched against existing contacts and companies; stored with its source and consent; enriched with the details the form did not ask for; and scored on fit. From record to result: it is routed to an owner by your rules; the owner makes contact, which stays with a person; follow-up tasks continue until there is an answer; the outcome is logged; and the result is reported back to the ad platform or channel that produced the lead. Everything runs inside your own CRM and accounts.',
        1229,
        'Automation handles the hand-offs. A person still makes the contact.'
      ),
    },

    // ========== THREE MEANINGS ==========
    {
      type: 'grid',
      eyebrow: 'Three meanings',
      tone: 'secondary',
      heading: 'Automated Lead Generation Means Three Different Things',
      subheading:
        'Search for "automated lead generation" and you will find three quite different activities. They carry very different risks.',
      columns: ['Activity', 'What it involves', 'Where we stand'],
      items: [
        {
          title: 'Handling the leads you already attract',
          columns: [
            'Forms, ad lead forms, calls, chat, events and referrals captured, matched, routed and followed up',
            'This is what we build',
          ],
        },
        {
          title: 'Feeding results back to ad platforms',
          columns: [
            'Sending which leads became customers to Google, Meta or LinkedIn so they find more people like them',
            'We build this, with consent rules respected',
          ],
        },
        {
          title: 'Cold prospecting at volume',
          columns: [
            'Buying or scraping contact lists, then sending automated email or LinkedIn messages to strangers',
            'We do not do this. It risks your domain, your accounts and fines',
          ],
        },
      ],
    },

    // ========== EXAMPLES BY SOURCE ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'ink',
      heading: 'Lead Generation Automation Examples by Lead Source',
      subheading:
        'Each source needs its own connection and its own rules. These are the ones our clients have most often, with the trap each one hides.',
      columns: ['Lead source', 'What the automation does', 'Watch out for'],
      items: [
        {
          title: 'Website quote and contact forms',
          columns: [
            'Creates or updates the contact, stores the page and campaign it came from, and routes by service and location',
            'Forms on old landing pages that still send to an inbox nobody reads',
          ],
        },
        {
          title: 'Google Ads lead forms',
          columns: [
            'Pulls each lead into the CRM in seconds through a webhook, with the campaign and keyword attached',
            'Leads left to download as a file from Google Ads, days late',
          ],
        },
        {
          title: 'Meta Instant Forms',
          columns: [
            'Sends Facebook and Instagram form leads straight to the CRM with the Meta Lead ID stored for later reporting',
            'Short forms bring more leads of lower quality; route and report on outcome, not volume',
          ],
        },
        {
          title: 'LinkedIn Lead Gen Forms',
          columns: [
            'Syncs leads from LinkedIn ads into the CRM through LinkedIn\'s own integration',
            'This is a permitted ad product. Automating a personal LinkedIn account is not',
          ],
        },
        {
          title: 'Events, webinars and trade shows',
          columns: [
            'Imports registrations and badge scans, matches them to existing accounts and creates follow-up tasks the same day',
            'Lists arriving weeks later in a spreadsheet, with consent unclear',
          ],
        },
        {
          title: 'Phone calls and missed calls',
          columns: [
            'Logs every call against the contact, creates a lead for unknown numbers and a call-back task for missed calls',
            'Calls tracked in the phone system but never reaching the CRM',
          ],
        },
        {
          title: 'Partner and customer referrals',
          columns: [
            'Gives partners a simple form, credits the referrer and tells them when the lead is contacted',
            'Referrals sent to one person\'s inbox and lost when they leave',
          ],
        },
        {
          title: 'Directory and marketplace enquiries',
          columns: [
            'Reads enquiry emails from listing sites, extracts the details and creates a lead with the right source',
            'Each site sends a different format, which breaks fixed parsing rules',
          ],
        },
      ],
    },

    // ========== EXAMPLES BY BUSINESS ==========
    {
      type: 'grid',
      eyebrow: 'By business',
      tone: 'secondary',
      heading: 'How Lead Generation Automation Looks in Different Businesses',
      subheading: 'The stages are the same everywhere. What changes is where leads come from and what decides who should answer.',
      columns: ['Business', 'Typical lead flow and routing', 'What stays with a person'],
      items: [
        {
          title: 'B2B services',
          columns: [
            'Forms, referrals and events; existing accounts go to their owner, new ones by region or sector',
            'The first call and the proposal',
          ],
        },
        {
          title: 'Software and SaaS',
          columns: [
            'Trial sign-ups and demo requests; product usage decides when a sign-up becomes a sales lead',
            'Deciding when to step in on a trial',
          ],
        },
        {
          title: 'Home services and trades',
          columns: [
            'Quote forms, ad leads and calls; routing by postcode, job type and crew availability',
            'Site visits and the quote itself',
          ],
        },
        {
          title: 'Law and accounting firms',
          columns: [
            'Enquiry forms and referrals; routing by practice area, with a conflict check before contact',
            'Accepting the client and any advice',
          ],
        },
        {
          title: 'Education and training',
          columns: [
            'Course enquiries, open-day sign-ups and applications; routing by course and intake date',
            'Admissions decisions',
          ],
        },
        {
          title: 'Clinics and healthcare providers',
          columns: [
            'Appointment and treatment enquiries; routing by service and location, with minimal health data in forms',
            'Anything clinical',
          ],
        },
        {
          title: 'Manufacturers and distributors',
          columns: [
            'Quote requests, distributor referrals and trade shows; routing by product line, territory and order size',
            'Pricing, lead times and technical answers',
          ],
        },
      ],
    },

    // ========== LEAK AUDIT ==========
    {
      type: 'text',
      eyebrow: 'Finding the leaks',
      tone: 'paper',
      heading: 'Where Leads Leak: Six Checks Before You Automate Anything',
      content: [
        'The best first project is rarely "automate lead generation". It is fixing the one place where most leads go missing. We run these six checks on the last few months of leads with every client, because each one points to a different fix:',
        '• **Arrival.** Compare the leads each source says it sent with the leads in your CRM. Any gap means a broken or manual import.\n• **Duplicates.** Count leads that already existed as contacts or customers. A high share means matching rules are missing, and two people may be calling the same person.\n• **Ownership.** Count leads with no owner, or owned by someone who has left or is away.\n• **First contact.** Measure the time from arrival to the first real contact, by source and by hour of the day. Nights, weekends and busy weeks are where most delays hide.\n• **Follow-up.** Count leads that had one attempt and nothing after it.\n• **Outcome.** Check whether the result of each lead, won, lost or not a fit, is recorded and sent back to the channel that produced it.',
        'Start where the most leads are lost and the fix is simplest. Our [AI lead generation](/services/ai-lead-generation) page explains why speed of first contact matters so much. For a step-by-step version of these checks with a scorecard, see our [inbound lead funnel audit guide](/blog/inbound-lead-funnel-audit).',
      ],
      figure: fig(
        'leak-checks',
        'Six checks for finding where leads leak, with how to spot each and the usual fix. Arrival: the leads a source sent do not match the leads in the CRM; fix with a direct connection for each source. Duplicates: new leads already exist as contacts or customers; fix with matching rules on email, phone and company domain. Ownership: leads have no owner or an owner who is away; fix with routing rules and a fallback owner. First contact: long gaps at night, at weekends or in busy weeks; fix with instant alerts and an out-of-hours reply. Follow-up: one attempt and nothing after; fix with follow-up tasks until there is an answer. Outcome: results are not recorded or sent back; fix with required outcome fields and conversion uploads.',
        1133
      ),
    },

    // ========== THE LEAD RECORD ==========
    {
      type: 'text',
      eyebrow: 'The lead record',
      tone: 'secondary',
      heading: 'What Every Lead Record Needs Before Anyone Calls',
      content: [
        'Automation is only as good as the record it creates. Before building, we agree the fields every lead must carry and which system owns each one:',
        '• **Source and campaign.** Where the lead came from, down to the ad, keyword or page, plus the click ID from Google, Meta or LinkedIn where there is one. Without it, you cannot tell which spending works.\n• **Consent.** What the person agreed to, when, on which form and with what wording, kept with the record. Canada\'s regulator, the CRTC, has said the date consent was obtained is essential to proving it.\n• **Match keys.** Email, phone number in one format and company domain, so new leads are matched to existing contacts and accounts instead of duplicated.\n• **Owner and status.** One owner at all times, and a status that says where the lead is, not just "new".\n• **Outcome and reason.** Won, lost or not a fit, with a reason from a fixed list, so reporting and ad feedback work.',
        'Our [CRM automation](/solutions/crm-automation) page covers keeping these fields accurate after the lead is created. For leads who arrive through chat or a phone call, our guide to [multichannel lead qualification](/blog/automated-lead-qualification-chat-phone) shows how each channel fills the same record.',
      ],
    },

    // ========== ENRICHMENT ==========
    {
      type: 'text',
      eyebrow: 'Enrichment',
      tone: 'paper',
      heading: 'Lead Enrichment: Shorter Forms and Better Routing, With Care',
      content: [
        'Enrichment fills in details the lead did not give you, usually company size, industry, location and job title, from a data provider. It lets you keep forms short and still route by region or company size. Done carelessly, it adds wrong data and legal risk.',
        '• **Use it for routing and fit, not for guessing.** Company details are generally more reliable than personal ones. Treat a job title or phone number from a provider as unconfirmed until the lead confirms it.\n• **Keep provider data separate.** Store it in its own fields with the provider and date, so it never overwrites what the person told you.\n• **Tell people.** Under GDPR Article 14, when you collect personal data about someone from another source, you must give them the required information within a reasonable period and at the latest within one month, or at your first communication with them if that is sooner. Your privacy notice and first email can cover this.\n• **Pay for what you use.** Most providers bill per record or per data point, so enrich only leads that pass basic checks, and only once.',
      ],
    },

    // ========== ROUTING ==========
    {
      type: 'grid',
      eyebrow: 'Routing',
      tone: 'ink',
      heading: 'Lead Routing Automation: Six Methods and When Each Works',
      subheading: 'Most businesses combine two or three. Every method needs a fallback owner for leads that match no rule.',
      columns: ['Method', 'Works when', 'Watch out for'],
      items: [
        {
          title: 'Existing owner first',
          columns: [
            'The lead belongs to a company or contact you already work with',
            'Needs reliable matching on company domain, or the account owner never sees it',
          ],
        },
        {
          title: 'Territory',
          columns: [
            'Teams are split by region, postcode or country',
            'Leads with no address; enrichment or a default owner fills the gap',
          ],
        },
        {
          title: 'Product or service line',
          columns: [
            'Different specialists sell different things',
            'Leads asking about two things at once',
          ],
        },
        {
          title: 'Round robin',
          columns: [
            'Several people do the same job and leads should be shared fairly',
            'People on leave or at capacity still receiving leads',
          ],
        },
        {
          title: 'Size or fit tier',
          columns: [
            'Larger or better-fit leads go to senior staff, smaller ones to a team or self-service',
            'A scoring model nobody has checked against real outcomes',
          ],
        },
        {
          title: 'Availability and hours',
          columns: [
            'Leads must reach someone who is working right now, across time zones or shifts',
            'Calendars and working hours must be kept up to date',
          ],
        },
      ],
    },

    // ========== FEEDBACK TO AD PLATFORMS ==========
    {
      type: 'text',
      eyebrow: 'Closing the loop',
      tone: 'secondary',
      heading: 'Sending Lead Outcomes Back to Google, Meta and LinkedIn',
      content: [
        'Ad platforms learn from the conversions you report. If the only thing they see is a form submission, they look for more people who fill in forms, including people who never buy. Sending back which leads became qualified or became customers lets them aim for those instead. This is one of the most valuable and most often skipped parts of lead generation automation.',
        '• **Google Ads.** Offline conversion imports and enhanced conversions for leads let you upload results from your CRM, matched by the click ID (GCLID) or by hashed email and phone. Google recommends sending the click ID where possible, even with enhanced conversions set up. Google has said that from 15 June 2026 these uploads move to its Data Manager API.\n• **Meta.** The Conversions API for CRM sends lead stages from your CRM back to Meta, matched by the Meta Lead ID stored when the lead arrived. Meta\'s documentation, as of December 2026, lists conditions for optimising on it, including at least 200 leads a month, uploads at least daily and the chosen stage being reached within 28 days of the lead.\n• **LinkedIn.** LinkedIn\'s Conversions API accepts offline conversions from your CRM in a similar way.\n• **Consent.** In the EEA, Google requires [Consent Mode v2 signals](https://developers.google.com/tag-platform/security/guides/consent) for its measurement and personalisation features since March 2024. Uploads must respect what each person agreed to, and hashed data is still personal data.',
        'The automation is simple once the record carries the click ID, the source and an outcome field. That is why we agree those fields first.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: Lead Generation Automation for a Packaging Supplier',
      content: [
        'Imagine an industrial packaging supplier with three sales regions and an inside sales team. Leads arrive from quote forms on the website, LinkedIn and Google ads, two trade shows a year, distributor referrals and phone calls. Quote forms go to a shared inbox, trade-show scans sit in a spreadsheet for weeks, and ad platforms are optimised for form fills. Here is how the pipeline could work:',
        '• **Capture.** Every source feeds the CRM directly: forms and ad leads within seconds, badge scans uploaded at the end of each show day, distributor referrals through a short partner form, and calls logged by the phone system.\n• **Match.** Each lead is matched on email and company domain. Leads from existing customers go to their account manager with an alert; known prospects are linked to their company instead of duplicated.\n• **Enrich and route.** New companies are enriched with size and location. Leads are routed by region, and large-volume enquiries go to a senior account manager. If the owner is away, the region\'s backup receives it.\n• **Follow up.** The owner gets a task with the enquiry, source and company details. Unanswered leads trigger further tasks, then a manager alert. Trade-show leads get a same-week follow-up task.\n• **Report back.** When a quote is sent or an order is won, the CRM sends that result to Google and LinkedIn with the click ID, so the ads start finding buyers rather than form fillers.',
        'The sales team spends its time on conversations instead of inbox triage, managers can see which sources produce orders, and nothing about pricing or delivery is promised without a person. This example is an illustration, not a client case. Similar pipelines suit [HubSpot](/platforms/hubspot-automation-services) and Salesforce.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Tools',
      tone: 'ink',
      heading: 'Lead Generation Automation Tools and How Each Bills',
      subheading:
        'Billing bases as published in December 2026. Data providers, CRMs and connection tools are billed separately, so check each part.',
      columns: ['Tool', 'Role in the pipeline', 'How it bills'],
      items: [
        {
          title: 'HubSpot',
          columns: [
            'CRM, forms, workflows, lead routing and company data enrichment. See [HubSpot automation](/platforms/hubspot-automation-services)',
            'Per seat by hub and tier; some AI and data features use HubSpot Credits',
          ],
        },
        {
          title: 'Salesforce',
          columns: [
            'CRM with assignment rules, flows and web-to-lead forms',
            'Per user per month by edition, with paid add-ons',
          ],
        },
        {
          title: 'Pipedrive, Zoho CRM and GoHighLevel',
          columns: [
            'CRMs popular with smaller teams, each with web forms and automation. See [GoHighLevel](/platforms/gohighlevel-automation-services)',
            'Per user or per account per month by plan',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Connect lead sources, enrichment and alerts where no direct integration exists. See [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services)',
            'Tasks, credits or executions per run, on top of the plan',
          ],
        },
        {
          title: 'Enrichment providers such as Apollo, Clay and ZoomInfo',
          columns: [
            'Company and contact details for routing and fit',
            'Credits per record or data point found, often with a seat or annual contract',
          ],
        },
        {
          title: 'Ad platform connections',
          columns: [
            'Lead form webhooks and conversion uploads to Google, Meta and LinkedIn',
            'No charge for the connection; you pay for the ads',
          ],
        },
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'secondary',
      heading: 'What the Evidence Says About Lead Handling',
      content: [
        'Lead generation is full of confident statistics. Few of them hold up. These are the points we are prepared to rely on:',
        '• **Many companies answer slowly.** In "The Short Life of Online Sales Leads", published in Harvard Business Review in March 2011, James Oldroyd, Kristina McElheran and David Elkington audited how firms responded to web leads and concluded that "most companies are not responding nearly fast enough." Measure your own first-contact time before assuming yours is fine.\n• **Bad data is expensive.** Gartner research from 2020 put the average cost of poor data quality at $12.9 million a year per organisation. That is an average across large organisations, not a lead figure, but duplicates, wrong owners and missing sources are data quality problems.\n• **Ad platforms optimise for what you report.** Google and Meta both document that uploading CRM outcomes lets their bidding aim for qualified leads and customers rather than form submissions. Vendors publish their own uplift figures; we do not quote them, because they are not independent.',
        'You will also see claims such as "B2B contact data decays by 30% a year" or "automation doubles conversion". We could not find independent, primary sources for them, so we do not use them. In the audit we measure your own leads.',
      ],
    },

    // ========== RULES ==========
    {
      type: 'text',
      eyebrow: 'Rules',
      tone: 'ink',
      heading: 'Consent and Data Rules for Lead Generation Automation',
      content: [
        'Every automated message and every data source has rules attached. These are the ones our clients meet most often, as of December 2026. For email sending rules, see our [sales automation](/solutions/sales-automation) page.',
        '• **Calls and texts in the US.** The Telephone Consumer Protection Act requires prior express written consent for marketing calls and texts made with an autodialer or an artificial or prerecorded voice, and the FCC confirmed in February 2024 that AI-generated voices count as artificial. On 24 January 2025, in Insurance Marketing Coalition v. FCC, the Eleventh Circuit vacated the FCC\'s "one-to-one" consent rule for leads bought from comparison sites, but consent itself is still required.\n• **Canada.** Under Canada\'s Anti-Spam Legislation (CASL), an enquiry gives implied consent to send commercial messages for six months, and a purchase or contract for two years. After that you need express consent.\n• **United Kingdom.** PECR\'s consent rules for marketing email do not apply to limited companies, but do apply to sole traders and some partnerships. Since 5 February 2026, the Data (Use and Access) Act 2025 lets the ICO fine up to £17.5 million or 4% of global turnover for PECR breaches.\n• **EU and UK data protection.** GDPR applies to named people at businesses. Enriched data needs the Article 14 notice described above, and any legitimate interest you rely on needs a written balancing test.\n• **Scraping and LinkedIn.** LinkedIn\'s User Agreement prohibits scraping and unauthorised automated activity. In November 2022, a US court held that hiQ Labs had breached that agreement, and the case ended in a consent judgment against hiQ in December 2022. LinkedIn\'s own Lead Gen Forms and APIs are the permitted route.\n• **Ad tracking.** EEA consent signals must reach Google through Consent Mode v2, and conversion uploads should only include people whose consent allows it.',
        'We do not provide legal advice. Your legal adviser confirms the rules for your sector and markets.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'From Leak Check to Live Pipeline: Six Phases, Each With a Gate',
      content: [
        'Lead generation automation follows the same published process as all our work. Two things matter most here. Before building, you approve the lead record, the matching rules, the routing rules with their fallback and the consent fields. And at launch, new connections run alongside the old route briefly, so every lead can be checked against both before the old route is switched off.',
        'How long each phase takes depends on the number of sources, the CRM, how easy each source is to connect and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a lead generation automation project with the gate after each: discovery runs the six leak checks on recent leads and lists every source, owner and system; strategy and design set the lead record, matching, routing with fallbacks, consent fields and outcome reporting, approved by the sales lead; development connects each source and builds matching, enrichment, routing, alerts and conversion uploads in your accounts; testing sends real past leads and edge cases through every route until the team signs off; deployment runs alongside the old route briefly so every lead can be checked; and monitoring tracks arrival gaps, duplicates, unowned leads, first-contact time and outcomes by source.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Lead Pipeline',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We run the six leak checks on recent leads and list every source, owner and system',
            'Agreement on the first leak to fix and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define the lead record, matching rules, routing with fallbacks, consent fields and outcome reporting',
            'Your sales lead approves them in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We connect each source and build matching, enrichment, routing, alerts and conversion uploads in your accounts',
            'Test leads flow correctly from every source',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Real past leads and edge cases, such as existing customers, missing fields and out-of-hours leads, go through every route',
            'Your team signs off after checking the results',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'New connections run alongside the old route briefly, then the old route is switched off',
            'A named owner and working failure alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review arrival gaps, duplicates, unowned leads, first-contact time and outcomes by source. Scope and terms are agreed per project',
            'Regular review and the next source or leak',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: Measuring Whether the Pipeline Holds',
      content: [
        'A lead pipeline breaks quietly: a form changes, an access token expires, a rep leaves. These are the measures we review with clients, against the baseline from the leak checks:',
        '• **Arrival gaps:** leads reported by each source compared with leads in the CRM, checked every day.\n• **Duplicates created:** new records that should have been matched.\n• **Unowned or stuck leads:** leads with no owner, or with an owner who has not acted.\n• **First-contact time:** by source, by hour and by owner.\n• **Outcome coverage:** the share of leads with a recorded result and reason.\n• **Results by source:** qualified leads and customers per source, not just lead counts, and whether conversion uploads are being accepted.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your software and data providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Where Lead Generation Automation Goes Wrong: Three Mistakes to Avoid',
      subheading: 'These are the reasons lead pipelines lose leads even after they are automated.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'No matching rules',
          columns: [
            'Every lead becomes a new record, customers are treated as strangers and two people call the same person',
            'Match on email, phone and company domain before creating anything',
          ],
        },
        {
          title: 'Routing to people who are not there',
          columns: [
            'Leads go to someone on leave, at capacity or gone, and sit untouched',
            'Check availability, set a fallback owner and alert when a lead is not picked up',
          ],
        },
        {
          title: 'Reporting form fills to ad platforms',
          columns: [
            'Ads find more people who fill in forms but never buy, and cost per customer rises',
            'Send qualified leads and customers back as conversions, with the click ID',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three mistakes that make lead generation automation lose leads: no matching rules, so every lead becomes a new record and two people may call the same person, avoided by matching on email, phone and company domain before creating anything; routing to people who are not there, so leads sit with someone on leave or gone, avoided by checking availability, setting a fallback owner and alerting when a lead is not picked up; and reporting form fills to ad platforms, so ads find people who never buy, avoided by sending qualified leads and customers back as conversions with the click ID.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Drives the Cost of Lead Generation Automation',
      content: [
        'We do not publish fixed prices, because one project connects two forms to a CRM and another joins eight sources, three regions and conversion reporting to three ad platforms. Every proposal ties the fee to concrete deliverables. Software and data are paid by you directly to each provider, with no mark-up.',
        'What moves the cost:',
        '• **The number of lead sources.** Each needs its own connection, field mapping and tests.\n• **The state of your CRM.** Duplicates, missing owners and unused fields need cleaning before automation helps.\n• **Routing rules.** A single round robin is simple; territories, account ownership, tiers and availability together take longer to design and test.\n• **Enrichment.** Choosing a provider, mapping its fields and controlling spend adds work and running cost.\n• **Conversion reporting.** Each ad platform needs click IDs captured, outcome fields agreed and uploads tested.\n• **Markets and consent.** Selling into several countries means more consent fields and checks.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We run the leak checks on your recent leads, tell you which leak to fix first and send a scoped proposal if there is a fit.',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When Lead Generation Automation Is the Wrong Answer',
      content: [
        'We would rather say no early than automate a pipeline nobody uses. Lead generation automation is probably not right if:\n• **You have very few leads.** If a handful arrive each week and one person handles them well, a shared inbox and a checklist may be enough.\n• **You want leads created for you.** We handle demand you already attract. We do not buy lists, scrape platforms or send cold email or LinkedIn messages.\n• **Nobody owns the leads.** If no one is responsible for following up, automation only moves the pile faster.\n• **You are changing CRM right now.** Automate after the move. See [CRM automation](/solutions/crm-automation).\n• **The real problem is the offer or the ads.** If leads arrive quickly and are followed up well but rarely buy, the fix is in marketing, not plumbing. See [marketing automation](/solutions/marketing-automation).',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **AI replies and qualification:** [AI lead generation](/services/ai-lead-generation), [AI chatbots](/solutions/ai-chatbots) and [AI voice agents](/solutions/ai-voice-agents).\n• **Software:** [AI lead generation tools](/products/ai-sales-crm/ai-lead-generation-tools), [AI lead management software](/products/ai-sales-crm/ai-lead-management-software) and [AI sales CRM](/products/ai-sales-crm).\n• **By CRM:** [lead generation automation with HubSpot](/platforms/hubspot-automation-services) and with Salesforce.\n• **Related solutions:** [sales automation](/solutions/sales-automation), [marketing automation](/solutions/marketing-automation), [CRM automation](/solutions/crm-automation) and [appointment booking automation](/solutions/appointment-booking-automation).\n• **Guides:** [trade show lead follow-up](/blog/trade-show-lead-follow-up-automation), [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) and [sales automation vs marketing automation](/blog/sales-automation-vs-marketing-automation).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Lead Generation Automation FAQs',
      items: [
        {
          title: 'What is lead generation automation?',
          description:
            'Lead generation automation is the set of connections and rules that take each new lead from its source, such as a form, ad, call or event, into one clean record in your CRM, match it to existing contacts, fill in missing details, route it to the right owner, keep follow-up going and report the result back to the channel that produced it.',
        },
        {
          title: 'What are examples of lead generation automation?',
          description:
            'Common examples are quote forms routed to the nearest branch, Google and Meta ad leads that reach the CRM in seconds, trade-show scans matched to existing accounts and followed up the same week, missed calls turned into call-back tasks, partner referrals credited automatically, and won deals sent back to ad platforms as conversions.',
        },
        {
          title: 'How do I automate lead generation?',
          description:
            'Start by checking where leads leak today: leads that never reach the CRM, duplicates, leads with no owner, slow first contact, no follow-up and no recorded outcome. Fix the biggest leak first, usually by connecting each source directly to the CRM with matching and routing rules, then add follow-up tasks and outcome reporting.',
        },
        {
          title: 'Is automated lead generation the same as cold outreach?',
          description:
            'No. The term is used for both, but they are different. Handling the leads you already attract is low risk and usually the biggest gain. Cold prospecting from bought or scraped lists risks email deliverability, platform bans and fines. We only build for inbound leads and people who agreed to hear from you.',
        },
        {
          title: 'What is lead routing automation?',
          description:
            'Lead routing automation assigns each new lead to an owner using rules such as existing account owner, territory, product line, round robin, lead size or who is working right now. Good routing always has a fallback owner and an alert when a lead is not picked up, so no lead waits with someone who is away.',
        },
        {
          title: 'What is lead enrichment and is it legal?',
          description:
            'Lead enrichment fills in details the lead did not give you, such as company size, industry or location, from a data provider. It is legal in most places when done properly. Under GDPR Article 14 you must tell people about data collected from other sources within a month or at your first contact, and enriched data should be kept separate from what the person told you.',
        },
        {
          title: 'Why should we send lead outcomes back to Google and Meta?',
          description:
            'Ad platforms optimise for the conversions you report. If they only see form submissions, they find more people who fill in forms, including people who never buy. Uploading which leads became qualified or became customers, matched by click ID or hashed contact details, lets their bidding aim for buyers instead.',
        },
        {
          title: 'Can you automate LinkedIn lead generation?',
          description:
            'We can connect LinkedIn Lead Gen Forms and LinkedIn conversion reporting to your CRM, because they are LinkedIn\'s own ad products. We do not automate personal LinkedIn accounts or scrape profiles. LinkedIn\'s User Agreement prohibits it, and a US court found in 2022 that hiQ Labs breached that agreement by scraping.',
        },
        {
          title: 'Which tools are used for lead generation automation?',
          description:
            'Usually your CRM, such as HubSpot, Salesforce, Pipedrive or Zoho, for records, forms and routing; Zapier, Make or n8n where sources have no direct integration; an enrichment provider such as Apollo, Clay or ZoomInfo if needed; and the lead form and conversion connections of Google, Meta and LinkedIn.',
        },
        {
          title: 'How is lead generation automation different from sales and marketing automation?',
          description:
            'Lead generation automation covers the path from a lead arriving to the first contact and its outcome. Sales automation covers a qualified lead becoming a signed deal and a handoff. Marketing automation covers nurturing contacts who are not ready to buy. Most businesses need all three, joined in one CRM.',
        },
        {
          title: 'Do we need consent to call or text leads automatically?',
          description:
            'In the US, marketing calls and texts made with an autodialer or an artificial or AI voice need prior express written consent under the TCPA. In Canada, an enquiry gives implied consent for commercial messages for six months. In the UK and EU, PECR and GDPR rules apply. Store the consent wording and date with each lead and ask your legal adviser to confirm the rules for your markets.',
        },
        {
          title: 'How much does lead generation automation cost?',
          description:
            'It depends on the number of lead sources, the state of your CRM, the routing rules, whether you use enrichment, conversion reporting to ad platforms and the markets you sell into. We do not publish fixed prices; every proposal ties the fee to concrete deliverables after a free audit, and software and data are paid by you directly to each provider.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Where Your Leads Are Leaking',
      subheading:
        'Book a free automation audit. We run the six leak checks on your recent leads, from arrival to outcome, then send back which leak to fix first, how the pipeline would work in your own CRM and a scoped proposal. If automation is not the answer, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/lead-generation-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const leadGenerationAutomation: SolutionPageContent = {
  url: '/solutions/lead-generation-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'lead generation automation',
  sections: {},
  relatedSolutions: [
    { slug: 'sales-automation', title: 'Sales Automation', description: 'From a qualified lead to a signed deal, a smooth handoff and a renewal, inside your CRM.' },
    { slug: 'crm-automation', title: 'CRM Automation', description: 'Records, owners, tasks and stages kept accurate and moving without manual updates.' },
    { slug: 'marketing-automation', title: 'Marketing Automation', description: 'Journeys that nurture contacts who are not ready to buy, with consent respected.' },
  ],
  page: { schema: { name: 'Lead Generation Automation', serviceType: 'Lead Generation Automation' }, blocks: [] },
  pillar,
};
