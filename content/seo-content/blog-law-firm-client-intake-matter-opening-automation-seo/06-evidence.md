# Evidence: /blog/law-firm-client-intake-matter-opening-automation

All sources were read on 22 Dec 2026, with curl and pdftotext. Quotes are verbatim, except that straight apostrophes were changed to curly ones and two sentence-initial capitals were lowercased ("Even when…", "Managerial lawyers…").

**americanbar.org refused every automated request**, both curl and the web-fetch agent: HTTP 403 for Model Rule 1.18, its comments, Rule 1.5, and the Formal Opinion 510 and 512 PDFs. So:
- the rule text comes from Minnesota's adopted rule;
- Opinion 510 is described only through the ABA Business Law Section's Business Law Today;
- Opinion 512 is quoted as reproduced in NCBE's The Bar Examiner.

The post links the official Opinion 512 PDF. That URL is the one The Bar Examiner cites, and it answers 403 to automated link checkers.

| Claim in the post | Verbatim source text | Source |
|---|---|---|
| Prospective client definition | "(a) A person who consults with a lawyer about the possibility of forming a client-lawyer relationship with respect to a matter is a prospective client." | Minnesota Rule 1.18. https://www.revisor.mn.gov/court_rules/rule/prcond-1.18/pdf |
| Confidentiality even without engagement | "(b) Even when no client-lawyer relationship ensues, a lawyer who has consulted with a prospective client shall not use or reveal information obtained in the consultation, except as Rule 1.9 would permit with respect to information of a former client." | same |
| Significantly harmful information | "(c) A lawyer subject to paragraph (b) shall not represent a client with interests materially adverse to those of a prospective client in the same or a substantially related matter if the lawyer received information from the prospective client that could be significantly harmful to that person in the matter … no lawyer in a firm with which that lawyer is associated may knowingly undertake or continue representation in such a matter, except as provided in paragraph (d)." | same |
| Limit the initial consultation | "[4] In order to avoid acquiring disqualifying information from a prospective client, a lawyer considering whether or not to undertake a new matter should limit the initial consultation to only such information as reasonably appears necessary for that purpose." | same (Comment) |
| D.C. variant wording | "(a) A person who discusses with a lawyer the possibility of forming a client-lawyer relationship with respect to a matter is a prospective client. (b) … shall not use or reveal information learned in the consultation, except as permitted by Rule 1.6." | https://dcbar.org/for-lawyers/legal-ethics/rules-of-professional-conduct/client-lawyer-relationship/duties-to-prospective-client |
| Texas has no Rule 1.18 | "Texas does not have a version of Rule 1.18." | Business Law Today, 13 June 2024 (footnote). https://businesslawtoday.org/2024/06/conflicts-and-imputation-from-the-client-that-never-was/ |
| Opinion 510 warning and limit | "Formal Op. 510 suggests that lawyers provide a warning that they've not yet agreed to take on the matter and information should be limited only to what's necessary for the lawyer to determine whether to move forward." | same |
| Opinion 512 date | "On July 29, 2024, the American Bar Association (ABA) Standing Committee on Ethics and Professional Responsibility issued Formal Opinion 512, "Generative Artificial Intelligence Tools,"" | https://thebarexaminer.ncbex.org/article/fall-2024/generative-artificial-intelligence-tools/ |
| Self-learning tools need informed consent | "…"many of today's self-learning GAI tools are designed so that their output could lead directly or indirectly to the disclosure of information relating to the representation of a client, a client's informed consent is required prior to inputting information relating to the representation into such a GAI tool."" | same (quoting the opinion) |
| Read the terms | "…can start by "read[ing] and understand[ing] the Terms of Use, privacy policy, and related contractual terms and policies of any GAI tool they use to learn who has access to the information…"" | same |
| Supervisory policies | ""Managerial lawyers must establish clear policies regarding the law firm's permissible use of GAI, and supervisory lawyers must make reasonable efforts to ensure that the firm's lawyers and nonlawyers comply with their professional obligations when using GAI tools."" | same |
| California: agentic intake example | "Examples include pleading revisions across multiple iterations, preparing discovery responses, coordinating review of documents, and autonomously facilitating client intake." / "Yet, this autonomy does not satisfy a lawyer's duty to exercise independent judgment, nor does it alter an attorney's existing ethical obligations." | State Bar of California, Practical Guidance (approved by the Board of Trustees on May 14, 2026). https://www.calbar.ca.gov/Portals/0/documents/ethics/Generative-AI-Practical-Guidance.pdf |
| California: confidential input and vendor terms | "As a general matter, an attorney must not input any confidential information of the client into a generative AI solution that may present material risks to confidentiality or security, absent informed client consent" / "Reasonable efforts require more than reliance on generalized marketing assurances." | same |
| Fee communication example | "(b) The scope of the representation and the basis or rate of the fee and expenses for which the client will be responsible shall be communicated to the client, preferably in writing, before or within a reasonable time after commencing the representation" | Minnesota Rule 1.5. https://www.revisor.mn.gov/court_rules/rule/prcond-1.5/pdf |
| Docusign sent vs completed | "sent An email notification with a link to the envelope has been sent to at least one recipient." / "completed The envelope has been completed by all the recipients." | https://developers.docusign.com/docs/esign-rest-api/esign101/concepts/envelopes/status-codes/ |
| Docusign Connect retries | "If message delivery for a given envelope fails, retries will be attempted using exponential back-off. … Five minutes later … Once per day for a 15-day span" | https://developers.docusign.com/platform/webhooks/connect/ |
| Clio webhook expiry and matter events | "If you don't provide one when creating the webhook, it defaults to 3 days after creation. The maximum is 31 days." / "matter_opened A matter's status changes to Open." | https://docs.developers.clio.com/guides/clio-manage/webhooks/ |

## Wording choices that keep claims inside the sources

- **State adoption:** "Each state adopts its own rules of professional conduct, and many include a rule numbered 1.18." The search results showed Rule 1.18 pages for NH, MA, ND, MN, D.C., NY and OR. No count of states is claimed.
- **Opinion 510:** the post does not give its date, because the issue date was not read on a primary page.
- **Rule 1.5:** the post quotes Minnesota as one state's example, not the Model Rule.

## Company facts

"Founded in 2022" and "1,000+ projects" are owner-confirmed (memory: company-facts-confirmed). The post says they are company facts, not results for law firms.

## Fictional

The Columbus firm, Kestrel Fabrication LLC, Northgate Supply and its holding company, IN-2291, the dates and the outcome are invented and labeled.
