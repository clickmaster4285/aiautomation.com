# Platform verification: RPA page

Date: 17 December 2026.

**Method:** every platform claim on the page was checked against the vendor's own pricing, product or documentation pages. All 17 external links on the page returned HTTP 200 on 17 December. Vendor licensing (paid to the vendor) and implementation (paid to ClickMasters) are kept separate on the page; this pass did not change that.

## 1. Microsoft Power Automate

| Claim on the page | Official source | Result |
|---|---|---|
| Premium listed at $15 per user per month, paid yearly | [Power Automate pricing](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing) | Confirmed. **Added in this pass:** these are US list prices. Microsoft says prices "may not be reflective of actual list price due to currency, country, regional, and organizational variant factors" |
| Process listed at $150 per bot per month; Hosted Process at $215 | Same | Confirmed |
| Premium is a per-user licence; Process is a per-bot (capacity) licence | [Licensing types](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types) | Confirmed. **Added in this pass to the attended vs unattended table:** attended needs a per-user licence (Premium); unattended needs a per-bot licence (Process) on a machine registered by a Premium user |
| Process does not include attended runs | Licensing types | Confirmed; the page does not say otherwise |
| Building and running desktop flows by hand on your own Windows computer is free | [Licensing FAQ](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs) and the types page (free licence) | Confirmed |
| Unattended runs need all users signed out | [Run unattended desktop flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows) | Confirmed. The screen must also be locked |
| Supported operating systems | Microsoft requirements page | Windows 10/11 (Home, Pro, Enterprise) and Windows Server 2016–2025; no ARM. The page makes no conflicting claim |

## 2. UiPath

| Claim | Source | Result |
|---|---|---|
| Orchestrator; attended and unattended robots | UiPath docs | Confirmed (floating robots also exist; not mentioned, not needed) |
| Cloud (Automation Cloud) or self-hosted (Automation Suite / Standalone) | [Delivery options](https://docs.uipath.com/overview/other/latest/overview/delivery-options) | Confirmed. Self-hosting is on Standard and Enterprise only |
| Pricing: free Community plan, Basic from $25 per month, Standard and Enterprise by quote; Basic "is evolving" | [UiPath pricing](https://www.uipath.com/pricing) | Confirmed. Basic is limited (Europe-only availability and 2 unattended robots per the pricing page); the page already says to check which features you need |
| Markets itself around agentic automation | Pricing and product pages | Confirmed |

## 3. Automation Anywhere

| Claim | Source | Result |
|---|---|---|
| Describes itself as an agentic process automation (APA) platform | [Product page](https://www.automationanywhere.com/products/agentic-process-automation-system) | Confirmed. The documentation still calls the platform Automation 360 |
| No public prices | Website | Confirmed |
| Licensing | [Cloud licensing FAQ](https://docs.automationanywhere.com/r/automation-360/cloud-licensing-faq), [AI licensing](https://docs.automationanywhere.com/r/automation-360/license-ai-agents) | **Corrected in this pass.** Before: "Platform licenses … include a pool of Automation credits for AI usage." After: "Licensing combines a platform license with Bot Creator and attended or unattended Bot Runner licenses, sold through sales, and AI features draw on Automation credits." The cloud licensing FAQ was added to the sources line |
| Attended and unattended Bot Runners; Control Room; cloud or on-premises | Docs | Confirmed |

The AA documentation site fails curl's TLS handshake but returns 200 to a browser-style request (Node fetch). That is a site quirk, not a broken link.

## 4. SS&C Blue Prism

| Claim | Source | Result |
|---|---|---|
| Self-hosted, fully managed Blue Prism Cloud, or the hybrid WorkHQ platform | [Platform](https://www.blueprism.com/platform/), [What's changed](https://documentation.blueprism.com/workhq/en-us/whats-changed.htm), FAQ and deployment-options pages | Confirmed. "Next Generation has become SS&C Blue Prism WorkHQ" (20 April 2026); WorkHQ is "hybrid by default"; Blue Prism Cloud is "fully managed SaaS". On-premises support is stated on the FAQ |
| "Digital workers" terminology | Product pages | Confirmed |
| No public prices | Website ("contact SS&C Blue Prism") | Confirmed |

One Blue Prism Enterprise product URL returns 404. The page does not link to it.

## 5. Other claims carried from this morning's check

This morning's fact-check covered 15 claims: 10 were correct and 5 were fixed then. This pass re-confirmed the selectors, the object repository, credential stores, business vs application exceptions, virtual desktops and OWASP LLM01:2026 links. All links return 200.

**Removed in this pass:** the 2016 EY statistic (30–50% of initial RPA projects fail). The quote itself was verified this morning, but it is ten years old and was presented as a current fact. It was replaced with an unquantified explanation of why projects stall, and the EY source was removed.

## 6. Not verifiable from public sources

- Prices outside the US list (regional prices) and negotiated enterprise prices. The page says Microsoft's prices vary by region and that the other vendors sell by quote.
- Which platforms the ClickMasters team actually holds certifications on. **No certifications or partner tiers are claimed on the page.**
