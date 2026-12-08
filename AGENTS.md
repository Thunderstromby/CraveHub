# CraveHub — Agent operating contract

Project root: `D:\Projects\CraveHub`. This file is binding for every agent working in this repository.

## 1. Project purpose

Local, single-machine academic project: a multi-restaurant food ordering marketplace with a centralized administrator and Cash on Delivery only. Guests browse; registered customers order; admins manage catalog, orders, content and analytics. Everything runs on localhost. No external integrations, cloud services, paid services, real customer data, or fake data presented as real. Generated Stitch output is reference material, never a source of new requirements.

## 2. Approved architecture (LOCKED)

The architecture is approved and locked. **Never change the framework, backend, database, authentication architecture or deployment architecture without explicit human approval.** If an architectural problem is discovered, **stop and create an Architecture Change Request** instead of silently changing the system.

| Area | Locked decision |
|---|---|
| Backend | Modular Django monolith, Python 3.12, Django 5.2 LTS |
| Database | SQLite via Django ORM; migrations authoritative |
| Frontend | Server-rendered Django templates plus ES modules; Vite build-time bundling only |
| 3D / motion | Three.js with static poster fallback; CSS/WAAPI |
| Icons / charts | Lucide icons and Chart.js, local bundles |
| Images | Pillow validation, local static/media only |
| Auth | Django sessions, custom email user, server-side role checks |
| API | Thin same-origin JSON under `/api/v1/` plus HTML forms, same services |
| Storage | Local media and versioned static assets; no cloud/CDN |
| Jobs | Browser polling, synchronous transactions, management commands |
| Hosting | Loopback only at `127.0.0.1:8000`; no public deployment |
| Cost | Zero recurring software/hosting cost; no paid runtime services |

Authority: `docs/ARCHITECTURE_STATUS.md`, `docs/architecture.md`, and the owner's approval on 2026-12-08. Change requests are reviewed by a human before any implementation.

## 2a. Folder structure rules

- Do not create new top-level folders without approval. Use the structure in section 3.
- `backend/` owns the Django project and feature apps. Each app owns its `views`, `urls`, `forms`, `services`, `repositories`, `models` and `tests`; no cross-domain imports outside documented service functions.
- `frontend/` owns templates, `src/features`, `src/components`, `src/styles`, `src/motion`, `src/assets` and Vite config.
- `design/` holds the approved reference and original Stitch exports. **Never modify original Stitch exports**; derived work lives in `design/stitch-preview/`.
- `database/` holds migration notes and database checks. `tests/e2e/` holds Playwright specs. `scripts/` holds local helper scripts. `docs/` holds planning documents and evidence.
- Keep one canonical asset library; do not duplicate images per page.
- Split files around 300 lines where helpful; extract shared code only after repetition.
- Never commit virtualenvs, `node_modules`, build output, caches, real database files or media.

## 3. Technology stack

Exact pinned versions are in `backend/requirements.txt`, `backend/requirements-dev.txt`, `frontend/package.json` and the lockfiles. Current pins: Django 5.2.20, Pillow 13.0.0, ruff 0.17.6; Vite 8.4.2, three 0.187.0, chart.js 4.6.3, lucide 1.89.0, ESLint 10.16.0, Prettier 3.10.2, @playwright/test 1.65.2. Add no library that is not in the locked stack or explicitly approved for tooling. No TypeScript: the approved frontend uses ES modules and camelCase JavaScript.

## 3b / 27a. Commit rules — commit and push after every completed step

After each completed task slice: check `git status`, review the diff and secret exclusions, run the relevant tests, then commit with a meaningful `feat`/`fix`/`docs`/`chore`/`perf`/`test` message and push to the configured authorized remote. Do not batch unrelated steps into one commit. Never force push, never rewrite shared history, and never commit secrets or generated caches. Report the commit hash and actual push result. If the remote is unavailable or unauthorized, stop and report rather than silently skipping the push.

## 4. Coding conventions

- Python: `snake_case`; JavaScript: `camelCase`; URLs: `kebab-case`.
- Views stay thin: parse, authorize, call a service, render. Services own business rules. Repositories own ORM queries. Never query the database directly from UI/templates.
- One authoritative pure pricing calculator. Never duplicate price logic in templates or client code; client previews are non-authoritative.
- Configuration reads environment variables only. Migrations are authoritative; no manual destructive SQL.
- Money is integer paisa. Writes are atomic and idempotent. Order snapshots are immutable.
- Fail with explicit validation errors; never fabricate success or invent data.

## 5. Naming conventions

- Feature ownership is explicit: files belong to the domain that owns the rule.
- Django apps: lowercase singular domain names (`accounts`, `catalog`, `cart`, `orders`, ...).
- Python modules/functions/variables: `snake_case`; classes: `PascalCase`; constants: `UPPER_CASE`.
- JavaScript modules/functions/variables: `camelCase`; classes: `PascalCase`; filenames: `kebab-case.js`.
- URL patterns and slugs: `kebab-case`; database fields: `snake_case`.
- Template names: `feature/page.html`; shared includes: `components/_name.html`.

## 6. Component rules

- Shared customer shell: chef-hat wordmark left; Home / Explore / Offers exactly centered independently of right actions; notification bell, cart and sign-in/profile right. Mobile bottom nav: Home, Explore, Cart, Orders, Profile with safe-area padding.
- Cards: editorial cinematic photo overlay with contrast; restaurant cards with photo, name, cuisine, rating, fee and hours; food cards with isolated photo, price, availability and quick add; admin cards white and quiet.
- Buttons: lime for the primary ordering action with dark text; forest/outline secondary; text links tertiary. Footer uses text links only, never a filled CTA.
- Modals, drawers, filter panels, cart and customization share one responsive pattern with focus trap, Escape, focus restore and scroll lock.
- Responsive grids: 12 columns desktop, 8 tablet, 4 mobile; max width 1440px; gutters 16/24/48px; breakpoints 640/768/1024/1280.

## 7. API rules

- Same-origin `/api/v1/`; JSON UTF-8; CSRF header on all unsafe methods.
- Success envelope `{ "data": ... }`, lists add `meta`; errors `{ "error": { "code", "message", "fields" } }`.
- Status codes: 400 invalid, 401 unauthenticated, 403 forbidden/CSRF, 404 missing or non-owned, 409 state/cart/quote conflict, 429 throttle, 503 DB busy. No stack traces.
- Allowlisted resources only; no generic status or payment dispatch. Validate all IDs; foreign IDs must belong to the correct owner/restaurant.
- Pagination default 20, max 100, stable sort with ID tie-breaker. Dates ISO 8601 UTC; amounts integer paisa.
- Never accept client-submitted totals, roles or ownership. Checkout requires a quote fingerprint and idempotency key; stale quotes are rejected with 409 and a refreshed quote.

## 8. Database rules

- SQLite with foreign keys enabled, UTC datetimes and integer paisa. Django migrations are the only schema mechanism.
- Use CHECK constraints and UniqueConstraint plus service checks for cross-table invariants. Index fields used by filters.
- Never hard-delete orders or order history; archive or suspend referenced catalog. Address deletion must not alter snapshots.
- Seed data is deterministic and fictional; reseeding requires explicit reset confirmation.
- Short `IMMEDIATE` write transactions with busy timeout; conditional updates on expected state; unique idempotency keys. Do not rely on `select_for_update`.

## 9. Authentication rules

- Django sessions with a custom email-based user model. Separate customer and admin login. No social sign-in, OAuth, JWT or external identity provider.
- Role and ownership checks are enforced server-side on every request; client-side hiding is not authorization.
- Password validation and hashing; login throttling with hashed identity/IP keys; session rotation on login; suspended accounts denied.
- Guest cart persists through login with explicit merge; protected pages redirect safely.

## 10. Design-system rules

- Tokens: ivory `#F5EFE5`, forest `#354619`, olive `#77842D`, electric lime `#C6FF00`, charcoal `#161813`, white `#FFFFFF`, muted `#596748`, border `#D4D8C9`; admin canvas `#F5F2E9`, sage `#DDE5D3`, ink `#20231F`.
- Typography: Playfair Display for editorial headings; Inter for UI, prices and all admin. No external font CDN.
- Restrained 8–16px radii, soft shadows only, touch targets at least 44px. Avoid text over busy photos without contrast protection.
- Admin is light: ivory sidebar, white data cards, sage active state, Inter only. No dark sidebar and no cinematic 3D in admin.

## 11. Motion rules

- 150–200ms buttons, 250–350ms cards, 350–450ms drawers, 600–800ms reveals, 400–600ms route transitions if supported.
- Hero entrance 1–1.4s, nonblocking. Navigation is never gated on animation.
- Use CSS/WAAPI. Reduced motion removes parallax and continuous floating. No mouse tracking in forms.

## 12. 3D rules

- Three.js is progressive enhancement with an immediate static poster, WebGL fallback and reduced-motion fallback.
- Local authored/licensed GLB assets only; cap DPR, pause offscreen or when hidden, dispose resources.
- Never present an image as interactive 3D. Do not create new 3D models yet; that requires a separate approved task.

## 13. Accessibility rules

- Target WCAG 2.2 AA: keyboard operation, visible focus, semantic HTML, labelled fields, alt text, `aria-live` status, contrast 4.5:1 ordinary text / 3:1 large text and UI boundaries.
- Status is never communicated by colour alone. Check 360/768/1440px and 200% zoom. Focus trap and Escape in dialogs; restore focus on close.

## 14. SEO rules

- Titles, meta descriptions, semantic heading hierarchy, meaningful alt text and readable routes. Private pages use `noindex`. No indexing claim or external search service.

## 15. Testing rules

- Django test runner for units and integration; Playwright for browser checks at 1440px, 768px and 390px.
- Test loading, empty, error and success states, price changes, cancellation, payment and authorization negatives.
- Never claim a test that was not executed. Record commands, exit codes, regressions and an explicit UNPROVEN list in `docs/qa.md`.

## 16. Security rules

- CSRF on all unsafe methods, server-side validation, owner/role checks, throttling, password hashing, upload validation and escaped templates.
- Loopback only. Allowed hosts limited to localhost and 127.0.0.1. No CORS, no public binding.
- Never log or commit secrets, PII, real database files or media. Local rotating logs with redaction and request IDs.

## 17. Git rules

- Default branch `main`; remote is configured. Commit and push after every completed step per sections 3b and 27a.
- Review `git status` and the diff before committing. Meaningful commit messages only. Never force push. Never commit credentials or generated output.
- The repository is public by owner decision; treat all committed content as publicly readable.

## 18 / 18a. UX and pattern rules

- Keep the approved shared navigation shell and mobile bottom nav. Centered links must remain centered independently of right-side actions.
- Forms: visible labels, inline errors, password visibility toggle, explicit success/failure. No fake social sign-in or geolocation.
- Tables: responsive overflow with captions, headers and empty states. No hidden inaccessible controls.
- Checkout keeps the place-order action visible without covering inputs. Order tracking shows six stages with timestamps; illustration is secondary to text.
- Empty, loading, error and success states are recoverable; every screen offers a way back. No invented reviews, stock counts, ETA claims or fake metrics presented as real.

## 19 / 19a. Motion pattern rules

- Use the duration scale in section 11 consistently. Reveal and entrance animations are decorative and nonblocking.
- Modals and drawers animate 350–450ms with focus handled before visual motion finishes.
- Reduced-motion and low-capability devices get static equivalents: no parallax, floating or scroll assembly.
- Never require animation completion before a control is usable. Pause offscreen animation.

## 21a / 21b / 22a. Security hardening rules

**21a — input and output hardening.** Allowlist resources, actions and fields. Validate every identifier and reject arbitrary resource dispatch. Never trust client IDs, totals, roles or filenames. Decode and validate uploaded images server-side (format, MIME, size ≤5MB), store under random safe names, and reject SVG/HTML uploads. Escape all user content in templates and JSON.

**21b — configuration and transport hardening.** Secrets come only from environment variables; `.env.example` contains placeholders and `.env` is ignored. Session cookies are HttpOnly and `SameSite=Lax`; `Secure=false` only for HTTP loopback. CSRF tokens on forms and fetch. Throttle login and contact endpoints. No CORS, no runtime CDN, no external auth, email, SMS or payment calls. Logs redact secrets and PII.

**22a — data and transaction hardening.** Enable foreign keys. Use short `IMMEDIATE` write transactions, conditional updates on expected state and unique idempotency keys. Order, status, payment and notification changes happen in one atomic transaction. Never cascade-delete order history. Migrations are authoritative; no manual destructive SQL. Keep local backup and restore rehearsals.

## 26d. Anti-generic design rules

- No generic marketplace template look, gradient/glass/neon treatment, orange/red theme, crowded stickers or artificial glow.
- No dark admin sidebar, no filled footer CTA, no favourites control, no fake social sign-in, no geolocation or delivery-eligibility claim.
- Do not introduce external fonts, CDNs or third-party UI kits. Do not redesign beyond the approved concept or add scope not in the SRS.
- Generated screens are reviewed against `docs/approved-homepage.webp`, `docs/design-system.md` and `docs/design.md`; they never redefine the design.

## 27. Agent task protocol

Use ROLE, READ FIRST, OBJECTIVE, IN/OUT OF SCOPE, CONSTRAINTS, STEPS, OUTPUT, ACCEPTANCE CRITERIA, EVIDENCE, STOP IF and THEN. Work on one page, endpoint or component per prompt. Test actual behaviour and regressions; report changed files, commands with exit codes and an explicit UNPROVEN list. Stop on a missing requirement, secret, boundary conflict or repeated failure. After roughly ten prompts, reset context with the task, fixed decisions, files, constraints and evidence needed. Commit and push after each completed step per sections 3b and 27a.
