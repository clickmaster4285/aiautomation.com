# 11 · Page content: /products/ai-ecommerce-automation/ai-ecommerce-automation-software

Generated from `content/products/ai-ecommerce-automation/ai-ecommerce-automation-software.ts`. Do not edit by hand.

**Title:** AI Ecommerce Automation Software Guide | Clickmasters  
**Meta:** AI ecommerce automation software compared: Shopify Flow, Sidekick, app automations, Zapier, Make and n8n, plus duplicate events, permissions, tests and costs.

# AI Ecommerce Automation Software That Runs Without Surprises

Most stores already own more automation than they use: Shopify Flow or WooCommerce hooks, the automations inside their email, help desk and review apps, and a Zapier, Make or n8n account. This page explains which tool suits which job, where AI now sits inside them, and the parts no listicle covers: duplicate events, app permissions, consent, testing, monitoring, costs and removing what you no longer use.

## What Is AI Ecommerce Automation Software?

AI ecommerce automation software is any tool that carries out store work on its own when something happens: an order is placed, a cart is abandoned, a review arrives, a return is requested, stock runs low. In practice it is not one product. It is Shopify Flow or WooCommerce’s hooks inside the store, the automations built into apps such as Klaviyo and Gorgias, a workflow platform such as Zapier, Make or n8n that joins them, and sometimes custom code. AI now sits inside most of these, drafting text, sorting messages and building workflows from a description.

Most guides to the best ecommerce automation tools are lists of products. The harder questions are which tool should own each job, what happens when an event arrives twice or not at all, how much access each app gets to customer data, and who notices when a workflow quietly stops. That is what this page covers. The wider picture, including AI shopping channels and product data, is on [AI e-commerce automation](/products/ai-ecommerce-automation).

Specific jobs have their own pages: checking and routing orders on [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation), stock and reordering on [AI inventory management software](/products/ai-ecommerce-automation/ai-inventory-management-software), recommendations on [AI product recommendation software](/products/ai-ecommerce-automation/ai-product-recommendation-software) and the on-site assistant on [AI shopping assistant](/products/ai-ecommerce-automation/ai-shopping-assistant). Clickmasters does not sell a store app. We set up and connect the tools you already pay for, and build what they cannot do.

- Two apps send an abandoned cart email for the same cart, and customers get both.
- A Zap or scenario stopped weeks ago and nobody noticed until a customer complained.
- Apps installed for a trial still hold access to every order and customer record.
- Nobody knows which tool owns which job, or who built the workflow that tags orders.
- AI-written emails and product text go live without anyone reading them first.

## Which Tool Should Own Each Store Job

Every store job can usually be done in more than one place, and the right place is the one closest to the data with the least moving parts. Shopify describes Flow as “an ecommerce automation platform” that works by “creating workflows using triggers, conditions, and actions”, and it is a free app on the Basic, Grow, Advanced and Plus plans. Jobs that start and end inside Shopify, such as tagging orders, holding fulfilment, alerting staff or hiding sold-out products, belong there. WooCommerce stores have the same idea through webhooks, scheduled actions and plugins.

Jobs that belong to one app should stay in that app. Abandoned cart emails live in the email platform, because it holds the consent and the unsubscribe; ticket rules live in the help desk. A workflow platform earns its place when a job crosses tools that do not talk to each other, such as a return request that must reach the help desk, a spreadsheet and the accounts. Custom code is for the few jobs where volume, logic or data rules make the platforms awkward. Choosing this way is most of how to automate ecommerce operations without building a tangle.

- **Inside the Store:** Shopify Flow or WooCommerce hooks for jobs that start and end in the store.
- **Inside the App:** Email, help desk, review and returns apps run their own automations.
- **Between Tools:** Zapier, Make or n8n when a job crosses tools that do not connect.
- **Custom Code:** Only where volume, logic or data rules outgrow the platforms.

## What to Check in Any Ecommerce Automation Tool

Use these checks in demos and free trials of any ecommerce automation software, and on the tools you already have. They matter more than the length of the integration list. AI agents that answer customers are a separate choice, covered on [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation).

- **Trigger Type:** Instant triggers react to events as they happen; polling triggers check on a timer and can lag.
- **Conditions:** Filters on tags, totals, countries or products, so the action runs only when it should.
- **Run History:** A log of each run, what it did and why it failed, kept long enough to investigate.
- **Retries:** What happens when a step fails: retry, stop, or alert someone.
- **Duplicate Handling:** A way to recognise the same event arriving twice and act only once.
- **Test Mode:** A safe way to run a workflow without changing live orders, products or customers.
- **Access Requested:** Which store data the tool asks for, and whether it needs write access at all.
- **Rate and Usage Limits:** How many calls or runs are allowed, and what happens on a busy sales day.
- **AI Review Step:** Whether AI-written text or AI-built workflows wait for a person to approve them.
- **Ownership:** Whose login owns the account and workflows, and whether you can export them.
- **Cost Unit:** What counts as a billable unit, and how it grows with orders and polling.
- **Clean Removal:** What the tool leaves behind, and what it deletes, when you uninstall it.

## How to Automate Ecommerce Operations Without Breaking the Store

This is the order we follow when we set up or tidy a store’s automations. The first two steps often remove more problems than any new tool.

1. **1. List What Already Runs:** Every Flow workflow, app automation, Zap, scenario and script, with its trigger and owner.
2. **2. Remove the Overlaps:** One owner per job: one cart flow, one review request, one order tagger.
3. **3. Pick the Place:** Store, app, workflow platform or code, using the rule of fewest moving parts.
4. **4. Build Paused:** Build in a dev store or with the workflow turned off, using test events.
5. **5. Test With Real Cases:** Run normal orders, odd orders, duplicates and failures through it before going live.
6. **6. Watch the First Runs:** Check the run history daily for the first week and fix what it shows.
7. **7. Monitor Weekly:** Error alerts to a named person, and a short weekly look at runs and failures.

## What Changes When Store Automations Are Set Up Properly

Well-run ecommerce automation tools take repetitive admin off the team. Badly run ones create a second job: working out what the automations did.

- **One Owner per Job:** Customers get one cart email and one review request, not two.
- **Failures Seen Early:** A stopped workflow raises an alert the same day, not after a complaint.
- **Less Access to Lose:** Apps hold only the data they need, and old apps hold none.
- **Safer AI Output:** AI-written text and AI-built workflows are read before they go live.
- **Predictable Costs:** You know which unit you pay for and how it grows with orders.
- **Documented Workflows:** Anyone can see what runs, why, and who to ask when it changes.

## Where AI Sits Inside Ecommerce Automation Software

AI is now built into most store tools, and nearly all of it is designed to wait for approval. Shopify’s Sidekick can build Shopify Flow workflows from a description; Shopify’s wording is “You review the workflow and turn it on”, and it says Sidekick “can’t change your live store without your approval”. Klaviyo says its AI marketing agent, Composer, does not send or publish without your sign-off. WooCommerce AI shows supported changes for review, but WooCommerce also warns that it may save draft products or coupons immediately and that undo cannot reverse every action. Gorgias’s AI Agent can cancel an order or change a shipping address, but only after checking the order is unfulfilled.

Two details are easy to miss. Sidekick has a daily usage limit per store, shared by everyone on the team, and when it is reached some AI features, including product descriptions, stop until the limit resets. And Shopify Flow’s Generate text action still calls OpenAI’s legacy completions API, with gpt-3.5-turbo-instruct as the default model, so text it writes inside a workflow should be treated as a draft. Shopify’s own advice applies to all of it: AI outputs can contain errors, so review anything a tool creates or changes.

**AI does:**
- Builds a first draft of a workflow from a description
- Writes product text and email drafts for review
- Sorts support messages and suggests replies
- Summarises run failures and store reports
- Answers simple order questions within set rules
- Flags orders and messages for a person to check

**People do:**
- Decide which tool owns each job
- Approve workflows before they are turned on
- Read AI-written text before it is published or sent
- Handle refunds, cancellations and exceptions
- Review failures and fix the cause

## Shopify Flow vs Zapier, Make and n8n

Shopify Flow vs Zapier is the comparison most store owners search, and the honest answer is that they do different jobs. Flow runs inside Shopify, reacts to store events, and costs nothing extra on the plans that include it. It can tag orders, hold fulfilment orders, send internal emails and call outside services through its Send HTTP Request action on the Grow, Advanced and Plus plans, with connectors for apps such as Slack and Google Sheets. It cannot do much with tools that have no Flow connector. [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services) can reach almost any tool, at the cost of another account, another bill and another place where things can break.

Zapier uses two kinds of trigger: instant ones, where the app sends the event by webhook, and polling ones, where Zapier checks for new data on a timer, every 15 minutes on its free plan, 2 minutes on Professional and 1 minute on Team and Enterprise. Make’s Shopify app offers Watch products, Watch orders and Watch events triggers, some of them instant. n8n has a Shopify trigger node and asks for the order and product scopes it needs. Our article with [n8n, Zapier and Make compared](/blog/n8n-vs-zapier-vs-make) covers how the three platforms differ. For most stores the answer is Flow first, then a platform for the jobs Flow cannot reach.

- **Use Flow When:** The job starts and ends in Shopify: tags, holds, alerts, hiding products.
- **Use a Platform When:** The job crosses tools with no Flow connector, such as accounts or a returns sheet.
- **Use the App When:** The app holds the data and the rules, such as consent in an email platform.
- **Watch Polling Delays:** A polling trigger can lag by minutes; choose instant triggers for urgent jobs.

## Shopify Flow Examples Worth Starting With

Shopify workflow automation pays off fastest on small, frequent jobs that staff do by hand and sometimes forget. Shopify lists the kinds of action Flow can take: add order tags, remove customer tags, hold fulfilment orders, send emails and send HTTP requests to outside services. Combined with a trigger and a condition, these cover a surprising amount of store admin.

Good first Shopify Flow examples are ones where a mistake is cheap and easy to see. Tag orders that contain a pre-order product so the team packs them separately. Hold fulfilment on orders above a value you set, or to an address in a country you rarely ship to, until a person looks. Email the team when a product’s stock drops below a level. Post a Slack message when an order above a set value arrives, so someone checks it the same day. Save the jobs that move money, such as automatic cancellations and refunds, for later, and keep a person in the loop when you get there.

- **Tag Special Orders:** Pre-orders, gift orders or fragile items tagged for the packing team.
- **Hold for a Look:** High-value or unusual orders held until a person releases them.
- **Alert on Low Stock:** An email or Slack message when a product drops below your level.
- **Flag Big Orders:** A Slack message when an order above a set value arrives.

## Shopify Webhook Duplicates and Missed Events

Most store automation starts with a webhook: the store sends a message when something happens. Store platforms are clear that these messages are not perfect. Shopify says an app “might receive the same webhook more than once, for example after a network timeout or a retry”, and recommends using the X-Shopify-Webhook-Id header to detect and skip duplicates. It retries failed deliveries eight times over four hours, then removes the subscription. It does not guarantee the order of events, so a product update can arrive before the product’s creation. And it says plainly that webhook delivery is not always guaranteed, recommending reconciliation jobs that fetch data from Shopify regularly.

Other platforms say the same. BigCommerce warns that duplicate webhook callbacks may occasionally occur and deactivates a subscription after 90 days of inactivity. WooCommerce disables a webhook after more than five consecutive delivery failures, and its scheduled actions run on WP-Cron by default, which depends on site traffic. In practice, Shopify webhook duplicates are why a customer can get two thank-you emails, and missed events are why one order never reaches the spreadsheet. Every workflow we build records the event ID it has processed, ignores repeats, and runs a daily check that compares the store with the systems it feeds.

- **Act Once per Event:** Record each event ID and skip any that arrive again.
- **Expect Odd Order:** Do not assume a create arrives before its update.
- **Reconcile Daily:** Compare store records with the systems they feed, and fix gaps.
- **Watch for Removal:** Repeated failures can remove or disable a webhook without much warning.

## Shopify App Permissions and Customer Data

Every app and connection you add asks for access to store data, and that access stays until it is removed. Shopify’s guidance to app developers is to “request only the data your app needs to function”, and notes that any scope that writes a resource also grants read access to it. By default, the order scopes cover only orders from the last 60 days. Apps that use protected customer data must meet Shopify’s requirements, including processing only the minimum personal data, applying retention periods and encrypting data, and apps using names, addresses, phone numbers or emails must also limit staff access and keep an access log.

For the store, the practical checks on Shopify app permissions are simple: read what each app asks for before installing, prefer read-only access where the job allows it, and remove apps you no longer use. Shopify says Sidekick uses your staff permissions, so give each staff account only what the person needs. If your customers are in the UK or EU, an app that processes their personal data for you is a processor, and GDPR requires a contract with it and your authorisation before it uses sub-processors; ask each vendor for its data processing agreement. Moving customer data between tools safely is part of our [data and integration](/services/data-and-integration) work.

- **Read the Scopes:** Check what data an app asks for before you install it.
- **Read-Only Where Possible:** Write access only for apps that must change store data.
- **Staff Access by Role:** Staff accounts and AI tools see only what each role needs.
- **Processor Terms:** A data processing agreement with each app that handles customer data.

## Cart, Review and Returns Automations: The Rules

The three automations stores add first, abandoned cart automation, automated review requests and ecommerce returns automation, each carry rules. In the UK, marketing emails need consent unless the soft opt-in applies: you got the address during a sale or negotiation, you are marketing your own similar products, and the person had a simple way to refuse when the address was collected and in every message. Since 5 February 2026, fines for breaking these rules can reach £17.5 million or 4% of worldwide turnover, whichever is higher. In the US, CAN-SPAM requires a working opt-out honoured within 10 business days and a physical postal address in commercial emails; messages that only confirm an order or deliver what was bought are treated as transactional. Marketing texts sent by automated systems need prior express written consent, and since 25 November 2026 senders may name exclusive opt-out methods, such as replying STOP, if they disclose them clearly.

For reviews, the FTC’s rule bans incentives tied to a positive or negative review, and bans implying that displayed reviews are all or most of them while hiding reviews because of their rating. For returns, UK consumers buying goods online can cancel within 14 days of receiving them, and refunds are due within 14 days of the goods coming back or proof of sending. A returns workflow should track those dates. Cart and review emails belong in your email platform, which holds the consent records; see [AI email automation](/products/ai-marketing-automation/ai-email-automation). The seller rules by country are covered on [AI automation for e-commerce businesses](/industries/ai-automation-for-ecommerce). None of this is legal advice.

- **Cart Emails Need Consent:** Or a valid soft opt-in in the UK; a working unsubscribe everywhere.
- **Texts Need Written Consent:** For automated marketing texts in the US, with clear opt-out words.
- **Ask Everyone for Reviews:** No incentives tied to sentiment, and no hiding low ratings.
- **Track Return Dates:** 14 days to cancel after delivery and 14 days to refund in the UK.

## Testing and Monitoring Your Store Automations

Testing Shopify Flow workflows is easier than most store owners think. Shopify says a workflow test “doesn’t take actions such as sending notifications, updating orders or products, or making any changes to your live store data”. For anything that calls other tools, a Shopify dev store gives a testing environment “without affecting any live store”, though it cannot process real transactions. WooCommerce suggests using a test store when learning WooCommerce AI. Test the odd cases, not just the normal order: a duplicate event, a missing field, a cancelled order, a failed step.

After go-live, the run history is the first place to look. Shopify Flow keeps each workflow run for 14 days and lets you retry a failed run with its original data. WooCommerce logs the events that trigger webhooks, and Gorgias keeps a log of each AI Agent action with its result and errors. Fourteen days is short, so we send failures to a named person as they happen and keep a longer record of important runs. A weekly summary of runs, failures and fixes can be built with our [reporting automation](/solutions/reporting-automation) work.

- **Test Without Touching Live:** Flow test mode and dev stores, never real customers.
- **Test the Odd Cases:** Duplicates, missing fields, cancellations and failed steps.
- **Alerts to a Person:** Failures go to someone by name, the same day.
- **Keep a Longer Record:** Run logs expire; keep your own log of important runs.

## Ecommerce Automation Cost: What Grows With Orders

Ecommerce automation cost is rarely the subscription alone. Each tool counts something different, such as runs, tasks, operations, contacts, conversations or orders, and each count grows in its own way as the store grows. A workflow that polls for new orders every minute uses capacity even on quiet days; one that fires on each order grows with sales. Shopify Flow adds no charge on the plans that include it, but its usage limits follow your plan’s API limits. Shopify’s Admin API limits are based on query cost, with a higher restore rate on Advanced and Plus, and a single query capped at 1,000 points whatever the plan.

Before adding a tool, work out its cost at today’s volume and at three times today’s volume, and include the time someone spends looking after it. Moving a job from a paid platform into Flow or into the app that already owns the data often saves more than switching vendors. Prices change often, so we compare them on the day with your actual volumes rather than publishing them here.

- **Know the Unit:** Runs, tasks, operations, contacts or orders: each grows differently.
- **Polling Costs Too:** Timer-based checks use capacity even when nothing has changed.
- **Price at Three Times:** Cost each tool at current volume and at three times current volume.
- **Count the Upkeep:** Someone has to watch, fix and update each workflow.

## Overlapping Automations and Removing Shopify App Leftovers

Stores add apps faster than they remove them, and apps often arrive with automations switched on. The result is two tools doing the same job: the store’s abandoned checkout email and the email platform’s cart flow both firing, two review apps asking for the same review, or a Flow workflow and a Zap both tagging the same orders. The fix is a single list of every automation, its trigger and its owner, with one owner per job.

Removing an app needs the same care. Apps on the Shopify App Store must subscribe to compliance webhooks; 48 hours after a store uninstalls an app, Shopify sends a shop/redact request, and the app must delete the store’s data within 30 days. To remove Shopify app leftovers on your side, check theme files and app embeds for code the app added, turn off any Flow workflows, Zaps or scenarios that used it, remove its tags and metafields if nothing else uses them, and ask the vendor to confirm deletion of customer data they hold.

- **One Owner per Job:** A single list of automations, triggers and owners.
- **Check New Apps:** Turn off default automations that duplicate what you already run.
- **Uninstall Fully:** Theme code, workflows, tags and metafields left by the app.
- **Confirm Data Deletion:** Ask the vendor to confirm customer data has been deleted.

## Example: A Candle Shop With Two Cart Emails

An illustration, not a client case. A UK candle shop on Shopify’s Grow plan sells to the UK and the US, with two people running the store. Over three years it has installed an email platform, a review app, a returns app, a help desk and a Zapier account. Customers complain about getting two abandoned cart emails. A Zap that copies orders to the wholesale spreadsheet stopped two months ago when a column was renamed. Nine apps are installed; four are no longer used.

The clean-up takes a week. The store’s own abandoned checkout email is turned off, so only the email platform sends cart emails, from consented contacts. The four unused apps are removed, with their theme code and Flow workflows. The order copy moves from a polling Zap to a Flow workflow that tags wholesale orders and sends them on by HTTP request, with each order ID recorded so repeats are ignored, and a daily check against the sheet. Failures email the owner. Returns requests reach the help desk with the 14-day dates already worked out. Where the same thinking spreads across the business, it becomes [AI workflow automation](/solutions/ai-workflow-automation); the help desk side is covered by [customer support automation](/solutions/customer-support-automation).

- **Starting Point:** Two cart emails, a broken Zap, nine apps and no list of what runs.
- **One Owner per Job:** Cart emails in the email platform only, from consented contacts.
- **Moved Into Flow:** Wholesale order copy with duplicate checks and a daily reconcile.
- **What Stays Human:** Refunds, exceptions, approving AI text and the weekly failure review.

## When More Ecommerce Automation Is Not the Answer

Automation helps when a job happens often, follows clear rules and costs time or mistakes when done by hand. It helps less when orders are few and varied, when the process changes every month, or when nobody will look at the run history. In those cases a checklist and a shared inbox can be the better tool.

It also does not replace the systems that move goods and money. We do not provide payments, shipping carriers, labels, fulfilment, warehouse systems or real-time stock sync, and we do not give legal advice. We set up and connect the store tools you already use, and build workflows for the jobs they leave.

- **Few, Varied Orders:** Rules are hard to write when every order is different.
- **No One Watching:** An unmonitored workflow fails quietly. Plan the owner first.
- **A Process Still Changing:** Settle the process by hand before you automate it.
- **Outside Our Scope:** Payments, carriers, labels, fulfilment, warehouses and legal advice.

## Who This Ecommerce Automation Guide Is For

- **Shopify Store Owners:** Stores on Basic, Grow, Advanced or Plus that want Flow used properly.
- **WooCommerce Stores:** Stores whose webhooks, scheduled actions and plugins need a reliability check.
- **Stores With App Sprawl:** Teams with more apps than they can name, and overlapping automations.
- **Growing Teams:** Stores moving from founder-run to a small team that needs clear ownership.
- **Multi-Tool Operations:** Stores whose orders, returns and reviews cross several tools and a spreadsheet.
- **Stores Adding AI:** Owners trying Sidekick, Composer or AI agents who want review steps in place.

## Store Tools a Workflow Connects

We work with the store platform and apps you already have, and add a workflow platform only where a job crosses tools that do not connect. Workflows are built in Shopify Flow, Zapier, Make or n8n, sometimes with [Airtable](/platforms/airtable-automation-services) as a review list or record of runs, using each tool’s API and webhooks where it offers them.

Connecting the store to accounts, warehouses or older systems is covered by our [AI integration services](/products/general-ai-automation/ai-integration-services). What can be connected in your set-up, and with what access, is confirmed during the audit.

- **Store Platforms:** Shopify, WooCommerce, BigCommerce
- **Built-In Automation:** Shopify Flow, Sidekick, WooCommerce AI, Action Scheduler
- **Email and SMS:** Klaviyo, Mailchimp, Omnisend
- **Help Desk:** Gorgias, Zendesk
- **Workflow:** Zapier, Make, n8n, Airtable, Google Sheets, Slack

## Why Set Up Your Store Automations With Clickmasters

Clickmasters is an AI automation agency. We do not sell a store app, so we can recommend the tool you already own and build only what it cannot do.

- **Store First:** Flow and the apps you pay for are used before anything new is added.
- **Duplicates Handled:** Every workflow records the events it has processed and ignores repeats.
- **Least Access:** Connections ask for the smallest access the job needs.
- **Tested Before Live:** Odd cases and failures are tested, not just the normal order.
- **Failures Reach a Person:** Each workflow has a named owner and an alert route.
- **You Own Everything:** Accounts and workflows are in your name. You pay software costs directly.

## How We Set Up Your Store Automations

We start with a list of what already runs in your store. It begins with a [free automation audit](/free-automation-audit). If you want a wider plan for AI across the business first, our [AI strategy advisory](/services/ai-strategy-advisory) covers that.

1. **Free Audit:** We list your apps, workflows, Zaps and scenarios, with triggers, owners and access.
2. **Clean-Up Plan:** Overlaps, unused apps and broken workflows are agreed for fixing or removal.
3. **Placement:** Each job is placed in the store, an app, a platform or code.
4. **Build and Test:** Workflows are built paused and tested with normal and odd cases.
5. **First Weeks Together:** We watch the run history with you and adjust from what it shows.
6. **Handover:** You get the automation list, alert routes and documented workflows.

Your written quote covers scope, tools, deliverables, software costs and timeline. Software subscriptions are billed to you by each vendor.

## AI Ecommerce Automation Software: Common Questions

### What is the best ecommerce automation software?

Usually the automation already in your store platform, plus the automations inside the apps you use, with a workflow platform only for jobs that cross tools. The best choice is the one with the fewest moving parts for each job.

### Is Shopify Flow free?

Shopify describes Flow as a free app on the Basic, Grow, Advanced and Plus plans. Its Send HTTP Request action, which calls outside services, is available on Grow, Advanced and Plus.

### Should I use Shopify Flow or Zapier?

Use Flow for jobs that start and end inside Shopify, such as tags, holds and alerts. Use Zapier, Make or n8n when the job has to reach tools Flow cannot connect to. Many stores use both, with one owner per job.

### Can AI build my store automations?

It can draft them. Shopify’s Sidekick can build a Flow workflow from a description, and you review it and turn it on. Test it like any other workflow before it runs on live orders.

### Why did a customer get the same email twice?

Usually two tools own the same job, such as the store and the email platform both sending cart emails, or a webhook arrived twice and the workflow acted on both. One owner per job and duplicate checks fix it.

### How do I test a workflow without affecting customers?

Use Shopify Flow’s test mode, which makes no changes to live store data, or a dev store for workflows that call other tools. Test duplicates, missing fields and failures, not just a normal order.

### What access should an app have to my store?

Only what it needs. Check the access an app asks for before installing, prefer read-only where the job allows, and remove apps you no longer use. Shopify asks developers to request only the data their app needs.

### Do abandoned cart emails need consent?

In the UK they are marketing, so they need consent or a valid soft opt-in, with a simple way to refuse in every message. In the US, CAN-SPAM requires a working opt-out and a postal address. Send them from your email platform, which keeps the consent records.

### Can I offer a discount for reviews?

Under the FTC’s rule you cannot tie an incentive to a positive or negative review, and you cannot hide low-rated reviews while implying all reviews are shown. Ask every customer the same way.

### How much does ecommerce automation cost?

It depends on what each tool counts, such as runs, tasks, contacts or orders, and how that grows with your volume. Cost each tool at today’s volume and three times it, and include the time to look after it.

### What should I do when I uninstall an app?

Turn off any workflows that used it, check the theme for code it added, remove its tags and metafields if nothing else uses them, and ask the vendor to confirm it has deleted your customers’ data.

### Do you sell an ecommerce automation app?

No. We set up and connect the store platform, apps and workflow tools you already use, and build workflows for the jobs they cannot do. Accounts and workflows stay in your name.

## Run Your Store Automations Without the Surprises

Book a free, no-obligation store automation audit. We will list what runs today, show the overlaps and gaps, and set out which tool should own each job.
