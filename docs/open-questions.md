# CraveHub — Decision register and readiness

Revision 1.0 | 2026-12-08 | Planning baseline; implementation not verified.

## Confirmed decisions
D-01–D-24 and UI-01–UI-21 in discovery.md, approved in conversation on 2026-12-08. User delegated technical selection on same date. No signed client contract. Architecture choices treated as delegated baseline; no changes without explicit approval.

## Remaining questions / proposed defaults
| ID | Classification | Question / proposed default | Affected module / risk | Owner/status |
|---|---|---|---|---|
| Q01 | NICE-TO-KNOW | Actual deadline/rubric? No assumed dates. | Planning | Client/open |
| Q02 | SAFE-DEFAULT | PKR, integer paisa; Asia/Karachi? Use proposed local convention. | Pricing/hours/analytics; conversion risk | Lead/proposed |
| Q03 | SAFE-DEFAULT | Discounts on base only, extras full price; restaurant promotions as item offers or coupons; no third stacking layer. | Pricing; mismatch expectation | Lead/proposed |
| Q04 | SAFE-DEFAULT | One rating per delivered order; allow edit. | Ratings; multiple orders may influence mean | Lead/proposed |
| Q05 | SAFE-DEFAULT | Paid only after delivered; cancelled unpaid; no refund workflow. | Payment/revenue | Lead/proposed |
| Q06 | SAFE-DEFAULT | 10 menu category records distributed across 8 restaurants, not 10 per restaurant. | Seed count interpretation | Lead/proposed |
| Q07 | SAFE-DEFAULT | One demo admin; one active cart; guest cart wins after confirmed merge conflict; 1–20 quantity. | Cart/seed | Lead/proposed |
| Q08 | SAFE-DEFAULT | 5 failures/15 min, polling every 5s visible tracking and 15s bell; exact timeout configurable. | Security/notifications | Lead/proposed |
| Q09 | SAFE-DEFAULT | Exact palette values, font weights, responsive spacing, logo artwork are implementation proposals consistent with reference; no visual redesign. | Design | Lead/proposed |
| Q10 | NICE-TO-KNOW | Client name, contact text, asset licenses, target laptop specs, transfer preference. | Content/handover; use fictional placeholders until supplied | Client/open |
| Q11 | SAFE-DEFAULT | Popularity = delivered quantities; paid revenue includes delivery; week Monday start; default address replacement recent. | Analytics/addresses | Lead/proposed |
| Q12 | SAFE-DEFAULT | No simulated payment reversals or cancellation of paid orders; payment after delivery only. | Finance integrity | Lead/proposed |
| Q13 | SAFE-DEFAULT | Search price filter uses current lowest base/variant discounted price, excludes optional extras/delivery; unrated sort last. | Search | Lead/proposed |
| Q14 | SAFE-DEFAULT | Demo contact fields name/email/subject/message, no reply workflow; max 5MB upload, PNG/JPEG/WebP. | Content/security | Lead/proposed |

No architecture-blocking issue identified for single-machine scope. All modules READY WITH DEFAULTS where listed above; catalog/checkout/payment/rating/analytics tests must explicitly cover these defaults. Do not claim defaults are separately client-confirmed. If client rejects a default, revise affected SRS/rules/tests before building that module. Actual rubric may change priorities. No real data, public deployment or external service may be added silently.
