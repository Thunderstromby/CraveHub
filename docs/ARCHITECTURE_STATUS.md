# CraveHub — Architecture status

Revision 1.0 | 2026-12-08 | Approved and locked by the project owner.

## Authority

The architecture in `docs/architecture.md` was originally recorded as a delegated planning baseline. The project owner approved and locked it on 2026-12-08. It is now the binding technical decision record for this repository. Any change of stack, hosting model, database, frontend strategy or external integration requires an explicit change request; agents must stop rather than substitute a different framework.

This document was created to satisfy the `READ FIRST` contract in `docs/AGENTS.md` and `docs/agent-prompts.md`, which reference `docs/ARCHITECTURE_STATUS.md` but previously had no such file.

## Locked decisions

| Area | Decision | Status |
|---|---|---|
| Backend | Modular Django monolith, Python 3.12, Django 5.2 LTS | Locked; toolchain installed, project initialized |
| Database | SQLite via Django ORM; migrations authoritative | Locked; no application models or migrations yet |
| Frontend | Server-rendered Django templates plus ES modules, Vite build-time bundling | Locked; Vite configured and build verified |
| Language | Python `snake_case`, JavaScript `camelCase`, URLs `kebab-case` | Locked |
| 3D / motion | Three.js with static poster fallback; CSS/WAAPI | Locked; dependency installed, no models yet |
| Icons / charts | Lucide icons and Chart.js, local bundles | Locked; dependencies installed |
| Images | Pillow validation, local static/media only | Locked; Pillow installed |
| Auth | Django sessions, custom email user, server-side role checks | Locked; not implemented |
| API | Thin same-origin JSON under `/api/v1/` plus HTML forms; same services | Locked; not implemented |
| Storage | Local media and versioned static assets; no cloud/CDN | Locked |
| Testing | Django test runner; Playwright browser checks at 1440/768/390 | Locked; Playwright configured, smoke tests executed |
| Hosting | Loopback only at `127.0.0.1:8000`; no public runtime | Locked |
| Cost | Zero recurring software/hosting cost; no paid services | Locked |

## Implementation status

| Work package | State | Evidence |
|---|---|---|
| T00 Setup directories and Git | Done | Repository initialized, branch `main`, remote `Thunderstromby/CraveHub`, initial commit `993a9ac` |
| T01 Pin dependencies and configuration | Done | `backend/requirements*.txt`, `frontend/package.json`, lockfile, lint/format/test configs; commands and results in `docs/qa.md` |
| T02–T22 | Not started | No application features, models, migrations, endpoints or templates implemented |

## Boundaries that must not change silently

- No React SPA, Next.js, Astro or other combined framework; no separate REST service or DRF dependency.
- No PostgreSQL, MySQL, Redis, Celery, WebSockets, cloud storage, CDN, email/SMS, OAuth or payment gateway.
- No external runtime requests; no fake data presented as real; no generated UI treated as a source of requirements.
- Approved visual identity and Stitch-derived assets are reference material, not new requirements.
- Configuration reads environment variables only; secrets and real DB/media are never committed.

## Verification notes

- Python 3.12.10 installed via `winget install Python.Python.3.12`; the current shell's `python` alias still resolves to a Microsoft Store stub, so commands use the absolute interpreter path until the session PATH refreshes.
- Django project initialization and dependency installation results are recorded in `docs/qa.md`.
- No test result is claimed without an executed command.

## Sources

`docs/architecture.md`, `docs/implementation-plan.md`, `docs/srs.md`, `docs/AGENTS.md`, root `AGENTS.md`, and the owner's approval on 2026-12-08.
