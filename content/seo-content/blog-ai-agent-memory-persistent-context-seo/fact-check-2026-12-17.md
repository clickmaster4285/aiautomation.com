# Fact-check, 17 Dec 2026

An independent agent opened every cited URL directly, without relying on search snippets. The CCPA PDF was text-extracted locally. All 20 URLs loaded.

## Verified verbatim

1. LangGraph memory concepts:
   - "A full history may not fit inside an LLM's context window, resulting in an irrecoverable error."
   - Mentions the CoALA paper.
   - "Semantic memory is different from "semantic search,"".
   - Collection: "The model must now delete or update existing items in the list, which can be tricky."
   - Profile: the source reads "This can be become error-prone…" (source typo), so the article paraphrases it.
2. LangGraph add-memory:
   - "Short-term memory (thread-level persistence) enables agents to track multi-turn conversations."
   - "Use long-term memory to store user-specific or application-specific data across conversations."
3. LangGraph persistence:
   - "When the process restarts, all checkpoints are lost."
   - "Over long conversations, checkpoints accumulate." (latency and storage cost)
4. Deep Agents:
   - "Adds latency, agent must multitask"
   - "Memories not available until next conversation"
   - "Organization memory is typically read-only to prevent prompt injection via shared state."
5. OpenAI Agents SDK sessions: "the session ID does not authenticate a user or authorize access to that history."
6. ADK state:
   - `user:` is "shared across all sessions for that user (within the same app_name)".
   - `app:` is "shared across all users and sessions".
   - `temp:` is "Discarded after the invocation completes".
7. ADK memory:
   - `load_memory`: "Retrieves memory when your agent decides it would be helpful."
   - `preload_memory`: "Automatically retrieves memory at the beginning of each turn".
8. Memory Bank:
   - "Not all user-agent interactions result in memories being created or updated."
   - "…the system is not infallible."
9. Mem0 add:
   - "New memories are added without overwriting or deleting existing memories."
   - "Expired memories are hidden from search and get_all unless you pass show_expired".
10. Mem0 memory-types: "Always scope searches with filters such as user_id, agent_id, or run_id."
11. Zep facts: invalidation with timestamps (`invalid_at`, `expired_at`); "Applications can use these fields for history and point-in-time retrieval."
12. AgentCore:
    - memory-types: short-term raw events; "Long-term memory generation is an asynchronous process".
    - memory-create-a-memory-store: "Enter how long to keep raw events, from 3 to 365 days."
13. AWS AGENTSEC01-BP01:
    - "Block cross-partition access by default, and allow it only where you explicitly grant it."
    - "Sharing by default is the failure mode to avoid."
14. Microsoft Learn, memory safety:
    - "Treat AI memory as both high-value data and a control plane."
    - "Don't rely on model prompting for boundary enforcement."
    - The block list.
    - "only add to memory if explicitly provided by the user".
    - Log CRUD "with identity, timestamp, source, and provenance".
15. Microsoft Foundry blog:
    - "the agent never writes arbitrary model output straight into durable memory"
    - "no cross‑agent memory stores by default"
    - Deleting a conversation "does not inherently delete summaries, embeddings, profiles, caches, traces, or derived memories".
    - Metrics include Cross‑scope leakage, Conflict‑resolution correctness, Deletion verification and Poisoning resistance.
16. Foundry memory:
    - "Memory is currently in public preview."
    - "You're billed for usage of the underlying chat and embedding models you configure."
17. OWASP ASI06:
    - "Scan all new memory writes … before commit"
    - "Require source attribution"
    - "Expire unverified memory"
    - "Prevent automatic re-ingestion of an agent's own generated outputs into trusted memory."
18. n8n: "LLMs are stateless by default."
19. GDPR Art 5(1)(e) (UK version): "no longer than is necessary for the purposes…".
20. CCPA:
    - §1798.100(a)(3): "longer than is reasonably necessary for that disclosed purpose".
    - §1798.105(c)(1): delete, and "notify any service providers or contractors to delete…".

## Corrected in the article

- **Mem0:** the draft quoted "The automatic extraction path is additive." That sentence is not on the page. It was replaced with the page's actual sentence (item 9).
- **Zep:** the draft said facts are invalidated "instead of overwriting them". The page does not say that and also documents hard delete. Now reads "invalidates superseded facts with timestamps".
- **AgentCore retention:** the link moved to memory-create-a-memory-store.html. The text says "up to 365 days" because AWS references disagree on the minimum (1, 3 or 7 days).
- **ADK `temp:`:** "after each call" changed to "after each invocation".
