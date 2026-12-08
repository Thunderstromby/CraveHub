# CraveHub

Local, single-machine academic project for a multi-restaurant food ordering marketplace with a centralized administrator and Cash on Delivery only. No external integrations, cloud services, paid runtime services or public deployment.

## Locked architecture

| Layer | Decision |
|---|---|
| Backend | Modular Django monolith, Python 3.12, Django 5.2 LTS |
| Database | SQLite via Django ORM; migrations authoritative |
| Frontend | Server-rendered Django templates plus ES modules; Vite for local static bundling |
| 3D / motion | Three.js with a static poster fallback; CSS/WAAPI |
| Icons / charts | Lucide icons, Chart.js (local bundles) |
| Images | Pillow validation, local media and static assets |
| Tests | Django test runner and Playwright browser checks |
| Hosting | Loopback only at `127.0.0.1:8000` |

See `docs/architecture.md` for the full decision record and `docs/implementation-plan.md` for the work packages. `docs/ARCHITECTURE_STATUS.md` is referenced by the planning documents but has not yet been created.

## Repository

- Remote: https://github.com/Thunderstromby/CraveHub
- Default branch: `main`

## Prerequisites

- Python 3.12 (latest supported patch) with `pip`
- Node.js LTS compatible with the pinned Vite version (Node 20.19+ / 22.12+)
- Playwright browser binaries for `npm run test:e2e`

> **Environment note:** this machine currently has no Python interpreter installed. `python.exe` / `python3.exe` under `WindowsApps` are Microsoft Store stubs. Django initialization, backend dependency installation and `manage.py check` are blocked until a real Python 3.12 installation is available.

## Setup

```powershell
# Backend (after Python 3.12 is installed and on PATH)
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r backend\requirements.txt -r backend\requirements-dev.txt
django-admin startproject config backend
python backend\manage.py check

# Frontend
npm --prefix frontend install
npm --prefix frontend run build
npm --prefix frontend run lint
npm --prefix frontend run format:check
npm --prefix frontend run test:e2e

# Local server (after Django project exists)
copy .env.example .env
python backend\manage.py runserver 127.0.0.1:8000
```

Copy `.env.example` to `.env` and fill in a locally generated secret key before running Django. `.env` is ignored by Git; do not commit credentials.

## Layout

```
backend/    Django project and feature apps (views/urls/forms/services/repositories/models/tests)
frontend/   templates, Vite config, src/{features,components,styles,motion,assets}
design/     approved reference, original Stitch exports and derived preview
database/   migration notes and checks
tests/e2e/  Playwright specifications
scripts/    local helper scripts
docs/       planning documents and verification evidence
```

## Design reference

`docs/approved-homepage.webp` is the approved visual source. Design tokens and component rules are in `docs/design-system.md`; the page-by-page blueprint is in `docs/design.md`. Integrated Stitch screenshots and evidence are in `design/stitch-preview/` and `docs/stitch-asset-integration-report.md`.

## Status

Toolchain configuration only. No application features, database schema, authentication, APIs or 3D models have been implemented. Work stops for human approval before feature development.
