# 08 — Recommended page draft

```
URL:          /services/ai-knowledge-assistants
Title:        AI Knowledge Assistant Development Services | Clickmasters   (58 chars; was 57)
Meta:         AI knowledge assistants that answer staff questions from your own documents in Slack or Teams, cite the source and only show what each person may see.   (150 chars)
H1:           AI Knowledge Assistant Development: Answers From Your Company's Own Documents
Template:     pillar (was the default ServiceTemplate)
Schema:       BreadcrumbList + Service + FAQPage (faqSchema: true, 12 questions)
OG image:     /images/services/ai-knowledge-assistants/og.webp
```

## [CONFIRM] before or soon after publishing

1. **Removed claims.** "Save valuable working time every day", "it is not guessing or generalizing" and "no knowledge silo is left untouched" were removed. Confirm nothing replaces them without evidence.
2. **Sources and channels.** The page names SharePoint, OneDrive, Google Drive, Confluence, Notion, help desk articles and file shares as sources, and Slack, Teams or a web page with single sign-on as channels. Confirm the team builds connectors for each.
3. **"Copilot or platform set-up" engagement.** New on this page (sharing clean-up, test set and roll-out for a licensed assistant). Confirm it is offered.
4. **Scope statements.** Confirm: "our knowledge assistants read and answer; they cannot send email, change records or call other systems"; "we do not build tools that bypass permissions"; "we log questions to improve answers, not to watch people"; search and storage can run in the client's own cloud account.
5. **Live-record lookups.** The page says "we can add such lookups" (HR leave balance, IT ticket status) as a separate build. Confirm.
6. **The property management example** is illustrative, not a client.
7. **Price.** Competitors publish ranges, for example ITRex "$25,000–$35,000 for an MVP" and Akveo "PoC 4 weeks, typically $15K" (file 02). Decide whether to publish a pilot price.

---

# AI Knowledge Assistant Development: Answers From Your Company's Own Documents

**An AI knowledge assistant answers your staff's questions from your own policies, procedures and documents, in Slack, Teams or a web page, and shows the source for every answer. Clickmasters builds knowledge assistants that only show each person what they are already allowed to see, say when the answer is not documented, and point to the person who owns the topic.**

- SharePoint, Google Drive, Confluence, Notion and more
- Slack, Microsoft Teams or a web page
- Each person sees only what they may already open
- Free audit before anything is built

**[Book a Free Automation Audit](/free-automation-audit)** · **[See all AI agents and assistants](/services/ai-agents-and-assistants)**

## AI Knowledge Assistants at a Glance

- **What we build:** internal assistants that answer questions about how your company works, from the documents you already have.
- **Who uses them:** your own staff, such as new starters, support and operations teams, HR and IT help desks and sales. Customer-facing chatbots are a [separate service](/services/ai-chatbots).
- **How answers stay trustworthy:** each answer is written from passages found in your documents, with links to them. If nothing relevant is found, the assistant says so.
- **How access works:** the assistant checks the person's existing permissions in SharePoint, Google Drive or Confluence before it searches.
- **Where it fits:** one part of our [AI agents and assistants](/services/ai-agents-and-assistants) services. Start with a [free automation audit](/free-automation-audit).

## What AI Knowledge Assistant Development Includes

A knowledge assistant is search you can talk to. Instead of guessing which folder or keyword holds the travel policy, a person asks "can I book business class to Singapore?" and gets a short answer with a link to the paragraph it came from. The technique behind it is retrieval-augmented generation (RAG): find the relevant passages first, then write the answer only from them.

Most of the work is not the AI. It is deciding which documents count, keeping permissions intact and making sure someone owns each topic. Our knowledge assistant development covers six parts:

- **Sources:** choosing which libraries, spaces and folders are in scope, and which are left out, such as drafts, archives and personal folders.
- **Permissions:** carrying your existing access rules into search, so a question from sales never returns a passage from an HR file.
- **Indexing:** splitting documents into passages, keeping titles, dates and owners with each one, and updating the index when documents change.
- **Answers:** short answers written from the retrieved passages, with links, and a clear "not documented" when nothing fits.
- **Channel:** Slack, Microsoft Teams or a simple web page with single sign-on, wherever people already ask colleagues.
- **Ownership and review:** a named owner for each topic, a test set of real questions, and a regular review of unanswered and disputed answers.

A knowledge assistant answers from documents, not from live records. "What is our parental leave policy?" is a document question. "How many days of leave do I have left?" needs a connection to your HR system, and "where is my laptop order?" a connection to IT's ticketing tool. We can add such lookups, but they are a different build with their own access checks. If the assistant also needs to take actions, such as raising an IT ticket or updating a record, see [AI agent development](/services/ai-agent-development). If the documents themselves need reading and data extraction, such as invoices or contracts, see [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).

![How a permission-aware knowledge assistant answers: approved sources such as SharePoint, Google Drive and Confluence are indexed with titles, dates and owners; a staff member asks in Slack or Teams; the assistant checks what that person is allowed to open, searches only those passages, answers with links to the sources, says "not documented" and names the topic owner when nothing fits, and logs questions for review.](/images/services/ai-knowledge-assistants/assistant-anatomy-1920.webp)
*Permissions are checked before the search, not after the answer.*

## Knowledge Assistants We Build Most Often

Most projects start with one team and one well-kept set of documents, then add sources and teams once answers are trusted.

- **HR and Policy Assistant ([link](/products/ai-hr-recruitment/ai-hr-automation)):** Leave, expenses, travel, benefits and conduct questions answered from your handbook and policies, with sensitive cases sent to HR.
- **IT Help Desk Assistant:** How-to answers for access, devices and software from your IT guides, with a ticket raised when a person is needed.
- **Support Team Assist ([link](/products/ai-customer-support/ai-customer-support-software)):** Agents ask about policies, products and known issues while on a case, and get answers with the source to check before replying.
- **Sales Enablement Assistant ([link](/products/ai-sales-crm/ai-sales-assistant)):** Product details, approved positioning and answers to common objections from your sales library, without guessing at pricing.
- **Onboarding Assistant:** New starters ask the questions they would otherwise save for a busy colleague, and see who owns each topic.
- **Procedures and SOP Search ([link](/solutions/document-automation)):** Operations, compliance and site teams find the current version of a procedure, not last year's copy in someone's downloads.

## Example: A Policy and Procedures Assistant for a Property Management Company

Take a property management company with offices in several cities. Lease procedures, maintenance contractor lists and HR policies live in SharePoint, some older guides sit in Google Drive, and the same five questions reach the operations manager every day by Teams message.

1. **Scope:** the assistant covers lease procedures, maintenance and contractor policies, and the staff handbook. Legal advice to tenants and anything about named employees stays out.
2. **Sources:** the current procedure library and handbook are in scope. Drafts, archived versions and personal folders are excluded, and the old Drive guides are moved or retired.
3. **Permissions:** office staff see their own region's contractor list; HR policies are visible to everyone, HR casework to no one through the assistant.
4. **Ask:** a property manager asks in Teams, "What notice do we give before entering a tenanted flat for a repair?" The assistant answers from the procedure, quotes the step and links to it.
5. **Not documented:** asked about a situation the procedures do not cover, it says so and names the operations manager as the owner of that topic.
6. **Review:** each month the owners see the questions that had no answer and the answers people marked wrong, and update the documents.

The operations manager now answers the questions the procedures do not cover, and those answers become new documentation. Similar patterns apply in [real estate](/industries/ai-automation-for-real-estate) and [finance and accounting](/industries/ai-automation-for-finance-accounting). This example is an illustration, not a client case.

## Who Can See What: Permission-Aware Retrieval

A knowledge assistant should never show someone a passage they could not open themselves. The usual way to ensure this is to check the person's identity at question time and search only the documents their existing permissions allow. Microsoft describes its own assistant the same way: "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions" (Microsoft Learn, Copilot privacy page, updated November 2026).

That rule protects you only as far as your sharing is right. A spreadsheet shared with "everyone in the company" in 2019 was hard to find before; an assistant finds it in seconds. Microsoft's security guidance says it plainly: "Overshared or poorly governed content can affect Copilot results and increase risk." Its Restricted Content Discovery feature can hide sites from Copilot and search, but Microsoft calls it "a temporary governance control" that "doesn't change existing permissions". The lasting fix is cleaning up sharing.

Custom assistants carry the same risk in a different place. The OWASP Top 10 for LLM Applications (2025 edition) lists vector and embedding weaknesses as LLM08, warns that misaligned access controls can expose "embeddings containing sensitive information", and recommends "permission-aware vector and embedding stores". So we:

- **Review sharing first.** We list sources with "everyone" or public-link sharing, and you decide what to fix before anything is indexed.
- **Index permissions with the content.** Each passage carries the access rules of its source document, and they update when sharing changes.
- **Filter before the model sees anything.** Restricted passages are removed at search time, not hidden in the answer afterwards.
- **Exclude whole areas.** HR casework, legal matters, board papers and personal folders stay out unless you decide otherwise.
- **Test with real accounts.** The test set is run as people with different access, including attempts to reach restricted content.

## How We Keep Knowledge Assistant Answers Accurate

Answering from your own documents, known as retrieval-augmented generation (RAG), reduces made-up answers. It does not remove them. A Stanford study of AI legal research tools built this way, published in the Journal of Empirical Legal Studies in 2025, found that the tools from LexisNexis and Thomson Reuters "each hallucinate between 17% and 33% of the time" on its test questions (2024 versions of the tools). Microsoft's own Copilot documentation says AI responses "aren't guaranteed to be 100% factual". So we design for checking, not blind trust:

- **Sources on every answer.** Each answer links to the passages it used, so people can check before acting, and get used to checking.
- **"Not documented" is an answer.** When nothing relevant is found, the assistant says so and names the topic owner rather than filling the gap from the model's general knowledge.
- **Current versions only.** Drafts and archives are excluded, and each passage keeps its document date, so a 2021 policy is not quoted as current.
- **Owners for topics.** Every area in scope has a named person who fixes wrong or missing answers.
- **A test set.** Before launch we agree a list of real questions and the right answers, including ones the documents do not cover. The assistant must pass it before going live, and again after every change to sources, instructions or model.

## Copilot, a Knowledge Platform or a Custom Assistant?

You may already pay for an assistant that can search your documents. We recommend the simplest route that answers your questions reliably.

| Route | Good fit when | Watch out for |
|---|---|---|
| Microsoft 365 Copilot | Your documents live in SharePoint, OneDrive and Teams. Copilot Chat is included with eligible Microsoft 365 plans; the full Microsoft 365 Copilot licence lists at $30 per user a month on annual billing for enterprise and $21 for Copilot Business (Microsoft, December 2026) | It sees whatever each person can view, so oversharing shows up fast. Custom agents built in Copilot Studio are billed by credits ($200 a month per pack of 25,000), not per seat |
| Google Workspace with Gemini | Your documents live in Google Drive. Business Standard ($14 per user a month on an annual plan) and higher plans include Gemini in Gmail, Docs, Drive and Chat | Business Starter includes Gemini only in Gmail and the Gemini app. Documents held outside Google need another route |
| AI in your wiki or chat tool | Most knowledge sits in one tool, such as Notion (Notion AI is on the Business plan, $20 per seat a month billed monthly), Confluence with Atlassian Rovo, or Slack | Answers come mainly from that one tool. Slack lists enterprise search only on its Enterprise+ plan. Check connector coverage for your other sources |
| Enterprise search platform | A large organisation with many systems and a team to run it. Glean is a common example | No public pricing; Glean's pricing page offers a demo only. A bigger programme than most mid-sized companies need |
| Custom assistant (what we build) | Sources span several systems, you need rules a licensed tool cannot apply, or data must stay in your own cloud account | You pay for the build and model usage, and someone must own the review routine. If a licensed tool passes your test set, use it |

## Is Your Company Ready for an AI Knowledge Assistant? Five Questions

An assistant on top of outdated, contradictory or over-shared documents will repeat their problems quickly and confidently. We ask these questions in the audit, in this order, before recommending a build. The first one stops more projects than any other.

For how assistants and agents differ from fixed workflows, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).

![Five questions before building an AI knowledge assistant: if the answers people need are not written down anywhere, document them first; if documents are outdated or contradictory with no owners, assign owners and clean up first; if sharing permissions are loose, fix sharing before indexing; if your Microsoft 365, Google Workspace or Atlassian plan already includes an assistant, try it on your real questions first; and if answers feed legal, medical, payroll or safety decisions, keep a person checking the source.](/images/services/ai-knowledge-assistants/readiness-questions-1920.webp)

## How We Build a Knowledge Assistant: Six Phases, Each With a Gate

Knowledge assistants follow the same published process as all our work, from audit to production. Two things matter most here. Before building, we collect the real questions people ask colleagues, from help desk tickets and team channels, and check the sharing settings on every source in scope. And before go-live, the assistant must pass the test set with accounts that have different permissions, then runs with one team before it reaches everyone.

How long each phase takes depends on the number and state of your sources, how tidy their permissions are, and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.

![Six phases of an AI knowledge assistant project with the gate after each: discovery (real questions collected, sources and sharing checked), strategy and design (you approve scope, sources, permissions and topic owners), development (sources indexed with permissions, test set written), testing with accounts that have different access (owners sign off), launch with one team (named owner, feedback on) and monitoring of unanswered questions, disputed answers and stale documents.](/images/services/ai-knowledge-assistants/process-phases-1920.webp)

## What Each Phase Delivers for Your Knowledge Assistant

Nothing moves to the next phase until its gate is met.

| Phase | What happens | Gate before the next phase |
|---|---|---|
| 1. Discovery | We collect real questions from tickets and team channels, list the sources that answer them, and check sharing and version control on each | Agreement on the first team, topics and sources |
| 2. Strategy and design | We define scope, excluded content, how permissions are applied, topic owners, the channel and the platform | You approve the design in writing |
| 3. Development | We connect and index sources with their permissions, write the instructions, set up the channel and write the test set | A working assistant in a test environment |
| 4. Testing | The test set is run with accounts that have different access, including questions the documents do not answer and attempts to reach restricted content | Topic owners sign off on answers and access |
| 5. Deployment | Live with one team first, with feedback buttons on every answer, then wider. Documentation handed over | A named owner on your side and a review routine |
| 6. Monitoring and improvement | We review unanswered questions, disputed answers and stale sources, fix documents and re-run the test set. Scope and terms are agreed per project | Regular review and the next team or source |

## Security, Privacy and Compliance for Knowledge Assistants

An internal assistant reads more of your company than any one employee does. These are the risks we design for, with the source for each. Facts were checked in December 2026; rules and vendor terms change, so we re-check them for every project.

- **Oversharing.** The most common real problem, covered above: the assistant respects permissions, so wrong permissions become visible answers. Sharing is reviewed before indexing.
- **Instructions hidden in documents.** OWASP LLM01 (prompt injection) describes "indirect prompt injections" from external sources "such as websites or files", and says RAG and fine-tuning "do not fully mitigate" them. Our knowledge assistants read and answer; they cannot send email, change records or call other systems, and document text is treated as content, never as instructions.
- **Sensitive information.** OWASP LLM02 recommends limiting access to sensitive data "based on the principle of least privilege". Whole areas such as HR casework and legal matters are excluded, and the test set includes attempts to reach them.
- **Personal data under GDPR and UK GDPR.** Personal data in indexed documents, questions and logs is still personal data, so access and erasure requests reach the assistant too. We agree retention for questions and logs up front; Microsoft 365 administrators can set Purview retention policies for Copilot interactions.
- **Model training.** Microsoft says prompts, responses and data accessed through Microsoft Graph "aren't used to train foundation LLMs". OpenAI states that API data has not been used for training by default since 1 March 2023, and Anthropic's commercial terms say it may not train on customer content. Both keep API data for up to 30 days by default.
- **Slack data rules.** Slack's API terms (effective 10 October 2025) bar apps offered to other organisations from using Slack data to train a large language model, and bar persistent indexes of other organisations' data through its data access and real-time search APIs. The terms are framed around third-party apps; for an internal assistant on your own workspace we confirm the current terms before building.
- **Monitoring staff.** Question logs exist to improve answers. Who can read them, and for how long, is agreed with you before launch.

## After Launch: How to Tell If Your Knowledge Assistant Is Working

Documents change every week, and an assistant reading last quarter's procedures is worse than none. These are the measures we review with clients, because each one points to a specific fix:

- **Questions with no answer:** what people asked that the documents do not cover. This is the most useful list the assistant produces: it is your documentation backlog.
- **Disputed answers:** answers marked wrong or unhelpful, traced to a missing, outdated or confusing document.
- **Stale sources:** passages cited from documents past their review date.
- **Access checks:** test questions from accounts with different permissions, re-run after changes to sources or sharing.
- **Use by team:** which teams ask, and which do not. Low use usually means the wrong channel or missing sources, not the wrong model.
- **Cost:** model and search usage, so growth in questions or a model change does not surprise you.

Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. The index configuration, instructions, test set and logs belong to you, and you pay platform and AI providers directly.

## Three Common Knowledge Assistant Mistakes and How to Avoid Them

These are the reasons knowledge assistants get switched off, or simply stop being used.

| Mistake | What happens | How to avoid it |
|---|---|---|
| Indexing everything | Drafts, archives and duplicates compete with current policies, and the assistant quotes the wrong version | Agree sources and exclusions first, keep document dates, and index only current, owned content |
| Ignoring permissions | A salary file or disciplinary note shared too widely years ago turns up in someone's answer | Check sharing before indexing, apply permissions before search, and test with restricted accounts |
| No owners after launch | Wrong answers are reported but nobody fixes the document, so people stop asking | A named owner for each topic and a monthly review of unanswered and disputed questions |

![Three common knowledge assistant mistakes: indexing everything, avoided by agreeing sources and exclusions and indexing only current, owned content; ignoring permissions, avoided by checking sharing before indexing, applying permissions before search and testing with restricted accounts; and no owners after launch, avoided by a named owner per topic and a monthly review of unanswered and disputed questions.](/images/services/ai-knowledge-assistants/failure-modes-1920.webp)

## What an AI Knowledge Assistant Costs

We do not publish fixed prices, because one project is a handbook assistant for one team and another spans several systems with complex permissions. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. Platform, search and AI usage are paid by you directly to each provider.

What moves the cost:

- **Number of sources.** Each system needs a connector, permission mapping and tests.
- **State of permissions.** Tidy, group-based sharing is quick to carry over; years of one-off sharing links need clean-up first.
- **State of documents.** Current, owned documents are ready to use; duplicates and outdated versions need sorting.
- **Channel.** A Teams or Slack app, a web page with single sign-on, or both.
- **Hosting and data rules.** Running inside your own cloud account, or keeping data in a region, adds set-up.
- **Platform or custom.** Configuring an assistant you already license costs less than a custom build, but limits what it can do.

The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the questions your teams ask, where the answers live and how they are shared, tell you whether an assistant is worth it and which route fits, and give you a scoped proposal if there is a fit.

## Ways to Work With Us on Knowledge Assistants

Every engagement starts with the free audit. Scope and terms are agreed per project.

| Engagement | What you get | Best for |
|---|---|---|
| Free automation audit | A review of your questions, sources and sharing, with a plain answer on assistant, better documents or neither | Teams that want an outside view before spending anything |
| One-team pilot | An assistant for one team and one set of sources, tested with real questions and access checks | Companies that want proof before rolling out |
| Copilot or platform set-up | Sharing clean-up, source selection, test set and roll-out for an assistant you already license | Microsoft 365 or Google Workspace customers who are not getting good answers |
| Custom assistant | A permission-aware assistant across several sources, in Slack, Teams or a web page, with documentation | Sources or rules that licensed tools do not handle |
| Advisory only | Scope, platform choice, permission design and a test set your team can build from. See [AI strategy and advisory](/services/ai-strategy-advisory) | Companies with in-house developers |

## When We Are Not the Right Fit

We would rather say no early than build an assistant nobody trusts. We are probably not the right partner if:

- **The answers are not written down.** An assistant cannot find what does not exist. Start by documenting the top questions.
- **You want the assistant to see everything.** We apply your permissions; we do not build tools that bypass them.
- **You want to monitor what individual staff ask.** We log questions to improve answers, with retention and access agreed up front, not to watch people.
- **You want professional advice from it.** It can find your firm's guidance; legal, medical and financial judgments stay with qualified people.
- **You need an enterprise search programme across hundreds of systems.** That needs a dedicated enterprise search vendor and team.

## Licensed Copilot Alone, an In-House Build or Working With Clickmasters

Three common routes to a working knowledge assistant, compared on the points buyers ask about most.

| Route | Strengths | Trade-offs |
|---|---|---|
| Switch on a licensed assistant | Quick, with permissions inherited from your existing tools | Answers are only as good as the documents and sharing underneath. Without clean-up and a test set, people get mixed results and stop using it |
| Build it with your own developers | Full control, and knowledge stays in-house | Permission mapping, testing and the review routine take longer than the first demo suggests |
| Work with Clickmasters | Sources, permissions, test set, channel and owners set up together, in accounts you own, whichever route fits | Costs more up front than switching on a licence. Needs time from the people who own your documents |

## Related Services and Guides

- **The wider service:** [AI agents and assistants](/services/ai-agents-and-assistants), and its other parts: [AI chatbot development](/services/ai-chatbots), [AI voice agents](/services/ai-voice-agents), [AI agent development](/services/ai-agent-development) and [customer support automation](/solutions/customer-support-automation).
- **Data and documents:** [data and integration services](/services/data-and-integration), [document automation](/solutions/document-automation) and [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).
- **Software:** [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation), [AI customer support software](/products/ai-customer-support/ai-customer-support-software), [AI sales assistant](/products/ai-sales-crm/ai-sales-assistant) and [AI integration services](/products/general-ai-automation/ai-integration-services).
- **Guides:** [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).

## AI Knowledge Assistant FAQs

### What is an AI knowledge assistant?

It is an internal assistant that answers staff questions from your own documents, such as policies, procedures and guides. It finds the relevant passages, writes a short answer from them and links to the source. It only searches what the person asking is allowed to see, and says when an answer is not documented.

### What does AI knowledge assistant development include?

Choosing sources and exclusions, carrying your permissions into search, indexing documents with dates and owners, writing the instructions, setting up Slack, Teams or a web page, building a test set of real questions, a pilot with one team and a review routine after launch. You own the configuration and logs.

### Which document sources can it use?

Common sources are SharePoint and OneDrive, Google Drive, Confluence, Notion, help desk articles and PDFs on a file share. Each source needs a connector that also reads its permissions. We check each one in the audit, and leave out drafts, archives and personal folders unless you decide otherwise.

### Can people see documents they are not allowed to open?

They should not, and we test for it. The assistant checks the person's existing permissions before it searches, so it only uses passages they could already open. The bigger risk is files shared too widely in the past, so we review sharing on every source before indexing and test with restricted accounts.

### Should we just use Microsoft 365 Copilot or Gemini?

Often, yes, if you already license it and your documents live in that suite. Microsoft 365 Copilot lists at $30 per user a month for enterprise and $21 for Copilot Business, and Gemini is included in Google Workspace Business Standard and above (December 2026). It inherits your permissions and needs no custom build. It still needs tidy sharing, current documents and a test set to give good answers. A custom assistant makes sense when sources span several systems or need rules a licensed tool cannot apply.

### How accurate are the answers?

Accuracy depends mostly on your documents. Retrieval reduces made-up answers but does not remove them, so every answer shows its sources, the assistant says when nothing fits, and a test set of real questions is run before launch and after every change. People should check the source before acting on anything important.

### Can it work in Slack or Microsoft Teams?

Yes. Most assistants we build live in Slack or Teams so people can ask where they already ask colleagues, and some also have a web page with single sign-on. The channel is chosen in the design phase, based on where your teams work and the platform rules for each.

### Is our data used to train AI models?

Not by default on the business services we use, as of December 2026. Microsoft says Copilot prompts, responses and Microsoft Graph data are not used to train its foundation models, and OpenAI and Anthropic say they do not train on business API data by default. We check the current terms for your project, index only approved sources, and can keep search and storage in your own cloud account.

### How do you keep the assistant up to date?

The index updates when documents change, and each passage keeps its document date. Topic owners receive the questions that had no answer and the answers marked wrong, and fix the documents. The test set is re-run after changes to sources or instructions, so a fix in one place does not break another.

### How much does an AI knowledge assistant cost?

Cost depends on the number of sources, the state of their permissions and documents, the channel, hosting and data rules, and whether we configure a licensed assistant or build a custom one. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Licences and usage are paid by you.

### How long does it take to build?

It depends mostly on your sources and permissions. One team with a tidy SharePoint library is much quicker than several systems with years of one-off sharing. We test with accounts that have different access and launch with one team first. The timeline is agreed in your proposal.

### What is the difference between a knowledge assistant and a chatbot?

A knowledge assistant serves your own staff and searches internal documents with each person's permissions. A customer chatbot serves the public from approved public content, and often books or looks up orders. They share the same techniques, but the content, access rules and risks are different, so we design them separately.

## Start With the Questions Your Team Asks Every Day

Book a free automation audit. We collect the questions your teams ask, find where the answers live and how they are shared, then send back whether an assistant is worth it, which route fits, what to clean up first and a scoped proposal. If better documents or the assistant you already license would do the job, we will tell you. There is no obligation to go further.

**[Book a Free Automation Audit](/free-automation-audit)**
