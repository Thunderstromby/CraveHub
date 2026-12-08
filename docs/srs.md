# CraveHub — Software requirements specification

Revision 1.0 | 2026-12-08 | Planning baseline; implementation not verified.

## Overview
Multi-restaurant food marketplace, centralized administrator, guest browsing, registered customer purchasing. All operations on localhost; English; no third-party integration. Design decisions are in design-system.md and design.md; routes in sitemap.md. Business rules in business-rules.md.

## Functional requirements and acceptance criteria
| ID | Module | Requirement | Acceptance criterion |
|---|---|---|---|
| FR-01 | Catalog | Public restaurant listing, detail/menu, multiple cuisines, restaurant-specific categories and food details; show hours, availability, rating, delivery fee. | AC-01: Guest/customer can browse all active restaurants; inactive items cannot be ordered. |
| FR-02 | Search | Search restaurants and food names; filter cuisine, category, price, rating and offers; sort price, popularity and rating. | AC-02: Combined filters produce matching results; invalid filters return validation error; empty result has reset. |
| FR-03 | Accounts | Customer registration, login, logout, profile edit, password change; separate admin login, secure sessions, suspension and throttling. | AC-03: Guest cannot access protected pages; suspended session denied; cross-role access rejected. |
| FR-04 | Addresses | Multiple labelled addresses, default, CRUD, select or enter at checkout. | AC-04: Only owner can manage addresses; one default at most; order preserves address snapshot. |
| FR-05 | Customization | Variants, sizes, toppings, sauces, notes and quantity; full details and quick modal use shared pricing. | AC-05: Invalid or unavailable variant/add-on rejected; price recalculated server-side. |
| FR-06 | Cart | Single-restaurant cart for guests and customers, clear confirmation on switch, retain through login, drawer and page, edit/remove/quantity. | AC-06: Declining switch preserves cart; login retains valid items; cart contents isolated. |
| FR-07 | Promotions | Food discounts, restaurant promotions, fixed/percent coupons, expiry, minimum subtotal, activation; one coupon per order. | AC-07: Valid example produces exact total; expired/wrong-restaurant code rejected. |
| FR-08 | Checkout | Login required, address/contact, COD only, revalidate menu, hours, pricing, discounts; place order atomically. | AC-08: Repeated identical submission creates one order; invalid cart leaves no partial order. |
| FR-09 | Tracking | Six stages with timestamps, manual admin transitions, customer automatic polling, cancellation rule and reason. | AC-09: Only legal transitions; own-order access; cancellation blocks further changes. |
| FR-10 | History | Own order history/details, payment status, reorder delivered orders with validated current options and prices. | AC-10: Unavailable items explained; old prices not reused; cart switch requires consent. |
| FR-11 | Payments | COD only; independent pending/paid/unpaid status, manual collection confirmation and timestamp. | AC-11: Delivered does not automatically become paid; confirmed payment counted once. |
| FR-12 | Ratings | Restaurant 1–5 star rating after delivered order; calculate mean; no written or item reviews. | AC-12: Non-owner and undelivered rating denied; valid rating updates mean. |
| FR-13 | Notifications | In-app order events, unread bell count, history and automatic updates; no email/SMS. | AC-13: Event created once in order transaction; read state private; polling updates without refresh. |
| FR-14 | Admin catalog | Central admin CRUD restaurants, menus, cuisines, categories, options, fees, hours and manual availability. | AC-14: Changes visible in customer catalog; historic order snapshots unchanged. |
| FR-15 | Admin orders/customers | View and manage all orders, status, COD, customers and activation/suspension. | AC-15: Admin authorization enforced server-side; changes audited. |
| FR-16 | Analytics | Counts, recent orders/registrations, daily/weekly/monthly paid revenue, status breakdown, popularity and top restaurants; date filters. | AC-16: Known seed data reconciles totals; no double count; chart/table consistent. |
| FR-17 | Content | Admin manages banners, featured restaurants/items, About, contact details and local image uploads. | AC-17: Saved content renders escaped; unsafe uploads denied; no theme editing. |
| FR-18 | Contact | Guest/customer contact form; DB messages; admin new/read/resolved. | AC-18: Valid inquiry persists; spam/invalid input blocked; only admin sees messages. |
| FR-19 | Design | Approved Organic Luxury editorial UI, responsive layout, cinematic 3D hero, adaptive nav, hybrid cards, checkout/tracking/footer, light admin. | AC-19: Reference reviewed manually; keyboard and mobile workflows work; fallback available. |
| FR-20 | Demo | Seed 8 restaurants, 80 items, 10 menu-category records, 6 cuisines, 20 customers, 100 historical orders; fictional promotions/ratings/payments. | AC-20: Fresh seed produces counts and valid histories; reseed safe; all local assets work. |
| FR-21 | Quality | Local-only operation, basic SEO, accessibility, security, performance, testing and transfer instructions. | AC-21: Offline runtime smoke test, security negatives, responsive tests and fresh-machine rehearsal pass. |

## Nonfunctional criteria
- NFR-01 security: CSRF, server validation, owner/role checks, session rotation, password hashing, throttling, upload checks, escaped templates; no public binding.
- NFR-02 accessibility: target WCAG 2.2 AA, keyboard, focus, labelled inputs, status announcements, reduced motion, contrast; manual checks required, not certification.
- NFR-03 responsive: 360/768/1440 px representative widths, no unintended horizontal overflow; touch controls and mobile bottom nav.
- NFR-04 performance: proposed target initial usable catalog ≤2 seconds on demo laptop warm local server; test and record hardware; hero optional progressive enhancement, no blocking ordering; target 30fps on capable device.
- NFR-05 reliability: atomic orders/status/notification changes, unique idempotency key, historical snapshots, recoverable errors and safe seed.
- NFR-06 portability: reproducible pinned dependencies, fresh Windows setup; no runtime external requests; backups and local transfer instructions.
- NFR-07 SEO: titles, descriptions, semantic headings, alt text, readable routes; no indexing claim; private pages noindex.
- NFR-08 maintainability: modular monolith, service/repository boundary, tests, meaningful Git commits.

## Edge states
Empty catalog/cart/history, unavailable menu/options, closure during checkout, expired coupon, changed quote, duplicate submit, invalid form, session expiry/suspension, cross-account IDs, network/server failure, database busy, upload rejection, no chart data, cancellation, reduced motion/WebGL failure. Every screen offers recoverable navigation; no fabricated success.

## User journeys
Browse → choose restaurant → customize → cart → authenticate → checkout → track → history → rating/reorder. Admin signs in → manages catalog → processes order/payment → analytics/content. Guest submits inquiry. See appflow.md. No live GPS, external payment, email or search indexing.
