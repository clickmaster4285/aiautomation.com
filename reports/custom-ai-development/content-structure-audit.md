# Content structure audit: /services/custom-ai-development

Date: 17 December 2026.

For each repeated area, this audit records where the content first appears, what repeats it, what is unique, and the decision.

## 1. Repetition checked

| Area | Original | Repeated in | Unique content | Decision |
|---|---|---|---|---|
| Grids, tables vs cards | Each grid's desktop table | The same grid's mobile cards, in the same HTML (hidden by CSS) | None; identical content | One markup per grid (`singleTables`). Verified at 390 and 1440 px on the live page before the change |
| Six phases | "Our process" prose: two paragraphs, plus a diagram of six phases and gates | The phase-gates table (same six phases, what happens, gate) | Prose: the prototype is tested on real cases before the full build; launch starts small; the timeline is set in the proposal | Merged into one section. The unique prose became the table's subheading; the diagram was dropped (its content is the table). Columns renamed "What we do / What you receive / What you approve before the next phase" |
| Three common mistakes | Table plus a diagram showing the same three rows | **1. Building what you could buy:** build/buy/integrate table and the five questions. <br>**2. Judging it by a demo:** the testing section. <br>**3. No plan after launch:** the five questions (owner), measuring, and ownership and running costs | None: each row's fix is stated, in more detail, elsewhere | Section removed. The failure-modes image file is kept, not deleted |
| Build vs buy vs integrate | Route table | Five questions (the order of checks), FAQ "Should we build or buy?" | Table: what each route fits and what to watch. Five questions: the decision order and the owner rule. FAQ: short answer for searchers | Kept all three; they answer different questions. The table gains links to the right service for each route |
| Ways to work | Engagement table | Cost section's last paragraph; closing CTA | Table: four engagements | Kept. The audit row and cost line now describe the same 30-minute call |
| Comparison (in-house, freelancer, large firm, ClickMasters) | Comparison table | Not a fit (partly) | Comparison: trade-offs by provider type. Not a fit: what ClickMasters does not do | Kept. Brand spelling fixed in the heading and row |
| Ownership | Ownership section | FAQ "Who owns the code…" and the hero stat "YOU OWN" | Section: copyright limits and provider terms | Kept in both places, now consistent and contract-based (see changes-made.md) |
| Model switching | Ownership section | FAQs "Which AI models do you use?" and "What happens when the model changes?" | None | All three rewritten to the same qualified position |

## 2. Positioning

**Before:**
- Six "What we build" cards: drafting tools, document AI, AI features in your software, review tools, model integrations, agents and assistants.
- Dedicated services were mentioned in one sentence.

**Gaps against the brief:**
- No RAG (retrieval) applications, generative AI applications or internal tools.
- No guidance on which service fits.
- The difference from a plain API integration was only implied.

**Changes:**
- The cards now name RAG applications and internal tools; the drafting card is framed as generative AI.
- A short "which service fits" list in "What custom AI development includes" points to the right service for:
  - agents that act
  - knowledge assistants that answer from documents
  - document intelligence for extraction
  - workflow automation across apps
  - integration when the model only needs connecting

  It is kept short so the page does not become a list of every service.
- "What it is not" now states the difference from a simple API integration.

## 3. Duplicate headings

The H3s "Data" and "Running costs" each appeared twice: as bullet labels in "What it includes" and the cost section, and in the ownership and cost sections. The cost-section labels were renamed ("State of your data", "Costs after launch").

## 4. What stays

Everything else is kept, with targeted edits only:
- the at-a-glance list
- the six parts and their diagram
- the worked example (restructured, still illustrative)
- the route table and the five questions with their diagram
- the testing section (extended)
- security
- ownership
- measuring
- cost
- ways to work
- not a fit
- comparison
- related links
- FAQ (extended)
