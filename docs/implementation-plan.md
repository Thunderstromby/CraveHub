# CraveHub — Implementation plan

Revision 1.0 | 2026-12-08 | Planning baseline; implementation not verified.

All tasks NOT STARTED. Execute T04 before T02 (custom user migration before dependent models). M0 setup; M1 foundation; M2 ordering; M3 operations; M4 content/analytics; M5 polish/seed; M6 acceptance. Each row is a work package; split multi-resource/page rows into individual prompts and commits, preserving dependencies. T03 and T05 can proceed in parallel after prerequisites; T11/T12/T13/T14 can proceed independently after their dependencies; T17/T18/T19 independent after prerequisites.

| ID | Milestone | Work | Depends | Likely files | Acceptance/test | Commit | Risk |
|---|---|---|---|---|---|---|---|
| T00 | M0 | Setup directories and Git | — | AGENTS.md, backend/, frontend/, .gitignore | Clean root; no secrets; private repo only if authorized | chore: initialize project | Low |
| T01 | M0 | Pin dependencies and configuration | T00 | backend/requirements.txt, frontend/package.json, lockfiles | Clean install, Django check and Vite build | chore: pin local stack | Medium |
| T02 | M1 | Catalog vertical slice | T01,T04 | catalog models/views/templates, migrations | AC-01; seed one restaurant and verify UI→DB | feat: build catalog slice | Medium |
| T03 | M1 | Search and filters | T02 | catalog queries, explore JS/templates | AC-02 | feat: add catalog search | Medium |
| T04 | M1 | Auth and security | T01 | accounts, middleware, auth templates | AC-03; custom user migration before catalog FK migrations | feat: implement session auth | High |
| T05 | M2 | Address management | T04 | accounts addresses | AC-04 | feat: manage addresses | Medium |
| T06 | M2 | Food customization and pricing | T02 | catalog options, pricing, modal | AC-05; money unit tests | feat: customize food | High |
| T07 | M2 | Guest/customer cart | T04,T06 | cart service, drawer, page | AC-06; session merge | feat: implement cart | High |
| T08 | M2 | Promotions and coupons | T06,T07 | promotions, pricing | AC-07; BR-03–05 tests | feat: apply promotions | High |
| T09 | M2 | Checkout atomic order | T05,T07,T08 | orders, checkout, status events | AC-08; duplicate/rollback tests | feat: place COD orders | High |
| T10 | M3 | Status and cancellation | T09 | orders state machine, tracking | AC-09 | feat: track and cancel orders | High |
| T11 | M3 | History/reorder | T10 | orders history, cart | AC-10 | feat: reorder delivered orders | Medium |
| T12 | M3 | COD payment management | T10 | payments, admin orders | AC-11 | feat: manage COD payments | High |
| T13 | M3 | Restaurant ratings | T10 | ratings, catalog | AC-12 | feat: rate restaurants | Medium |
| T14 | M3 | Notifications | T09,T10 | notifications, JS polling | AC-13 | feat: add notifications | Medium |
| T15 | M3 | Admin catalog forms | T02,T04,T06,T08 | manage templates, catalog services | AC-14; split one resource per session | feat: manage restaurant catalog | Medium |
| T16 | M3 | Admin customer/order operations | T04,T10,T12 | manage, accounts, orders, audit | AC-15 | feat: manage orders and customers | High |
| T17 | M4 | Analytics dashboard | T12,T16 | analytics, Chart.js | AC-16; fixture reconciliation | feat: add admin analytics | Medium |
| T18 | M4 | Content and media | T04,T15 | content, media, homepage | AC-17; upload negatives | feat: manage site content | Medium |
| T19 | M4 | Contact inquiries | T04 | content/contact | AC-18 | feat: handle inquiries | Low |
| T20 | M5 | Approved UI and 3D polish | T02,T03,T07,T09,T10,T17,T18 | frontend assets, templates, design/ | AC-19; split by page/scene, fallback | feat: polish cinematic interface | High |
| T21 | M5 | Full fictional seed | T13,T14,T15,T16,T17,T18,T19 | seed command, local assets | AC-20; counts and financial consistency | feat: seed academic demo | Medium |
| T22 | M6 | QA, local transfer and acceptance | T20,T21 | tests/, docs/, scripts/ | AC-21 and all NFRs; fresh machine | test: verify localhost handover | High |

Each task: read AGENTS.md and relevant docs; implement only scope; run specific unit/integration/browser test; record output, regression and unproven items; `git status`, review secrets/diff, commit using listed message and push only if remote authorized/configured. Do not force push. M0 done when clean setup works; M1 vertical catalog/auth proves database→UI; M2 ordering passes pricing, session and atomicity; M3 role/state/notification tests; M4 charts/content/contact proven; M5 manual reference review and seed counts; M6 all acceptance and transfer rehearsed. MUST all confirmed features, data integrity/security and fallback; SHOULD visual refinement beyond reference minimum; COULD extra polish only. Do not cut confirmed scope without approval. Biggest risks: 3D asset realism (prototype early, poster fallback); semester deadline unknown (prioritize vertical slice); SQLite busy (short transactions + retry response); stale pricing (quote fingerprint); missing image licenses (local authored/licensed assets); device compatibility (fresh-machine check). No dates invented.
