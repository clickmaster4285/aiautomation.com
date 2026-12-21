# 06 - Evidence: automated lead qualification (21 Dec 2026)

Gathered by an evidence agent; quotes used were re-checked by curl on 21 Dec 2026 (FCC 24-17 and FR 2026-21821 in extracted PDF text). Used: FCC 24-17, FR FCC 26-67, 18 U.S.C. 2511, 15 U.S.C. 7704, HubSpot dedup and chatflows, Google freeBusy, Graph getSchedule, Twilio Dial and webhook security, Stripe webhooks, FTC Start with Security (WebFetch only; ftc.gov blocks curl, so not linked in body).
Not used: California Penal Code 632 and B&P 17941 (leginfo 403, NOT VERIFIED; the post says only that some states require all-party consent and have bot disclosure rules), 'warm transfer' term, every vendor statistic and response-time study.

---

# Evidence pack: automated lead qualification article (primary sources)

Checked on 2026-12-21. Raw files are saved in C:\Users\pc\AppData\Local\Temp\claude\s\517414907776\scratchpad\alq\
Check method: `curl -s -L -A "Mozilla/5.0" URL`. HTML tags were stripped, &nbsp; and curly quotes and apostrophes were normalised, and the text was grepped. PDFs were extracted with pdftotext. No search snippets were used.

## 1. FCC 24-17 Declaratory Ruling (AI voices under the TCPA)
URL: https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf. Opened: yes (HTTP 200). Raw file: alq/fcc2417.pdf, text in fcc2417.txt
- "In this Declaratory Ruling, we confirm that the TCPA's restrictions on the use of "artificial or prerecorded voice" encompass current AI technologies that generate human voices." **PDF-verified**
- "As a result, calls that use such technologies fall under the TCPA and the Commission's implementing rules, and therefore require the prior express consent of the called party to initiate such calls absent an emergency purpose or exemption." **PDF-verified**
- "Therefore, callers must obtain prior express consent from the called party before making a call that utilizes artificial or prerecorded voice simulated or generated through AI technology." **PDF-verified**
- Statutory text quoted in the ruling: the TCPA prohibits initiating "any telephone call to any residential telephone line using an artificial or prerecorded voice to deliver a message without the prior express consent of the called party" **PDF-verified**
- Note: this applies to outbound calls. An inbound call answered by an AI agent is not a call the business initiates. Callbacks and follow-up calls are outbound.

## 2. Federal Register, FCC 26-67 (revocation of consent)
URL: https://www.govinfo.gov/content/pkg/FR-2026-10-26/pdf/2026-21821.pdf. Opened: yes (HTTP 200). Raw file: alq/fr2621821.pdf, text in fr.txt
- Header: 91 FR 67214, Monday, October 26, 2026; "[CG Docket No. 02-278; FCC 26-67; FR ID 373556]"; "DATES: Effective November 25, 2026." **PDF-verified**
- Amended 47 CFR 64.1200(a)(10): "All requests to revoke prior express consent or prior express written consent made in the manner described above must be honored within a reasonable time not to exceed ten business days from receipt of such request." **PDF-verified**
- (a)(11) carries the same sentence, ending "made in the manner described in this paragraph must be honored within a reasonable time not to exceed ten business days from receipt of such request." **PDF-verified**
- (a)(10): "The caller must clearly and conspicuously disclose the designated method to revoke consent on the call or in the text." **PDF-verified**
- The standardized opt-out words: "stop," "quit," "end," "revoke," "opt out," "cancel," or "unsubscribe" **PDF-verified**

## 3. 18 U.S.C. 2511(2)(d) (federal one-party consent)
URL: https://www.law.cornell.edu/uscode/text/18/2511. Opened: yes (HTTP 200). Raw file: alq/usc2511.html
- "(d) It shall not be unlawful under this chapter for a person not acting under color of law to intercept a wire, oral, or electronic communication where such person is a party to the communication or where one of the parties to the communication has given prior consent to such interception unless such communication is intercepted for the purpose of committing any criminal or tortious act in violation of the Constitution or laws of the United States or of any State." **curl-verified**
- Note: Cornell LII is not the official government publisher. It reproduces the U.S. Code. The official alternative is uscode.house.gov, which I did not fetch.

## 4. California Penal Code 632
URL: https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=632. Opened: **no**. curl returned HTTP 403 with a Cloudflare "Just a moment..." challenge (alq/pc632.html). A second curl with a browser user agent also got 403, and so did WebFetch.
- "without the consent of all parties to a confidential communication": **NOT VERIFIED** on a primary source in this session.
- The only official bulk source is downloads.leginfo.legislature.ca.gov. Its full code archives are 1 GB or larger, so I did not download them.

## 5. California Business and Professions Code 17941 (bot disclosure)
URL: https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=17941. Opened: **no**. Same Cloudflare 403 (alq/bp17941.html). WebFetch got 403, and the SB 1001 bill text page on leginfo also got 403.
- The ban on using a bot to mislead someone about its artificial identity to incentivize a sale, and the "clear, conspicuous" disclosure wording: **NOT VERIFIED** in this session.

## 6. CAN-SPAM opt-out
FTC guide URL: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business. Opened with WebFetch: yes. curl: ftc.gov returns a bot "Page Not Found" (HTTP 404) to curl, even with full browser headers (alq/canspam.html, canspam4.html).
- "You must honor a recipient's opt-out request within 10 business days." **WebFetch only**
- "Your message must include a clear and conspicuous explanation of how the recipient can opt out of getting marketing email from you in the future." **WebFetch only**. WebFetch returned this sentence in two pieces, joined here.

Statutory backup, 15 U.S.C. 7704. URL: https://www.law.cornell.edu/uscode/text/15/7704. Opened: yes (HTTP 200). Raw file: alq/usc7704.html
- "(4) ... If a recipient makes a request using a mechanism provided pursuant to paragraph (3) not to receive some or any commercial electronic mail messages from such sender, then it is unlawful— (i) for the sender to initiate the transmission to the recipient, more than 10 business days after the receipt of such request, of a commercial electronic mail message that falls within the scope of the request" **curl-verified**
- "(ii) clear and conspicuous notice of the opportunity under paragraph (3) to decline to receive further commercial electronic mail messages from the sender" **curl-verified**

## 7. HubSpot Knowledge Base
a) Deduplication. URL: https://knowledge.hubspot.com/records/deduplication-of-records (canonical confirmed). Opened: yes (HTTP 200). Raw file: alq/hsdedup.html
- "HubSpot automatically deduplicates contacts using email addresses, and companies using domain names." **curl-verified**
- "Automatically deduplicate contacts by email address When a new contact is added, HubSpot will look for a matching value in the Email property." **curl-verified** (heading followed by a sentence)
- "Form submission : if a contact already exists in your account with the same email address, the new contact information will be added to the existing contact." **curl-verified**
- "Form submission : if a form submission includes company properties, when the Company domain name is included, an existing company matching the domain will be updated or a new one will be created if the domain doesn't match an existing value." **curl-verified**

b) Chatflows bot. URL: https://knowledge.hubspot.com/chatflows/create-a-bot (title "Create a rule-based chatbot", canonical confirmed). Opened: yes (HTTP 200). Raw file: alq/hsbot.html
- "The rule-based chatbot can help qualify leads, book meetings, or create support tickets by sending a series of questions and automated responses." **curl-verified**
- "Qualify leads bot: use this template to gather information about the visitor and their reason for visiting your site." **curl-verified**
- "To route the bot conversation to a member of your team, click the add plus icon , then select Send to team member in the right panel ." **curl-verified**
- "The conversation will be routed to an available team member, provided it's within the bot's operating hours ." **curl-verified**
- "If/then branches enable you to send a visitor to a specific bot action depending on their response, a contact property value, or your team's availability." **curl-verified**
- I found no exact sentence on this page saying that the bot "creates a contact". Do not claim that wording from this source.

## 8. Calendar availability APIs
a) Google Calendar API, Freebusy: query. URL: https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query. Opened: yes (HTTP 200). Raw file: alq/gcal.html
- "Returns free/busy information for a set of calendars." **curl-verified**

b) Microsoft Graph, calendar: getSchedule. URL: https://learn.microsoft.com/en-us/graph/api/calendar-getschedule. Opened: yes (HTTP 200). Raw file: alq/msgraph.html
- "Get the free/busy availability information for a collection of users, distributions lists, or resources (rooms or equipment) for a specified time period." **curl-verified** (the typo "distributions lists" is in the original)

## 9. Twilio
a) TwiML <Dial>. URL: https://www.twilio.com/docs/voice/twiml/dial. Opened: yes (HTTP 200). Raw file: alq/twdial.html
- "During an active call, you can use TwiML's <Dial> verb to connect the current caller to another party." **curl-verified**
- The record attribute values are: "do-not-record , record-from-answer , record-from-ringing , record-from-answer-dual , record-from-ringing-dual" **curl-verified** (taken from the attribute table)

b) TwiML <Record>. URL: https://www.twilio.com/docs/voice/twiml/record. Opened: yes (HTTP 200). Raw file: alq/twrec.html
- "The <Record> verb records the caller's voice and returns to you the URL of a file containing the audio recording." **curl-verified**

c) Webhook security. URL: https://www.twilio.com/docs/usage/webhooks/webhooks-security. Opened: yes (HTTP 200). Raw file: alq/twsec.html
- "Twilio signs webhook requests so your app can confirm they came from Twilio." **curl-verified**
- "Twilio sends the signature in the X-Twilio-Signature HTTP header." **curl-verified**
- I did not find a "warm transfer" sentence. That term is NOT VERIFIED.

## 10. Duplicate webhook delivery and idempotency
Stripe. URL: https://docs.stripe.com/webhooks. Opened: yes (HTTP 200). Raw file: alq/stripe.html
- "Webhook endpoints might occasionally receive the same event more than once. You can guard against duplicated event receipts by logging the event IDs you've processed, and then not processing already-logged events." **curl-verified** (under the heading "Handle duplicate events")
- I did not check HubSpot or Twilio for a statement on duplicate delivery.

## 11. Data minimization
FTC, Start with Security. URL: https://www.ftc.gov/business-guidance/resources/start-security-guide-business. Opened with WebFetch: yes. curl got the bot 404 (alq/sws4.html), and the PDF version also returned 404 to curl.
- "Don't collect personal information you don't need." (heading) **WebFetch only**
- "No one can steal what you don't have." **WebFetch only**
- "Collecting and maintaining information "just because" is no longer a sound business strategy." **WebFetch only**

NIST Privacy Framework 1.0. URL: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.01162020.pdf. Opened: yes (HTTP 200). Raw file: alq/nistpf.pdf
- "...Audit/log records are determined, documented, implemented, and reviewed in accordance with policy and incorporating the principle of data minimization." (subcategory text ending "DM-P8") **PDF-verified**
- The framework lists "data minimization" as a privacy principle, but I found no plain sentence that says "collect only the data needed". Use the FTC line for that point.
