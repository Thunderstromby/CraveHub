# CraveHub — Architecture — delegated baseline

Revision 1.0 | 2026-12-08 | Planning baseline; implementation not verified.

## Decision
Modular Django monolith, Python 3.12 latest supported patch, Django 5.2 LTS latest supported security patch, SQLite local file, Django ORM, server-rendered Django templates + ES modules, Vite for static bundling, Three.js for optional WebGL hero, Blender for model authoring, CSS/WAAPI motion, Chart.js for admin, Lucide icons, Pillow image validation, Django tests and Playwright browser checks. Select and pin compatible exact dependency versions at T01; Node LTS compatible with selected Vite version is build-time only. No cloud or runtime CDN; local same-origin HTTP at 127.0.0.1:8000. Zero recurring software/hosting cost, not zero development/hardware cost.

## Alternatives and tradeoffs
| Area | Chosen and reason | Alternative / tradeoff |
|---|---|---|
| Frontend | Templates + JS for fast same-origin forms/SEO and lower setup | React SPA increases state/API/build complexity; not needed for academic scope |
| Backend | Django provides auth, ORM, CSRF, validation and migrations | Express requires selecting more auth/ORM packages; Laravel/MySQL adds PHP/database setup |
| DB | SQLite portable single file; no daemon | PostgreSQL/MySQL better concurrent writers; separate service and credentials unnecessary now |
| Auth | Django sessions, custom email user, role checks | JWT/OAuth unnecessary token complexity; no external provider |
| API | Thin same-origin JSON for dynamic behavior; HTML forms also supported through same services | separate REST service/CORS unnecessary; no DRF dependency required |
| Storage | local media, static bundled assets | cloud storage/network not required |
| Search | indexed ORM filters and case-insensitive name search | external search service/FTS unnecessary for 80 foods |
| 3D/motion | Three.js + CSS/WAAPI, local GLB/poster | full game engine/paid Spline not needed; model realism risk; fallback |
| Charts | Chart.js local bundle with accessible data table | bespoke SVG more work; no chart CDN |
| Jobs | browser polling, synchronous transactions, management commands | Redis/Celery/WebSockets unnecessary overhead |
| Hosting | loopback Django development server for demo only | public cloud explicitly excluded; not production-safe server |
| Cache | versioned static asset files; no shared personalized cache | Redis/CDN not required; avoid stale checkout |

## System map and responsibility
Browser → Django URLs/views (HTML and JSON) → services → repositories/ORM → SQLite; media stored locally and referenced in DB. Frontend assets in frontend/; backend Django app in backend/. Domains: accounts (identity/session/addresses), catalog (restaurant/menu/hours/options), promotions (eligibility), cart (cart ownership), pricing (one authoritative pure calculator), orders (checkout/status/history/reorder), payments (COD events), ratings (eligibility/average), notifications (event/read), content (banners/inquiries), analytics (read-only aggregate), audit (privileged events). Views parse/authorize/call services/render; services never import views; repositories own ORM queries; pure pricing never imports HTTP or DB. Cross-domain calls through documented service functions; no direct DB from JS. No duplicated pricing in templates; client preview not authoritative.

## Data flows and invariants
Checkout: guest cart → login merge → quote → server validates active user/ownership, current prices, hours, availability/coupon → atomic write order + snapshots + status + notification + clear cart → return order UUID. SQLite has no row-level select_for_update; configure short IMMEDIATE write transactions with busy timeout, conditional updates on expected state, unique idempotency keys, retry only safe requests. Money integer paisa to avoid floating-point errors. Never silently accept changed quote. Status update: admin → expected state check → atomic event/audit/notification → customer polls. COD independent from status; analytics reads paid_at and frozen payable. All writes require CSRF, authorization and validation. Do not trust client IDs, totals, roles or filenames.

## Security, operations and quality
Loopback only; allowed hosts localhost/127.0.0.1; secret via local env, not Git; session HttpOnly/SameSite=Lax; Secure cookie false only for HTTP loopback; CSRF tokens on forms/fetch; no CORS; password validation/hash; throttle login/contact; escape content and restrict upload MIME/decoded format/size, random filenames, no SVG/HTML uploads, no execution. Customer queries scoped by owner, admin role guard separate from Django's built-in admin. No external auth/email/payment. Local rotating logs with request ID, redact secrets/PII; basic health endpoint and visible error handling; no cloud monitoring/alerts, no CDN. Git private by default; check secrets before each commit; optional GitHub Actions within free allocation, local checks mandatory; no automatic production deployment. Local backup and restore, no public binding. Tests: unit pricing/state, DB constraints, integration auth/checkout/poll, Playwright role flows/mobile/fallback, manual visual review. Scaling: SQLite appropriate to demo; if multi-user public rollout required, stop and propose PostgreSQL, HTTPS, production server and security review; not in scope.

## Sources / verification
- Django installation compatibility: https://docs.djangoproject.com/en/6.0/faq/install/
- SQLite backend notes: https://docs.djangoproject.com/en/5.2/ref/databases/#sqlite-notes
- Three.js local bundling: https://threejs.org/manual/pages/installation.html
- Chart.js installation: https://www.chartjs.org/docs/latest/getting-started/installation.html
Exact package versions and licenses verified by implementation agent before pinning. No application or dependencies installed in this documentation task.
