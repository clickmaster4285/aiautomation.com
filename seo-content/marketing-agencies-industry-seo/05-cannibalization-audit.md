# 05 · Cannibalization audit

Checked 8 December 2026 by grepping content/ for "agency/agencies" and reading the packages of the pages below.

| Page | Terms it owns | Decision |
|---|---|---|
| /industries/ai-automation-for-marketing-agencies (this page) | AI automation for marketing agencies, marketing agency automation, agency automation, AI for marketing agencies, agency operations automation, digital agency workflow automation; gohighlevel for agencies (secondary) | Owns the agency-as-a-business terms |
| /solutions/marketing-automation | marketing automation, marketing automation services / agency / consultant, B2B marketing automation | Keeps them. This page never says "marketing automation agency" and links there for running a business's own campaigns |
| /services/ai-reporting-automation | AI reporting automation; agency client report example | Keeps the detailed client report build; linked from Running accounts |
| /solutions/reporting-automation | reporting automation examples | Keeps them; linked from hero CTA, features and Running accounts |
| /products/ai-marketing-automation and children | AI marketing automation software, social, SEO, campaign tools | Keep them; they list "Marketing Agencies" only as an audience card. Linked from Related |
| /platforms/gohighlevel-automation-services | GoHighLevel hiring terms, snapshots, A2P setup | Keeps them. Its file 05 assigns "gohighlevel for agencies" to this page as a secondary term; this page has a short section and links back |
| /industries/ai-automation-for-professional-services | professional services, consultancy, MSP and recruitment agency automation | Keeps them; routes agencies here. This page links back |
| /solutions/lead-generation-automation | lead generation automation | Keeps it; linked for lead hand-off |

lib/link-graph.ts has no marketing-agencies segment, so the route adds no "Solutions for this industry" cards for this page. Unchanged.
