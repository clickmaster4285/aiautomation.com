# Evidence: /blog/patient-referral-management-automation

Every external fact in the post, with the verbatim text it rests on. A research agent gathered the quotes on 22 December 2026, and I re-checked each quoted string by fetching the page with curl the same day (all matched).

| Claim in post | Source | Verbatim text |
|---|---|---|
| Minimum necessary standard and the treatment exception | 45 CFR 164.502(b), https://www.law.cornell.edu/cfr/text/45/164.502 | "make reasonable efforts to limit protected health information to the minimum necessary to accomplish the intended purpose of the use, disclosure, or request." / (b)(2) "This requirement does not apply to:" (i) "Disclosures to or requests by a health care provider for treatment;" |
| Business associate assurance | 45 CFR 164.502(e)(1)(i), same URL | "…if the covered entity obtains satisfactory assurance that the business associate will appropriately safeguard the information." |
| Treatment disclosures | 45 CFR 164.506(c)(2), https://www.law.cornell.edu/cfr/text/45/164.506 | "A covered entity may disclose protected health information for treatment activities of a health care provider." |
| Business associate definition | 45 CFR 160.103, https://www.law.cornell.edu/cfr/text/45/160.103 | "…creates, receives, maintains, or transmits protected health information for a function or activity regulated by this subchapter…" |
| Access control, audit controls, encryption, transmission security | 45 CFR 164.312, https://www.law.cornell.edu/cfr/text/45/164.312 | (a)(1) "…allow access only to those persons or software programs that have been granted access rights…"; (a)(2)(iv) "Encryption and decryption (Addressable)."; (b) "…record and examine activity in information systems that contain or use electronic protected health information."; (e)(1) "…guard against unauthorized access to electronic protected health information that is being transmitted over an electronic communications network." |
| Section 1557 decision support tools | 45 CFR 92.210(a), https://www.law.cornell.edu/cfr/text/45/92.210 | "A covered entity must not discriminate on the basis of race, color, national origin, sex, age, or disability in its health programs or activities through the use of patient care decision support tools." |
| CMS50 measure | eCQI CMS50v14, 2026 period, https://ecqi.healthit.gov/ecqm/ec/2026/cms0050v14 | "Percentage of patients with referrals, regardless of age, for which the referring clinician receives a report from the clinician to whom the patient was referred"; referrals "on or before October 31"; measurement period "January 1, 2026 through December 31, 2026"; MIPS Quality ID 374 (on the page; not used in the post) |
| 360X profile | IHE PCC 360X supplement Rev. 1.2, 14 Apr 2021, https://www.ihe.net/uploadedFiles/Documents/PCC/IHE_PCC_Suppl_360X.pdf | "The goal of this profile is to enable improved care coordination between providers utilizing different Electronic Health Record technology (EHRT) / Health Information technology (HIT) when a patient is referred from one provider to another…" |
| Referral completion in one system | Patel et al., J Gen Intern Med 2018;33(5):715–721, https://pmc.ncbi.nlm.nih.gov/articles/PMC5910374/ | "referrals from a large primary care network to 20 high-volume specialties between July 1, 2015 and June 30, 2016" / "Of the 103,737 analyzed referral scheduling attempts, only 36,072 (34.8%) resulted in documented complete appointments." / "38.9% of scheduling attempts lacked appointment dates" |
| FHIR ServiceRequest | https://hl7.org/fhir/R4/servicerequest.html | "This resource may be used to share relevant information required to support a referral or a transfer of care request"; status "draft \| active \| on-hold \| revoked \| completed \| entered-in-error \| unknown" |
| FHIR Task | https://hl7.org/fhir/R4/task.html | "A task resource describes an activity that can be performed and tracks the state of completion of that activity." |
| FHIR Appointment | https://hl7.org/fhir/R4/appointment.html | status "proposed \| pending \| booked \| arrived \| fulfilled \| cancelled \| noshow \| entered-in-error \| checked-in \| waitlist" |
| Idempotent retries | AWS Builders' Library, https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ | "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects…" |

## Deliberately not used

- **hhs.gov pages** (minimum necessary guidance, business associate guidance, cloud computing "no-view" guidance, fax FAQ, no-certification statement): hhs.gov returned 403 to automated access. The regulation text from Cornell LII is used instead. The post makes the "no product is HIPAA compliant on its own" point as its own reasoning and quotes no HHS text for it.
- **2025 HIPAA Security Rule proposal**: its current status could not be verified today. The industry page already states it as of December 2026, so this post does not repeat it.
- **IHI/NPSF Closing the Loop guide, CMS TCPI PDFs**: binary PDFs, no PDF tool on this machine.
- **Salesforce Health Cloud referral docs**: 403.
- **Competitor statistics** (IHI referral counts, CRICO 23%, Phreesia percentages, LeadSquared dollar figure, Zocdoc targets): not verified at their primary source.
- **PMC7647022** (76.8% completion): not opened.
- **The ONC 360X wiki**: 403. The IHE supplement is used instead.
