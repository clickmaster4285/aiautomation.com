# 06 - Evidence: feature request management automation (21 Dec 2026)

Every quote was read on the primary page on 21 Dec 2026, by a fetch agent and then rechecked with curl on the served HTML (normalizing &nbsp; and curly apostrophes).

| Claim in the post | Source | Verbatim (checked) |
|---|---|---|
| RICE by Sean McBride, Intercom, 2018 | https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/ | Byline Sean McBride, "5 January 2018" |
| Impact scale | same | "3 for “massive impact”, 2 for “high”, 1 for “medium”, 0.5 for “low”, and finally 0.25 for “minimal”." |
| Confidence scale | same | "100% is “high confidence”, 80% is “medium”, 50% is “low”." |
| Effort in person-months, divides | same | "Effort is estimated as a number of “person-months”"; "more effort is a bad thing, so it divides the total impact." Impact numbers "get multiplied into the final score" (the formula itself is an image) |
| Not a hard rule | same | "RICE scores shouldn’t be used as a hard and fast rule." |
| Count is not a decision rule | https://www.productplan.com/learn/tracking-feature-requests | "Counting how many customers asked for the same feature is a useful data point, but a dangerous decision-making rule." |
| Request states | same | "Every request needs a clear state: under consideration, in progress, shipped, declined, or deferred with a reason." |
| Weighted scoring | https://www.productplan.com/glossary/weighted-scoring/ | "Weighted scoring prioritization uses numerical scoring to rank your strategic initiatives against benefit and cost categories" |
| Opportunity scoring basis | https://strategyn.com/outcome-driven-innovation-process/ | "Each desired outcome is rated for importance and satisfaction."; survey "typically 180 to 3,000 respondents" |
| JPD insights | https://support.atlassian.com/jira-product-discovery/docs/what-are-insights/ | sources include "support cases, sales opportunities"; "messages from stakeholders via platforms like Slack or Teams"; "a support ticket in Zendesk" |
| Productboard insight | https://support.productboard.com/hc/en-us/articles/360056354514-Link-feedback-to-feature-ideas-via-insights | "We call that link an insight."; "Identify which users requested a given feature idea." |
| Canny merge | https://help.canny.io/en/articles/5776649-merging-and-unmerging-posts | "Merging a post will bring over all the comments and votes into the remaining post"; "Merging a post does not send any user notifications"; Unmerge option |
| Google Play reviews limits | https://developers.google.com/android-publisher/reply-to-reviews | "the API shows only the reviews that include comments"; "You can retrieve only the reviews that users have created or modified within the last week"; CSV download alternative |
| Zendesk rate limits | https://developer.zendesk.com/api-reference/introduction/rate-limits/ | "If the rate limit is exceeded, the API responds with a 429 Too Many Requests status code"; per-plan table |
| Embeddings relatedness | https://developers.openai.com/api/docs/guides/embeddings (redirect from platform.openai.com) | "The distance between two vectors measures their relatedness." |
| Cosine similarity default | https://sbert.net/docs/sentence_transformer/usage/semantic_textual_similarity.html | "SimilarityFunction.COSINE (a.k.a “cosine”): Cosine Similarity (default)" |

## Deliberately not used
- Strategyn opportunity formula (Importance + max(Importance − Satisfaction, 0)): not on either page read; the post describes the method without a formula.
- Heck and Zaidman 2013 (duplicate feature requests in open-source trackers): the PDF could not be read as text here (no PDF tool); no figure cited.
- Pendo "Deal with similar requests" (404), Apple App Store Connect customer reviews (JavaScript-only body), Atlassian feature-request article (navigation only).
- Productboard "importance" line: the agent reported it but curl did not match it (markup), so it is not quoted.
- All vendor statistics from SERP snippets (HubSpot 28%, "22% shipped", "25 to 30% overlap"): vendor claims, unverified.
- Any impact vs effort definition: ProductPlan's value-vs-complexity URL 404s; described generically without a citation.

## Illustrative content
The worked example (B2B analytics product, accounts A to H), the weighted scores (3.90 / 3.25 / 2.40), the RICE inputs (48 / 7.5) and the match bands are invented and labeled as such. Arithmetic checked: 7 + 4 = 11 mentions; support 4 + 1 = 5, survey 2 + 1 = 3, sales 1 + 2 = 3; 8 unique accounts (C in both).
