# Evidence (read 21 Dec 2026, quotes rechecked with curl)

| Fact in the article | Source | Quote |
|---|---|---|
| DocuSign envelope-delivered means opened, not email delivery | https://developers.docusign.com/platform/webhooks/connect/event-triggers/ | "when all recipients have opened the envelope"; "This does not signify an email delivery of an envelope" |
| DocuSign completed and voided statuses | https://developers.docusign.com/docs/esign-rest-api/esign101/concepts/envelopes/status-codes/ | completed: "The envelope has been completed by all the recipients"; voided: "has been voided by the sender or has expired" |
| Dropbox Sign viewed vs all signed, declined, expired events | https://developers.hellosign.com/docs/events/overview/ | "The signature request has been viewed."; "All signers have completed all required fields for the signature request." |
| ESIGN Act legal effect | https://www.law.cornell.edu/uscode/text/15/7001 | "with respect to any transaction in or affecting interstate or foreign commerce ... may not be denied legal effect, validity, or enforceability solely because it is in electronic form" |
| Google Docs template merge | https://developers.google.com/workspace/docs/api/how-tos/merge | "use the Google Drive API to make a copy of the document"; ReplaceAllTextRequest via batchUpdate |
| Word Online (Business) template action, Premium, 10 MB, MFA | https://learn.microsoft.com/en-us/connectors/wordonlinebusiness/ | "Reads a Microsoft Word template to then fill the template fields with selected dynamic values to generate a Word Document"; "If a Multi-factor Authentication (MFA) conditional access policy is enabled, the Populate a Microsoft Word template action cannot be used." |

## Deliberately not used
- HubSpot workflows documentation page: returned 404 when checked; no HubSpot capability is claimed.
- uscode.house.gov: JavaScript-only; Cornell LII mirror used instead.
- Vendor win-rate, time-saved and open-rate statistics from competitor pages: no primary source.

## Fictional content (labeled in the article)
Approval thresholds (10 business days, Net 30, 25% deposit, $100,000), the consulting firm, the distributor client, the $48,000 fee and version numbers.
