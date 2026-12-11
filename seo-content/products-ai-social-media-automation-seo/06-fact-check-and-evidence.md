# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (30 entries).

## Notes

- YouTube reversed its 2020 private-upload rule for unverified API projects on 2 Nov 2026; the page reflects the new rule.
- Instagram publishing docs give 100 posts per 24 hours (main rule) and 50 in the carousel section; the page uses 100.
- Hootsuite’s OwlyWriter AI URL now serves "Wisdom" ("Yeti and OwlyGPT have evolved into Wisdom"); the page refers to "its newer AI" without naming OwlyWriter.
- Not stated (blocked or unverified): Instagram in-app scheduling limits, Buffer and Sprout approval plan rules, Meta Help Centre label page, TikTok AI label support page, X help alt text, DMCC commencement date (6 April 2025 from law-firm sources only).
- X API described as pay-per-use credits plus Enterprise; old Free/Basic/Pro tiers no longer in docs.

## Appendix A · Vendor facts

Researched 10 Dec 2026. Quotes verbatim; UNVERIFIED = not read on primary page.

Note: pages were read through a fetch tool that sometimes returned partial quotes. Fragments are marked "...". Lines marked (paraphrase) are not verbatim.

## 1. Platform publishing and scheduling

### Meta: Facebook Page scheduling (Meta Business Suite)
- Source: "How to schedule and manage posts for your Facebook Page", https://www.facebook.com/help/389849807718635. No date shown (footer "© 2026 Meta").
  - "You can schedule posts to publish from 20 minutes to 29 days in advance."
  - "From your Page, click Meta Business Suite in the left menu."
- UNVERIFIED: third-party guides say Meta Business Suite now allows scheduling up to 75 days ahead, and up to 365 days with a Meta One plan (https://www.meta.com/en-gb/help/subscriptions/1978812524283985/). The Meta One page did not render. The Facebook Help page above still says 29 days, so use 29 days.

### Instagram native in-app scheduling
- UNVERIFIED: "How to create and manage scheduled posts and Reels on Instagram", https://help.instagram.com/iphone-app/439971288310029. The page did not render. Search snippets say: up to 75 days in advance, professional accounts only, up to 25 scheduled posts a day, and product tagging, collaborative posts, cross-posting to Facebook, sponsored posts and fundraisers can't be scheduled.

### Instagram Graph API content publishing
- Source: Instagram Platform "Content Publishing", https://developers.facebook.com/docs/instagram-platform/content-publishing/. No date shown (the page mentions "On March 24, 2025, we introduced the new alt_text field for image posts").
  - "Instagram accounts are limited to 100 API-published posts within a 24-hour moving period."
  - "Carousels count as a single post."
  - The carousel section also says: "Accounts are limited to 50 published posts within a 24-hour period." The page contradicts itself here. Cite 100 as the main rule and note the discrepancy.
  - "Carousels are limited to 20 images, videos, or a mix of the two."
  - "JPEG is the only image format supported."
  - "Shopping tags are not supported." / "Filters are not supported."
  - "...the media must be hosted on a publicly accessible server at the time of the attempt."
  - The guide applies to "Instagram professional accounts." (paraphrase: it needs the instagram_content_publish or instagram_business_content_publish permission, with Advanced or Standard Access)

### LinkedIn native scheduling
- Source: LinkedIn for Nonprofits "How to plan content", https://nonprofit.linkedin.com/resource-hub/posting/how-to-plan-content. No date shown.
  - "While you can schedule posts up to three months in advance, you can't edit the content of scheduled posts, only the date and time." (two fragments from the page, joined)
  - Advises: "delete it and create a new post."
- UNVERIFIED: the LinkedIn Help article on scheduling returned 404. Third-party sites say the minimum lead time is 10 minutes for members and 1 hour for Pages.

### LinkedIn Community Management API (posting to company Pages)
- Source: "Community Management - Overview", Microsoft Learn, https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-overview. Updated 2026-05-15 (version li-lms-2026-11).
  - "The Community Management API enables developers to manage LinkedIn company pages for clients and access account details (admins, roles, followers) and analytics, including comments, reactions, and page activity."
  - "Create and manage company posts, comments, and reactions while monitoring member engagement."
  - "Development Tier: Initial approval with limited API call volume."
  - "Standard Tier: Full access requiring upgrade from Development Tier."
  - "When applying for Standard Tier, provide a screencast video demonstrating each use case specified in your access request form, matching the use cases described in the Standard Tier access request form."
  - Availability: "Vetted Product with development and standard tiers."
  - "r_member_social is a closed permission. We're not accepting access requests at this time due to resource constraints."
  - Deprecation notice: "The Marketing Version 202601 (Marketing January 2026) will be sunset on January 15, 2027."

### X (Twitter) API access
- Source: X API "Pricing", https://docs.x.com/x-api/getting-started/pricing. No date shown.
  - "The X API uses pay-per-usage pricing. No subscriptions—pay only for what you use."
  - "No contracts, subscriptions, or minimum spend. Start and stop anytime."
  - "If you need higher volume, upgrade to an Enterprise plan."
  - "Pay-per-usage plans are capped at 3 million Post reads per monthly billing cycle."
- Source: "About the X API", https://docs.x.com/x-api/getting-started/about-x-api. No date shown.
  - "X API v2 uses pay-per-usage pricing"
  - "Purchase credits, deducted per request"
- RENAMED/RETIRED: the current docs do not mention the old Free, Basic and Pro subscription tiers. Describe access as pay-per-use credits plus Enterprise, not as tiers. The docs read gave no per-post write limit.

### TikTok Content Posting API
- Source: "Content Posting API - Get Started", https://developers.tiktok.com/doc/content-posting-api-get-started. Last updated November 26, 2026.
  - "To enable the direct posting of content on authorized users' profiles, you need to enable the Direct Post configuration"
  - "All content posted by unaudited clients will be restricted to private viewing mode."
  - (paraphrase) Clients "must undergo an audit" to lift the restriction, "to verify compliance with our Terms of Service."
- Source: "Direct Post" API reference, https://developers.tiktok.com/doc/content-posting-api-reference-direct-post. Last updated November 25, 2026.
  - "Unaudited clients can only post to a private account."
  - "Query creator information to render the UI elements to be displayed on the Export page of your app."
  - Error texts: "The daily post cap from the API is reached for the current user." / "The daily quota for active publishing users from your client is reached."
- Source: "Upload" (to inbox) API reference, https://developers.tiktok.com/doc/content-posting-api-reference-upload-video. Last updated November 26, 2026.
  - Uploaded content goes to the user's TikTok inbox: "they must click on inbox notifications to continue the editing flow in TikTok and complete the post."
  - "There may be at most 5 pending shares within any 24-hour period."
  - "Each user access_token is limited to 6 requests per minute."

### YouTube Data API uploads
- Source: "Videos: insert", https://developers.google.com/youtube/v3/docs/videos/insert. No date shown.
  - "A call to this method uses the dedicated Video Uploads quota bucket"
  - "1 unit per call, with default limits of 100 uploads per day and 100 per minute per project." (may be a partial or paraphrased quote)
- Source: YouTube Data API "Revision History", https://developers.google.com/youtube/v3/revision_history. Entry dated November 2, 2026.
  - "Videos uploaded through the videos.insert method from unverified API projects are no longer restricted to private viewing mode."
  - "This change reverses the policy announced on July 28, 2020, which restricted videos uploaded from unverified API projects created after that date to private viewing mode until the project completed an audit."
  - "If you don't specify a value for the status.privacyStatus property in a videos.insert request, the uploaded video's privacy status defaults to public."
  - "Certain uploads might default to private based on creator account settings, as explained in the YouTube Help Center."
- RETIRED RULE: the July 28, 2020 entry said "All videos uploaded using the videos.insert endpoint from unverified API projects created after 28 July 2020 will be restricted to private viewing mode." That no longer applies. Do NOT say unverified projects upload as private.

## 2. Scheduling tools (no prices)

### Buffer
- Source: "Social Media AI Tools for Content Creation | Buffer", https://buffer.com/ai-assistant. No date shown.
  - "Our AI Assistant helps you brainstorm ideas, rewrite content, and craft platform-specific posts"
  - "Turn a single post into multiple formats and styles tailored to each social media platform."
  - "Adjust the tone, length, style or structure of your content in just a single click."
  - "You can use Buffer's AI Assistant without any limits by signing up for a free Buffer account"
- UNVERIFIED (support.buffer.com returned 429): "Managing and approving draft posts" support article. Snippet: "while drafts are available on all plans, approving drafts is only available on our Team plan." The "Using Buffer's AI Assistant" support article (support.buffer.com/article/583) also returned 429. Its snippet says "available on our newest plans", which conflicts with the marketing page.

### Hootsuite
- Source: "Streamline approvals with the top social media approval workflow software", https://hootsuite.com/platform/social-media-approval-tool. No date shown.
  - "Hootsuite Super Admins can designate up to three layers of approvals."
  - "Admins set permissions that determine who can create and approve content."
  - "Currently, users on Advanced (with multiple users), Business, and Enterprise plans get access to content approval workflows."
- Source: "The best AI copywriting tools for 2026 (free and paid)", Hootsuite blog, Sarah Israel, June 10, 2026, https://blog.hootsuite.com/ai-copywriting/
  - "Generate new social media captions from a prompt, in a specific tone or style you choose."
  - "OwlyGPT analyzes your past posts and tailors its tone and wording to sound just like you."
  - "OwlyWriter is included in all Hootsuite plans" (a price follows in the original, omitted here)
- RENAME FLAG: the OwlyWriter AI product URL (https://www.hootsuite.com/platform/owly-writer-ai) now serves a page titled "Wisdom: the AI teammate that knows what's actually worth your time on social". No date shown.
  - "Yeti and OwlyGPT have evolved into Wisdom."
  - "Turn insights into ready-to-review social posts, campaign ideas, content briefs, images, and captions in seconds."
  - "people remain in control of reviewing, approving, and publishing content."
  - Hootsuite help (help.hootsuite.com) returned 401. Name it "Hootsuite's AI (OwlyWriter AI, now part of Wisdom)" with care. The rename is only partly confirmed, by Hootsuite's own product page.

### Sprout Social
- Source: "Sprout AI", https://sproutsocial.com/ai/. No date shown.
  - "Generate and refine copy with AI Assist, ensuring every message is on-brand and engaging."
  - "Maximize reach by publishing at the precise moment your audience is most active using Optimal Send Times."
- Source: "How to build a seamless social media approval process", Sprout Insights, July 25, 2024, https://sproutsocial.com/insights/message-approval-workflow
  - "...create multi-step, multi-user workflows for submitting, reviewing and approving (or rejecting) social media messages"
  - "External approver collaboration to involve clients or stakeholders outside your organization"
  - "Choose Any or All for sign-off requirements"
- UNVERIFIED (support.sproutsocial.com returned 403): the plan rule "Approval Workflows are available on Sprout's Professional and Advanced plans." Also from snippets: Sprout's AI feature table lists message approval workflows as "Automation", not AI. "Enhance by AI Assist" and "Generate Posts by AI Assist" exist in Compose.

### Later
- Source: "Social Media Approval Workflow & Collaboration | Later", https://later.com/social-media-approval-workflow/. No date shown.
  - "Later's approval workflow works on scheduled and draft posts"
  - "You can share posts with external reviewers for feedback even if they don't have a Later account"
  - "Members can collaborate and request approval but can't approve content themselves"
  - "Team collaboration and content approvals are available on Growth plans and higher."
  - "The in-app notification center for approval activity requires a Scale plan."
- Source: "AI Social Media Tools: Captions, Ideas & More | Later", https://later.com/social-media-ai-tools/. No date shown.
  - The caption tool "generates captions based on a few keywords describing your post."
  - "Later's AI content creation tools, Caption Writer and Ideas, draw from the same monthly credit pool."
  - "Later's AI tools run on paid plans, but every plan includes a 14-day free trial"
- UNVERIFIED: a Later help article (help.later.com/hc/articles/12252569781015) returned 404. A snippet says Caption Writer is a beta feature.

## 3. Platform AI-content labelling

### Meta
- Source: "Our Approach to Labeling AI-Generated Content and Manipulated Media", Meta Newsroom, April 5, 2024 (updated through December 2, 2026), https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/
  - RENAMED (July 1, 2024 update): "we're updating the "Made with AI" label to "AI info" across our apps, which people can click for more information."
  - (Sept 12, 2024 update) "For content that we detect was only modified or edited by AI tools, we are moving the "AI info" label to the post's menu."
  - (Dec 2, 2026 update) "we're updating our approach to encourage more people to self-disclose when they use AI" (fragment; full update not read)
- Source: "Labeling AI-Generated Images on Facebook, Instagram and Threads", Nick Clegg, February 6, 2024 (updated April 1, 2025), https://about.fb.com/news/2024/02/labeling-ai-generated-images-on-facebook-instagram-and-threads/
  - "We'll require people to use this disclosure and label tool when they post organic content with a photorealistic video or realistic-sounding audio that was digitally created or altered, and we may apply penalties if they fail to do so." (sentence rebuilt from fetched fragments plus snippet, so check before quoting)
  - The article refers to "the 'AI generated' information in the C2PA and IPTC technical standards."
- UNVERIFIED: the Meta Help Centre page "AI content identification and labelling on Meta products" (https://www.meta.com/en-gb/help/artificial-intelligence/1783222608822690/) did not render.

### TikTok
- Source: "Integrity and Authenticity", TikTok Community Guidelines, released August 25, 2026, effective September 24, 2026, https://www.tiktok.com/community-guidelines/en/integrity-authenticity
  - "we require creators to label AI-generated or significantly edited content that shows realistic-looking scenes or people"
- Source: "Supporting responsible, transparent AI-generated content", TikTok Transparency Center, no date shown (© 2025), https://www.tiktok.com/transparency/en/supporting-responsible-transparent-ai-generated-content/
  - "Content Credentials attach metadata to content, which enables our systems to instantly recognize and label AIGC."
  - "providing a tool for our creators to easily label their own AIGC uploaded to TikTok"
- UNVERIFIED: the support page "About AI-generated content" redirected to a page that did not render.

### YouTube
- Source: "Disclosing use of GenAI content", YouTube Help, https://support.google.com/youtube/answer/14328491. No date shown.
  - "We require creators to disclose AI-generated or altered content that seems realistic."
  - Example: "Making it look like a real person has been arrested or imprisoned."
  - Minor edits that are "primarily aesthetic" do not need disclosure (paraphrase; examples include beauty filters, captions, upscaling).
  - Creators who repeatedly don't disclose "may be subject to manual application of a label."
  - (paraphrase) Penalties can include removing content or suspension from the YouTube Partner Program. Labels show in the expanded description, or in the player for some content.

### LinkedIn
- Source: "Content credentials | LinkedIn Help", https://www.linkedin.com/help/linkedin/answer/a6282984. "Last updated: 1 month ago".
  - "Image and video content that is cryptographically signed using C2PA Content Credentials will be noted with the C2PA icon"
  - "Members can view the Content Credentials on all image and video content that has C2PA information attached."
  - "This is information on whether AI was used to generate or edit any part of the content."
  - "The icon will be visible to all viewers of your content."
  - "Although it's not yet possible to identify and label all AI-generated and modified content, ..."
  - For ads: "the C2PA icon will only appear on single image or video ads when the image or video is uploaded."

## 4. Alt text

### Facebook
- Source: "Edit the alternative text for a photo on Facebook", https://www.facebook.com/help/214124458607871. No date shown.
  - "Alternative text (alt text) is a text-based description added to an image"
  - "The automatically generated text will be shown on the left of your photo."
  - "To save your alt text, click Save in the bottom left."

### Instagram
- Instagram Graph API: alt_text was added for image posts on March 24, 2025 (see the Content Publishing source above). That page notes "Reels and stories are not supported." for alt_text.
- UNVERIFIED: Instagram Help (https://help.instagram.com/iphone-app/503708446705527) did not render. Snippets: "Tap Advanced Settings at the bottom of the screen. Tap Write Alt Text." Automatic alt text uses object recognition.

### LinkedIn
- Source: "Share photos on LinkedIn | LinkedIn Help", https://www.linkedin.com/help/linkedin/answer/100983. "Last updated: 2 weeks ago".
  - "Click ALT to add alternative text for members using voice-over screen readers."
  - "Tap ALT to add alternative text for members using voice-over screen readers." (mobile)

### X
- UNVERIFIED: help.x.com (write image descriptions) returned 403 and was not retried.
- Source: X API "Create Media Metadata", https://docs.x.com/x-api/media/create-media-metadata. No date shown.
  - The alt_text.text field has schema maxLength 1000 (paraphrase of the schema, no prose sentence).


## Appendix B · Rules

# AI social media automation: rules and primary-source quotes (Part A)

Researched: 10 December 2026. Quotes are verbatim from the primary source unless marked. VERIFIED = text read on the primary source in this session.
Note: the WebFetch tool truncates quotes to ~125 characters, so where a full paragraph was needed it was pulled directly from the page (Cornell LII mirror of eCFR, Copyright Office PDF). ecfr.gov redirected to a bot check and was not retried.

---

## 1. FTC Endorsement Guides (16 CFR Part 255, revised 2023)

**Source:** 16 CFR § 255.5 Disclosure of material connections. Publisher: Legal Information Institute (Cornell), reproducing the eCFR. URL: https://www.law.cornell.edu/cfr/text/16/255.5
**Revision:** Federal Register final notice 88 FR 48092, 26 July 2023 (https://www.federalregister.gov/documents/2023/07/26/2023-14795/guides-concerning-the-use-of-endorsements-and-testimonials-in-advertising). Date confirmed via search result, Federal Register page not opened: UNVERIFIED (date only).
**Status: VERIFIED (text)**

§ 255.5(a), verbatim:
> "When there exists a connection between the endorser and the seller of the advertised product that might materially affect the weight or credibility of the endorsement, and that connection is not reasonably expected by the audience, such connection must be disclosed clearly and conspicuously. Material connections can include a business, family, or personal relationship. They can include monetary payment or the provision of free or discounted products (including products unrelated to the endorsed product) to an endorser, regardless of whether the advertiser requires an endorsement in return."

> "A material connection needs to be disclosed when a significant minority of the audience for an endorsement does not understand or expect the connection."

The Guides are advisory interpretations of section 5 of the FTC Act, not a rule in themselves (per the Federal Register notice).

### FTC "Disclosures 101 for Social Media Influencers"
**Publisher:** Federal Trade Commission. URL: https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers
**Date shown:** November 2019. **Status: VERIFIED**

> "The disclosure should be placed with the endorsement message itself."
> "Don't mix your disclosure into a group of hashtags or links."
> "So are terms like "advertisement," "ad," and "sponsored.""
> "Don't assume that a platform's disclosure tool is good enough"
> "A "material connection" to the brand includes a personal, family, or employment relationship or a financial relationship"

Page relevance: AI-drafted or employee-advocacy posts that promote the brand still need the material-connection disclosure; an auto-scheduler must not strip it or bury it in a hashtag block.

---

## 2. FTC Consumer Reviews and Testimonials rule (16 CFR Part 465)

**Source:** 16 CFR Part 465, via Cornell LII. URLs: https://www.law.cornell.edu/cfr/text/16/465.8 , https://www.law.cornell.edu/cfr/text/16/465.2 , https://www.law.cornell.edu/cfr/text/16/465.1
**Federal Register:** 89 FR 68034, published 22 August 2024; "This rule is effective October 21, 2024." (https://www.federalregister.gov/documents/2024/08/22/2024-18519/trade-regulation-rule-on-the-use-of-consumer-reviews-and-testimonials). Effective date from search snippet of FR text: UNVERIFIED on page, consistent with FTC press release ("effective 60 days after ... published").
**Status: VERIFIED (rule text)**

§ 465.8 Misuse of fake indicators of social media influence, verbatim in full:
> "It is an unfair or deceptive act or practice and a violation of this part for anyone to: (a) Sell or distribute fake indicators of social media influence that they knew or should have known to be fake and that can be used by individuals or businesses to materially misrepresent their influence or importance for a commercial purpose; or (b) Purchase or procure fake indicators of social media influence that they knew or should have known to be fake and that materially misrepresent their influence or importance for a commercial purpose."

§ 465.1 definition:
> "Indicators of social media influence means any metrics used by the public to make assessments of an individual's or entity's social media influence, such as followers, friends, connections, subscribers, views, plays, likes, saves, shares, reposts, and comments."

§ 465.2(a) (fake reviews; the rule text does not use the word "AI"):
> "It is an unfair or deceptive act or practice and a violation of this part for a business to write, create, or sell a consumer review, consumer testimonial, or celebrity testimonial that materially misrepresents, expressly or by implication: (1) That the reviewer or testimonialist exists; (2) That the reviewer or testimonialist used or otherwise had experience with the product, service, or business that is the subject of the review or testimonial; or (3) The reviewer's or testimonialist's experience with the product, service, or business that is the subject of the review or testimonial."

### FTC press release (AI link)
**Title:** "Federal Trade Commission Announces Final Rule Banning Fake Reviews and Testimonials". Publisher: FTC. Date: 14 August 2024. URL: https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials **Status: VERIFIED**
> "reviews and testimonials that misrepresent that they are by someone who does not exist, such as AI-generated fake reviews"
> "The final rule prohibits anyone from selling or buying fake indicators of social media influence"

---

## 3. UK: ASA/CAP "#ad" guidance and DMCC Act 2024 fake reviews

### ASA "Recognising ads: Social media and influencer marketing" (Advice Online)
**Publisher:** Advertising Standards Authority / CAP. URL: https://www.asa.org.uk/advice-online/recognising-ads-social-media.html
**Date shown:** 06 Aug 2026. **Status: VERIFIED**
> "a prominent 'ad' label upfront (which usually means 'at the beginning')"
> "It's not necessary to use a '#' as part of the label."
> "the term "sponsored" is open to varied interpretation."
> "Abbreviated labels such as "aff", "sp", "spon"" (likely insufficient)
> "discount codes were not recognised as ads by most participants."
Also: ASA/CAP/CMA "Influencers' guide to making clear that ads are ads" PDF (https://www.asa.org.uk/static/17cf70a4-f904-4684-a68c8310ba7700e1/Influencers-guide-to-making-clear-that-ads-are-ads.pdf) - not opened: UNVERIFIED.

### DMCC Act 2024, Schedule 20, paragraph 13
**Publisher:** legislation.gov.uk. URL: https://www.legislation.gov.uk/ukpga/2024/13/schedule/20 **Status: VERIFIED**
> 13(1): "Submitting, or commissioning another person to submit or write— (a) a fake consumer review, or (b) a consumer review that conceals the fact it has been incentivised."
> 13(2): "Publishing consumer reviews, or consumer review information, in a misleading way."
> 13(5)(b): ""fake consumer review" means a consumer review that purports to be, but is not, based on a person's genuine experience;"

**In force:** 6 April 2025, via the DMCC Act 2024 (Commencement No. 2) Regulations 2025 (SI 2025/272) - from law-firm commentary (e.g. https://cms.law/en/gbr/legal-updates/the-dmcc-act-consumer-elements-come-into-force-from-6-april-2025): UNVERIFIED on legislation.gov.uk. CMA press release "CMA to boost consumer and business confidence as new consumer protection regime comes into force", gov.uk, dated 7 April 2025 (https://www.gov.uk/government/news/cma-to-boost-consumer-and-business-confidence-as-new-consumer-protection-regime-comes-into-force) says the provisions "are now in force" and: "The DMCCA includes an explicit ban on the posting and commissioning of fake reviews" - VERIFIED. CMA fake reviews guidance (CMA208) not opened.

---

## 4. EU AI Act Article 50 (transparency)

**Publisher:** European Commission AI Act Service Desk. URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 **Status: VERIFIED** (quoted in fragments due to tool limit; joined here in order)

Art. 50(4):
> "Deployers of an AI system that generates or manipulates image, audio or video content constituting a deep fake, shall disclose that the content has been artificially generated or manipulated."
> "Deployers of an AI system that generates or manipulates text which is published with the purpose of informing the public on matters of public interest shall disclose that the text has been artificially generated or manipulated. This obligation shall not apply where the use is authorised by law to detect, prevent, investigate or prosecute criminal offences or where the AI-generated content has undergone a process of human review or editorial control and where a natural or legal person holds editorial responsibility for the publication of the content."

Art. 50(2) (providers): outputs "marked in a machine-readable format and detectable as artificially generated or manipulated."
Art. 50(5): information given "at the latest at the time of the first interaction or exposure".

**Application date:** Article 113, https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113 (VERIFIED): "It shall apply from 2 August 2026." Article 50 has no separate date, so it applies from 2 August 2026.
**Transitional (Digital Omnibus, marked "NEW"):** Article 111(4), https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-111 (VERIFIED): providers of systems "that have been placed on the market before 2 August 2026 shall take the necessary steps in order to comply with Article 50(2) by 2 December 2026." This concerns providers (50(2)), not deployer disclosure (50(4)).

Page relevance: marketing posts are mostly not "public interest" text, but AI images/video that look real (deep fakes) need disclosure; human review plus editorial responsibility is the text carve-out - supports an approval step.

---

## 5. US Copyright Office, Copyright and AI Part 2: Copyrightability

**Publisher:** U.S. Copyright Office. Date shown: "january 2025" (cover); copyright.gov/ai lists release 29 January 2025. URL: https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf **Status: VERIFIED** (text extracted from the PDF)

> "Questions of copyrightability and AI can be resolved pursuant to existing law, without the need for legislative change." (Executive summary, conclusions)
> "The Office concludes that, given current generally available technology, prompts alone do not provide sufficient human control to make users of an AI system the authors of the output." (Analysis)
> "in many circumstances these outputs will be copyrightable in whole or in part--where AI is used as a tool, and where a human has been able to determine the expressive elements they contain. Prompts alone, however, at this stage are unlikely to satisfy those requirements." (V. Conclusion, p. 41)

---

## 6. Accessibility: WCAG 2.2 SC 1.1.1 Non-text Content (Level A)

**Title:** Web Content Accessibility Guidelines (WCAG) 2.2. Publisher: W3C. URL: https://www.w3.org/TR/WCAG22/ Date shown: W3C Recommendation 12 December 2024. **Status: VERIFIED**
> "All non-text content that is presented to the user has a text alternative that serves the equivalent purpose, except for the situations listed below."

Page relevance: auto-published images need alt text; WCAG governs web content, so present it as the accepted standard, not a legal mandate for social posts.
