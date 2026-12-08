# CraveHub — QA evidence

## Toolchain setup (2026-12-08)

Status: toolchain configuration and framework initialization complete. No application features implemented.

### Commands actually executed and results

| Command | Result |
|---|---|
| `npm --prefix frontend install --no-audit --no-fund` | Exit 0 — 102 packages installed |
| `npm --prefix frontend ls --depth=0` | Exit 0 — exact pinned versions confirmed |
| `npm --prefix frontend run lint` | Exit 0 — no ESLint errors |
| `npm --prefix frontend run format:check` | Exit 1 first (`eslint.config.js` unformatted) → after `run format`, exit 0 |
| `npm --prefix frontend run build` | Exit 0 — Vite 8.4.2 built `backend/static/dist/` |
| `winget install Python.Python.3.12 --accept-package-agreements --accept-source-agreements --silent` | Exit 0 — Python 3.12.10 installed |
| `python -m venv .venv` (absolute interpreter path) | Exit 0 |
| `python -m pip install -r backend/requirements.txt -r backend/requirements-dev.txt` | Exit 0 — Django 5.2.20, Pillow 13.0.0, ruff 0.17.6 plus transitive packages |
| `python -c "import django, PIL, sys; ..."` | Python 3.12.10 / Django 5.2.20 / Pillow 13.0.0 |
| `django-admin startproject config backend` | Exit 0 — `manage.py` and `backend/config/` package created |
| `ruff check backend` | Exit 0 — All checks passed |
| `ruff format --check backend` | Exit 1 first (Django-generated files used single quotes) → `ruff format backend` reformatted 5 files → exit 0, 6 files already formatted |
| `python backend/manage.py check` | Exit 0 — System check identified no issues (0 silenced) |
| `npx playwright test --list` | Initially `0 tests in 0 files` (config loaded correctly); after adding specs, 18 tests discovered |
| `npm --prefix frontend run test:e2e` | Exit 0 — **18 passed** in 1.1 min (6 tests × 3 viewports) |

### Dependency versions installed (exact pins)

Root workspace (`package.json`): `@playwright/test` 1.65.2 — required so specs under `tests/e2e/` resolve the test runner.

Frontend: `@playwright/test` 1.65.2, `chart.js` 4.6.3, `eslint` 10.16.0, `lucide` 1.89.0, `prettier` 3.10.2, `three` 0.187.0, `vite` 8.4.2.

Backend: `Django` 5.2.20, `Pillow` 13.0.0, `ruff` 0.17.6 (dev), plus `asgiref` 3.13.0, `sqlparse` 0.6.1, `tzdata` 2026.6.

### Browser tests actually executed

`tests/e2e/preview-smoke.spec.js` runs against the localhost Stitch preview at `http://127.0.0.1:8000/`:

- Preview index contains exactly 28 screen links and both group headings.
- Five representative screens (P01 Home, P02 Explore, P04 Food details, P18 Admin overview, P20 Cuisines) load with HTTP 200 at desktop 1440×900, tablet 768×1024 and mobile 390×844.
- For each: every `<img>` has `complete === true` and `naturalWidth > 0`, no `googleusercontent` image references, no failed image requests and no page errors.

These are toolchain smoke checks against prepared static screens, **not** application feature tests. Only Chromium is installed, so all three projects explicitly use `browserName: "chromium"`.

### UNPROVEN / not applicable

- Application endpoints, authentication, database models and migrations — not implemented.
- Django `manage.py test` — no application tests exist yet.
- TypeScript — not applicable: the locked architecture specifies ES modules and camelCase JavaScript.
- WebKit/Firefox Playwright projects — browsers not installed; Chromium only.
- `docs/ARCHITECTURE_STATUS.md` — created this session; referenced by `docs/AGENTS.md` and the task prompts.
- Session `python`/`python3` commands still resolve to Microsoft Store stubs because the shell PATH was not refreshed; the absolute interpreter path at `C:\Users\faroo\AppData\Local\Programs\Python\Python312\python.exe` was used. The user PATH contains the Python 3.12 directories.

No test result above is claimed without an actual executed command.
