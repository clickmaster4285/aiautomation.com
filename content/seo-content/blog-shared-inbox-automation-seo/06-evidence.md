# Primary-source fact sheet: shared mailbox automation (gathered 2026-12-19)

Method note: Microsoft Learn and Stripe pages came back as raw page text, so those quotes are copied exactly. Google, OWASP, AWS, RFC and CISA pages came back through the fetch tool's extractor. Quotes it put in quotation marks are given as returned, but check them against the page before publishing word for word. "Date" is the page's own updated_at value where one exists. No secondary sources were used.

---

## Google

### 1. Gmail message id / threadId: VERIFIED
- URL: https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages
- id: "The immutable ID of the message."
- threadId: "The ID of the thread the message belongs to."
- historyId: "The ID of the last history record that modified this message."
- labelIds: "List of IDs of labels applied to this message."
- Threads (https://developers.google.com/workspace/gmail/api/guides/threads), criteria for a message to join a thread: "The requested threadId must be specified as part of the drafts.message or messages resource you supply with your request." / "The `References` and `In-Reply-To` headers must be set in compliance with the RFC 2822 standard." / "The `Subject` headers must match."
- Date: none shown on either page.

### 2. Gmail push notifications (users.watch + Pub/Sub): VERIFIED
- URL: https://developers.google.com/workspace/gmail/api/guides/push
- "You must call the watch method at least once every 7 days or you'll stop receiving updates for the user."
- "We recommend calling watch once per day."
- Payload: message.data "decodes to a JSON object containing the email address and the new mailbox history ID for the user"
- "You can then use the history.list method to get the change details for the user since their last known historyId"
- "Each Gmail user being watched has a maximum notification rate of one event per second."
- Date: none shown.

### 3. history.list with a startHistoryId that is too old: VERIFIED
- URL: https://developers.google.com/workspace/gmail/api/guides/sync
- If startHistoryId is outside the available range, "the Gmail API returns an `HTTP 404` error response" ... "your client must perform a full sync."
- "History records are typically available for at least one week and often longer." The page also says the window can be shorter, and that in rare cases records may be unavailable.
- Date: none shown.

### 4. Gmail scopes and their classification: VERIFIED
- URL: https://developers.google.com/workspace/gmail/api/auth/scopes
- gmail.readonly (Restricted): "View your email messages and settings."
- gmail.modify (Restricted): "Read, compose, and send emails from your Gmail account." Also: "This scope does not allow immediate, permanent deletion of threads and messages, bypassing the trash."
- gmail.labels (Non-sensitive): "See and edit your email labels."
- gmail.metadata (Restricted): "View your email message metadata such as labels and headers, but not the email body."
- gmail.send (Sensitive): "Send email on your behalf."
- Guidance: "Generally, you should choose the most narrowly focused scope possible" and "Whenever possible, use non-sensitive scopes to narrow access to only the specific features needed by an app."
- Date: none shown.

### 5. Google Groups Collaborative Inbox: VERIFIED (feature names; the full sentences were paraphrased)
- URL: https://support.google.com/a/users/answer/167430?hl=en (title "Use a group as a Collaborative Inbox")
- Feature names on the page: "Take, assign, or unassign conversations"; "Mark as complete"; "Mark as duplicate"; "No action needed"; assignment filters "Assigned to me", "Assigned to anyone", "Not assigned"; resolved-status filter "Is unresolved".
- URL: https://support.google.com/groups/answer/2467048?hl=en ("Take & assign conversations - Google Groups Help"): taking and assigning a conversation require the "Who can moderate metadata" permission. To assign, you enter the assignee's email address.
- (https://support.google.com/groups/answer/167430 returned 404. The /a/users/ URL above replaces it.)
- Date: none shown.

### 6. Gmail mail delegation: PARTIAL
- URL: https://support.google.com/mail/answer/138350?hl=en ("Delegate & collaborate on email - Computer - Gmail Help")
- Quoted: a delegate "can read, send, and delete emails in your account for you." / "A delegate can't chat with anyone or change your password."
- Limits, as summarised by the extractor and not verbatim: up to 10 delegates for personal @gmail.com accounts and up to 1,000 for work or school accounts, with about 40 able to access at the same time. Check the page before quoting these numbers.
- The admin URL https://support.google.com/a/answer/7224505 redirected to a generic Admin Help landing page and was not used.

## Microsoft

### 7. Graph message id / internetMessageId / conversationId / immutable ID: VERIFIED
- URL: https://learn.microsoft.com/en-us/graph/api/resources/message?view=graph-rest-1.0 (updated 2026-11-10)
- id: "Unique identifier for the message. By default, this value changes when the item is moved from one container (such as a folder or calendar) to another. To change this behavior, use the `Prefer: IdType="ImmutableId"` header."
- internetMessageId: "The message ID in the format specified by [RFC2822]."
- conversationId: "The ID of the conversation the email belongs to."
- URL: https://learn.microsoft.com/en-us/graph/outlook-immutable-id (updated 2025-08-06)
- "An item's immutable ID won't change so long as the item stays in the same mailbox. That means that immutable ID will NOT change if the item is moved to a different folder in the mailbox." The ID still changes if "The user moves the item to an archive mailbox" or exports and re-imports the item.
- "This header only applies to the request it is included with."
- Subscriptions: you can get immutable IDs in change notifications by sending the header when creating the subscription. "In order to switch existing subscriptions to use immutable IDs, you must delete and recreate them using the header."

### 8. Graph change notifications, lifecycle notifications and delta: VERIFIED
- URL: https://learn.microsoft.com/en-us/graph/change-notifications-overview (updated 2026-04-07)
  - Outlook message/event/contact max expiration: "10,080 minutes (under seven days) For subscriptions with resource data (rich notification subscriptions), subscription lifetime is 1440 minutes (under one day)."
  - "Subscriptions have a limited lifetime. Apps need to renew their subscriptions before the expiration time; Otherwise, they need to create a new subscription."
  - Outlook message: "A maximum of 1,000 active subscriptions per mailbox for all applications is allowed."
  - Message latency: "Less than 1 minute" average and "3 minutes" maximum.
- URL: https://learn.microsoft.com/en-us/graph/change-notifications-delivery-webhooks (updated 2026-04-22)
  - Validation: the client must respond "within 10 seconds" with "A status code of `HTTP 200 OK`", "A content type of `text/plain`", and "A body that includes the *URL decoded* plain text validation token."
  - "The **clientState** property is required. Setting the property allows your service to confirm that change notifications you receive originate from Microsoft Graph."
  - "Once the Microsoft Graph change notifications service receives a 2xx HTTP response from your endpoint within 3 seconds, the notification is considered delivered." ... "it continues to retry delivery for up to 4 hours."
  - "we recommend to validate and persist the notification in a queue on your endpoint and return `202 Accepted` status code within the 3-second window."
  - "If an endpoint doesn't respond in a timely manner, the change notification service might begin to drop notifications. Dropped notifications can't be recovered."
- URL: https://learn.microsoft.com/en-us/graph/change-notifications-lifecycle-events (updated 2026-04-07)
  - "There are three types of lifecycle notifications: reauthorizationRequired notifications, Subscription removed notifications, missed notifications"
  - "`missed` lifecycle events alert you that some change notifications weren't delivered. For example, because of throttling."
  - Response to missed: "Perform a full data resync of the resource to identify the changes that weren't delivered as notifications; for example, using the delta query."
  - "Authorization challenges don't replace the need to renew a subscription before it expires."
- URL: https://learn.microsoft.com/en-us/graph/api/message-delta?view=graph-rest-1.0 (updated 2026-11-13)
  - "Get a set of messages added, deleted, or updated in a specified folder." / "It allows you to maintain and synchronize a local store of a user's messages without having to fetch the entire set of messages from the server every time."
  - Delta works per folder: `GET /users/{id}/mailFolders/{id}/messages/delta`. Least-privileged application permission: Mail.ReadBasic.All.

### 9. Accessing a shared or delegated mailbox via Graph: VERIFIED
- URL: https://learn.microsoft.com/en-us/graph/outlook-share-messages-folders (updated 2025-08-06)
- "Use the delegated permissions, `Mail.Read.Shared` or `Mail.ReadWrite.Shared`, to respectively read or write messages in a shared or delegated folder."
- "These two permissions don't support subscribing to change notifications on items in shared or delegated folders. To set up change notification subscriptions on messages in a shared, delegated, or any other user's mail folder in the tenant, use the application permission, `Mail.Read`."
- Pattern: `GET users/{Garth-userId | Garth-userPrincipalName}/mailfolders('Inbox')/messages`
- Note for the article: the page's worked example is a user-to-user shared folder. It does not say "shared mailbox" explicitly, so do not quote it as shared-mailbox-specific.

### 10. Scoping app permissions to specific mailboxes (RBAC for Applications): VERIFIED
- URL: https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac (updated 2026-10-27)
- "RBAC for Applications in Exchange Online allows admins to grant permissions to an application that's independently accessing data in Exchange Online. This grant can be paired with a scope of access (resource scope) to specify which mailboxes an app can access. This feature extends the current RBAC model in Exchange Online and it replaces Application Access Policies."
- Also: "RBAC for Applications replaces Application Access Policies."
- Caveat: "the assigned permissions are a union operation on the permissions from Microsoft Entra ID and the permissions assigned in Exchange Online RBAC". You must remove the unscoped Entra grant, or "results in no effective resource scoping."
- Caveat: permission changes are cached for "between 30 minutes and 2 hours".

### 11. Shared mailbox basics: VERIFIED
- URL: https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes (updated 2026-12-15)
  - "A shared mailbox can store up to 50 GB of data without assigning a license to it."
  - "To access a shared mailbox, a user must have a licensed Exchange Online mailbox, but the shared mailbox doesn't require a separate license."
  - "A shared mailbox isn't intended for direct sign-in by using its associated user account. Always block sign-in for the shared mailbox account and keep it blocked."
  - "A shared mailbox supports a maximum of 25 users. If too many users access the mailbox at the same time, they might experience connection failures or duplicated messages."
  - "You can't prevent users from deleting messages in a shared mailbox."
  - "Only people inside your organization can use a shared mailbox."
- URL: https://learn.microsoft.com/en-us/microsoft-365/admin/email/create-a-shared-mailbox (updated 2026-12-15)
  - "**Full Access**: The Full Access permission lets a user open the shared mailbox and act as the owner of that mailbox. ... However, a user with Full Access permission can't send email from the shared mailbox unless they also have Send As or Send on Behalf permission."

## Standards and security

### 12. RFC 5322 Message-ID / In-Reply-To / References: VERIFIED
- URL: https://www.rfc-editor.org/rfc/rfc5322#section-3.6.4 (RFC 5322, October 2008)
- "The "Message-ID:" field provides a unique message identifier that refers to a particular version of a particular message."
- "The message identifier (msg-id) itself MUST be a globally unique identifier for a message."
- "The "In-Reply-To:" and "References:" fields are used when creating a reply to a message." The section also says References can identify a "thread" of conversation.

### 13. OWASP Top 10 for LLM Applications 2025: VERIFIED
- URL: https://genai.owasp.org/llmrisk/llm01-prompt-injection/ ("LLM01:2025 Prompt Injection"; no date shown, (c) 2025)
  - "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files."
  - Mitigation 4 "Enforce privilege control and least privilege access": "Restrict the model's access privileges to the minimum necessary for its intended operations."
  - Mitigation 5 "Require human approval for high-risk actions": "Implement human-in-the-loop controls for privileged operations to prevent unauthorized actions."
  - Mitigation 6 "Segregate and identify external content": "Separate and clearly denote untrusted content to limit its influence on user prompts."
  - The page's own wording is "websites or files". It does not name email, so do not claim OWASP names email in that sentence.
- URL: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ ("LLM06:2025 Excessive Agency")
  - "Excessive Agency is the vulnerability that enables damaging actions to be performed in response to unexpected, ambiguous or manipulated outputs from an LLM"
  - The root cause is typically one or more of: "excessive functionality;" "excessive permissions;" "excessive autonomy."
  - "Utilise human-in-the-loop control to require a human to approve high-impact actions before they are taken."

### 14. Idempotency: VERIFIED
- URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ (by Malcolm Featonby; no date shown)
  - "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects, a property that is very beneficial in distributed systems."
  - "A unique caller-provided client request identifier for idempotent operations meets this need."
- URL: https://docs.stripe.com/api/idempotent_requests (exact text)
  - "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice."
  - "A client generates an idempotency key, which is a unique key that the server uses to recognize subsequent retries of the same request."

### 15. Power Automate shared mailbox trigger: VERIFIED (name only)
- URL: https://learn.microsoft.com/en-us/connectors/office365/ (updated 2026-10-01)
- Exact trigger name: "When a new email arrives in a shared mailbox (V2)". It appears in the known-issues table. A description was not seen in the portion read, because the page was truncated at 100k characters.
- Known issue: "The trigger won't work in cases of user-to-user shared mailboxes unless one of the users has full access to the other mailbox (which includes more permissions than just sending emails)."
- Known issue: "The flow intermittently triggers for both older emails and the latest emails moved to another folder. This is by design and may result in inconsistent behavior."
- Related action: "Send an email from a shared mailbox (V2)". "This operation sends an email from a shared mailbox. Your account should have permission to access the mailbox for this operation to succeed."
- Zapier was not checked.

### 16. Phishing guidance and sender authentication: PARTIAL
- Google, VERIFIED: https://support.google.com/a/answer/81126 ("Email sender guidelines - Gmail Help")
  - For senders of 5,000+ messages a day: "Set up SPF and DKIM email authentication for your domain." / "Set up DMARC email authentication for your sending domain." / "For direct email, the domain in the sender's From: header must be aligned with either the SPF domain or the DKIM domain."
  - Summarised, not verbatim: all senders need SPF or DKIM, and bulk senders need SPF, DKIM and DMARC.
  - Note: these are sender requirements. Google does not describe them as signals a receiving automation should use. Any article statement that authentication results are useful for receiver-side verification is an inference, not a Google statement.
- CISA, PARTIAL: https://www.cisa.gov/secure-our-world/recognize-and-report-phishing. The page carries an "Archived Content" notice ("may not reflect current policy or programs").
  - "Don't reply or click on any attachment or link, including any "unsubscribe" link."
  - The page advises contacting the sender through a separately verified website or phone number.
  - Because the page is archived, avoid relying on it. NIST was not checked.

## Status summary
1 VERIFIED · 2 VERIFIED · 3 VERIFIED · 4 VERIFIED · 5 VERIFIED · 6 PARTIAL · 7 VERIFIED · 8 VERIFIED · 9 VERIFIED · 10 VERIFIED · 11 VERIFIED · 12 VERIFIED · 13 VERIFIED · 14 VERIFIED · 15 VERIFIED (name only) · 16 PARTIAL (Google verified, CISA archived, NIST not checked)
