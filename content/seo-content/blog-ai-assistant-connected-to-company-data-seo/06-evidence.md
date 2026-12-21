# 06 - Evidence: AI assistant connected to company data (21 Dec 2026)

Gathered by an evidence agent from primary pages, then the quotes used in the post were re-checked by curl against raw HTML on 21 Dec 2026 (all matched; NIST AU-3 checked in the official OSCAL catalog JSON, release 5.2.0).

Used in the post: items 1, 3, 5, 6, 7, 8, 9, 10. Not used: item 2 (Copilot price, NOT VERIFIED, and the service page already carries dated prices), item 4 (connectors ACL; listed in sources only), item 11 (HubSpot wording does not say it respects permissions; Salesforce NOT VERIFIED), so the post says only that many CRMs include an assistant.

---

# Evidence: internal AI assistant connected to company data (primary sources)

Checked 2026-12-21. Method: `curl -s -L -A "Mozilla/5.0"` saved raw HTML, then `grep -F` on raw HTML (after normalising &nbsp;, &#39;, curly apostrophes and whitespace).
"curl-verified" = the exact sentence is in the raw HTML. "curl-verified (inline tags)" = the words are in the raw HTML in that order, but split by inline markup such as `<strong>`, `<em>`, `<a>` or `<code>`. No search snippets were used.

---

## 1. Microsoft 365 Copilot respects existing permissions
- URL requested: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- Redirects to (cite this one): https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy
- Opened: yes (HTTP 200)
- Quote: "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions." [curl-verified]
- Note: the page now says "Microsoft Copilot", not "Microsoft 365 Copilot", in this sentence.

## 2. Microsoft 365 Copilot price per user per month
- Tried: https://www.microsoft.com/en-us/microsoft-365/copilot/enterprise (curl 403; WebFetch timed out), https://www.microsoft.com/en-us/microsoft-365/copilot/business (curl 403), https://www.microsoft.com/en-us/microsoft-365/copilot/pricing (curl 403; WebFetch timed out)
- Also opened: https://learn.microsoft.com/en-us/copilot/plan/copilot-license-options (200). It gives no dollar price.
- Status: **NOT VERIFIED**. Do not state a price or billing terms.

## 3. OpenAI ChatGPT company knowledge / connectors respect permissions
- URL: https://openai.com/index/introducing-company-knowledge/ (opened, 200)
  - "Company knowledge respects your existing company permissions, so ChatGPT only has access to what each user is already authorized to view." [curl-verified]
  - Also on the page: "Privacy : Company knowledge respects your existing permissions—ChatGPT can only access what each user is already allowed to view." [WebFetch only / text extraction, not separately grepped]
- URL: https://help.openai.com/en/articles/12628342-company-knowledge-in-chatgpt (opened, 200; title "Company knowledge in ChatGPT | OpenAI Help Center")
  - "Company Knowledge respects permissions in the connected source." [curl-verified]
  - "A member can retrieve only information they are already allowed to access through the app connection." [curl-verified]
  - FAQ text from the extracted page: "Does Company Knowledge respect our existing permissions? Yes. ChatGPT can only access what each user is already allowed to view." [taken from extracted text, not separately grepped]
- URL: https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt (opened, 200; redirected from .../11487775-connectors-in-chatgpt)
  - "App availability, account connections, workspace controls, and existing permissions still apply." [curl-verified]

## 4. Microsoft Graph / Copilot connectors: ACLs and permission trimming
- URL: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview (opened, 200; redirected from /microsoftsearch/connectors-overview)
  - "Each item includes content, metadata (like title and URL), and an access control list (ACL) that enforces permissions." [curl-verified]
  - "Enforce the source system's permissions, so a user only sees content they already have access to." [curl-verified]
  - "Permission-based filtering - Search and Copilot only show items to users who have access in the source system." [from extracted text, not separately grepped]
- URL: https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-items (opened, 200)
  - "The access control list (ACL) is used to specify whether the given roles are granted or denied access to view items in Microsoft experiences." [curl-verified]
  - "The ACL is an array of access control entries representing a Microsoft Entra user or group." [from extracted text]

## 5. Delegated vs app-only access (Microsoft identity platform)
- URL: https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview (opened, 200)
  - "The application can use delegated access, acting on behalf of a signed-in user, or app-only access, acting only as the application's own identity." [curl-verified]
  - "In this access scenario, the application acts on its own with no user signed in." (under the heading "App-only access (Access without a user)") [curl-verified]
- URL: https://learn.microsoft.com/en-us/entra/identity-platform/delegated-access-primer (opened, 200)
  - "When a user signs into an app and uses it to access some other resource, like Microsoft Graph, the app will first need to ask for permission to access this resource on the user's behalf." [curl-verified for the clause "the app will first need to ask for permission to access this resource on the user's behalf."]
  - "This common scenario is called delegated access." [from extracted text]
- URL: https://learn.microsoft.com/en-us/entra/identity-platform/app-only-access-primer (opened, 200)
  - "When an application directly accesses a resource, like Microsoft Graph, its access isn't limited to the files or operations available to any single user." [curl-verified]
  - "The app calls APIs directly using its own identity, and a user or app with admin rights must authorize it to access the resources." [curl-verified]
  - "In most cases, application-only access is broader and more powerful than delegated access , so you should only use app-only access where needed." [from extracted text; the space before the comma comes from a link]
  - "App roles should generally be as narrow as possible and support specific functional scenarios, since app-only access isn't constrained by user rights." [curl-verified for the clause "since app-only access isn't constrained by user rights."]

## 6. Microsoft Graph delta query and change notifications
- URL: https://learn.microsoft.com/en-us/graph/delta-query-overview (opened, 200)
  - "Delta query, also called change tracking , enables applications to discover newly created, updated, or deleted entities without performing a full read of the target resource with every request." [curl-verified from "enables applications..."]
  - "Using delta query helps you avoid constantly polling Microsoft Graph, as the app requests only data that changed since the last request." [curl-verified]
  - "Delta query uses a pull model, where the application requests changes from Microsoft Graph; while change notifications use a push model, where Microsoft Graph notifies the application of changes." [from extracted text]
- URL: https://learn.microsoft.com/en-us/graph/change-notifications-overview (opened, 200)
  - "Change notifications enable applications to receive alerts when a Microsoft Graph resource they're interested in changes; that is, created, updated, or deleted." [curl-verified]
  - "Change notifications follow an event-driven model where customers receive alerts when changes occur instead of them polling Microsoft Graph." [from extracted text]

## 7. Google Drive API: changes and push notifications
- URL: https://developers.google.com/workspace/drive/api/guides/push (opened, 200)
  - "The Google Drive API provides push notifications that let you monitor changes in resources." [curl-verified]
  - "Whenever a watched resource changes, the Google Drive API notifies your application." [curl-verified]
  - "Set up a ( notification channel ) for each resource endpoint you want to watch." [from extracted text]
- URL: https://developers.google.com/workspace/drive/api/guides/manage-changes (opened, 200)
  - "For Google Drive apps that must track changes to files, the changes collection provides an efficient way to detect all file changes, including those shared with a user." [curl-verified (inline tags): "changes" is wrapped in `<code>`/`<a>`]

## 8. Model Context Protocol
- URL: https://modelcontextprotocol.io/docs/getting-started/intro, which redirects to https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro (opened, 200; the site shows "Version 2026-07-28 (latest)")
  - "MCP (Model Context Protocol) is an open-source standard for connecting AI applications to external systems." [curl-verified for "is an open-source standard for connecting AI applications to external systems."]
- Security best practices, latest: https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices (opened, 200; reached from /specification/latest/basic/security_best_practices). The 2025-11-25 version has the same text.
  - "\"Token passthrough\" is an anti-pattern where an MCP server accepts tokens from an MCP client without validating that the tokens were properly issued to the MCP server and passes them through to the downstream API." [curl-verified (inline tags): "to the MCP server" is in `<em>`]
  - "MCP servers MUST NOT accept any tokens that were not explicitly issued for the MCP server." [curl-verified (inline tags): "MUST NOT" is in `<strong>`]
  - "Attackers can exploit MCP proxy servers that connect to third-party APIs, creating \" confused deputy \" vulnerabilities." [from extracted text]
- Authorization spec, latest: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization (opened, 200). The 2025-06-18 version has the same text.
  - "MCP servers MUST validate that access tokens were issued specifically for them as the intended audience, according to RFC 8707 Section 2." [curl-verified (inline tags)]
  - "MCP servers MUST NOT accept or transit any other tokens." [curl-verified (inline tags)]

## 9. OWASP Top 10 for LLM Applications 2025: LLM08:2025 Vector and Embedding Weaknesses
- URL: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/ (opened, 200)
  - "Vectors and embeddings vulnerabilities present significant security risks in systems utilizing Retrieval Augmented Generation (RAG) with Large Language Models (LLMs)." [curl-verified]
  - "Unauthorized Access & Data Leakage Inadequate or misaligned access controls can lead to unauthorized access to embeddings containing sensitive information." (heading, then sentence) [curl-verified for the sentence]
  - "Permission and access control Implement fine-grained access controls and permission-aware vector and embedding stores." (heading, then sentence) [curl-verified for the sentence]
  - "Ensure strict logical and access partitioning of datasets in the vector database to prevent unauthorized access between different classes of users or different groups." [from extracted text]
  - "A permission-aware vector database should be implemented to restrict access and ensure that only authorized groups can access their specific information." [curl-verified]
  - "In multi-tenant environments where multiple classes of users or applications share the same vector database, there's a risk of context leakage between users or queries." [from extracted text]

## 10. NIST SP 800-53 Rev. 5 AU-3 Content of Audit Records
- Tried: https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_53_5_1_1/home?element=AU-03 (200, but the page is built by JavaScript and the control text is not in the HTML)
- Used: NIST's official OSCAL catalog, https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json (opened, 200; metadata: "Electronic (OSCAL) Version of NIST SP 800-53 Rev 5.2.0 Controls and SP 800-53A Rev 5.2.0 Assessment Procedures", version 5.2.0)
  - Control statement [curl-verified in the JSON]:
    "Ensure that audit records contain information that establishes the following:
    a. What type of event occurred;
    b. When the event occurred;
    c. Where the event occurred;
    d. Source of the event;
    e. Outcome of the event; and
    f. Identity of any individuals, subjects, or objects/entities associated with the event."
    (The item labels a–f come from the OSCAL structure. I only grepped the first line and item f; I parsed the other items from the JSON.)
  - Guidance: "Audit record content that may be necessary to support the auditing function includes event descriptions (item a), time stamps (item b), source and destination addresses (item c), user or process identifiers (items d and f), success or fail indications (item e), and filenames involved (items a, c, e, and f) ." [parsed from the JSON]
  - Suggested citation: NIST SP 800-53 Rev. 5 (release 5.2.0), AU-3. A human-readable link could be the csrc CPRT URL above.

## 11. Optional: HubSpot / Salesforce built-in AI and permissions
- HubSpot: https://knowledge.hubspot.com/ai/use-breeze-assistant (opened, 200)
  - "User permissions determine which actions can be performed with Breeze Assistant." [curl-verified (inline tags): "User permissions" is a link]
  - "Breeze Assistant may not have access to the appropriate information in your HubSpot account due to account-level configuration or your user permissions ." [curl-verified (inline tags)]
  - "For file upload, CRM record analysis, and activity analysis the relevant switches in your AI settings must be turned on." [from extracted text]
  - "For example, add a file or use the @ key to reference a CRM record." [from extracted text]
  - Note: these sentences show that Breeze Assistant works with CRM records and depends on user permissions. They do not use the word "respects".
- HubSpot AI data security FAQ guesses (two URLs): 404.
- Salesforce: https://help.salesforce.com/s/articleView?id=ai.agent_user_permissions.htm&type=5 (200, but the page loads its content with JavaScript and the text is empty; WebFetch also returned no content). https://developer.salesforce.com/docs/einstein/genai/guide/agent-user.html returned 403. https://www.salesforce.com/agentforce/einstein-trust-layer/ returned 404. **Salesforce: NOT VERIFIED.**
