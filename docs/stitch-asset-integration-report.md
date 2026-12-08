# CraveHub — Stitch asset integration report

Revision 1.0 | 2026-12-08 | Localhost-only academic project

Scope: integrate the prepared image assets into the exported Google Stitch screens and verify the visual result without redesigning anything. No application framework, Django project, database, backend API, authentication, 3D model or deployment work was performed. No commits or pushes were made.

## 1. Files analysed

Read before work: `AGENTS.md`, `README.md`, all Markdown files in `docs/`, `docs/approved-homepage.webp` (the requested `design/approved-homepage.webp` path does not exist; the approved reference is stored under `docs/`), and the kit files under `design/stitch-exports/`: `ASSET-INVENTORY.md`, `OPENCODE-PROMPT.md`, `asset-manifest.json`, `asset-manifest.csv`.

Recursively inspected `design/stitch-exports/`.

### Counts (verified, not assumed)

| Item | Expected | Found | Result |
|---|---|---|---|
| Stitch HTML screens (`code.html`) | 28 | 28 | PASS |
| Shared asset files | 53 | 53 | PASS |
| Manifest entries (`asset-manifest.json`) | 53 | 53 | PASS |
| A-series WebP replacements (A01–A50) | 50 | 50 | PASS |
| E-series extracted originals (E01–E03) | 3 | 3 | PASS |

Screen IDs found: P01–P28, all 28 present; every manifest page maps to a real screen and every screen appears in the manifest.

### Manifest / filename reconciliation

- Manifest filenames missing on disk: **0**
- Disk files not listed in the manifest: **0**
- Manifest CSV and JSON describe the same 53 entries.

### Image reference audit of the originals

| Reference type | Count | Notes |
|---|---|---|
| Unique Google `lh3.googleusercontent.com` image URLs | 50 | All 50 map to manifest IDs A01–A50 |
| Total Google URL occurrences across all screens | 85 | Includes repeats on different pages (e.g. A22 used 9 times) |
| Google URLs with no manifest mapping | 0 | No unresolved originals |
| `srcset` attributes | 0 | None present |
| CSS `url()` image references | 0 | The single regex hit in P27 was `readAsDataURL(file)` in JS, not a CSS image |
| JavaScript image references | 0 | No `new Image()` / `.src =` image assignments |
| Other external image URLs | 0 | None |
| Local image references in originals | 0 | All replacements were remote |
| Inline `data:` images | 32 | 28 chef-hat SVG logos + 3 gourmet-cheeseburger PNG (E02) + 1 BBQ PNG (E03) |

Embedded asset verification: SHA-256 of the decoded inline images matches the extracted E-series files exactly — `embedded-01.svg` (`d35cda10ba060960…`), `embedded-02.png` (`3a32d35c9fcc50fe…`), `embedded-03.png` (`a2f583b52206a44b…`). They are genuine originals, not stand-ins.

### Baseline reachability of the Google URLs

Sampled URLs returned HTTP 200 with `Content-Type: text/html` and a Google Accounts sign-in document (≈953 KB), not an image. They are therefore broken as images in an `<img>` element. All 50 were replaced with the supplied local assets.

## 2. Original exports preserved

Nothing under `design/stitch-exports/` was written, renamed or deleted. SHA-256 checksums of all 86 original files were recorded in `design/stitch-preview/original-checksums.txt`. A post-work re-scan still finds the same 85 Google URL occurrences in the originals, confirming they were not edited.

## 3. Preview directory

Created `design/stitch-preview/` (new directory; nothing pre-existing was overwritten):

```
design/stitch-preview/
├── index.html                  # links to all 28 screens, grouped
├── assets/                     # shared canonical library, 53 files copied unchanged
├── screenshots/                # Playwright full-page screenshots
├── serve.js                    # localhost static-server fallback
├── integration-changes.json    # per-screen replacement ledger
├── original-checksums.txt      # evidence that originals are untouched
├── verification-results.json   # browser test evidence
└── cravehub_pXX/code.html      # 28 preview screens
```

All modifications were made only inside `design/stitch-preview/`. One shared `assets/` folder is used by every screen (`../assets/<filename>`); no image is duplicated per page.

## 4. Repairs performed

- All **85** Google URL occurrences were replaced with relative local paths using `asset-manifest.json`.
- **50** distinct replacement assets (A01–A50) were used, exactly matching the manifest mapping by original URL.
- Repairs were confined to `<img src>` attributes. No `srcset`, CSS `url()`, inline-style or JavaScript image references needed changes (none existed).
- Embedded images were **preserved inline** as instructed: all 32 working `data:` images remain byte-identical, including the chef-hat logo on every screen. The extracted copies E01–E03 are also present in the shared asset library and are accounted for.
- No random images, generic placeholders or unrelated photographs were introduced.
- Only `src` attribute strings changed. Layout, markup, class names, CSS and scripts are byte-identical to the originals (verified by string-diff in the integration script).

Per-screen replacement counts:

| Screen | Replacements | Screen | Replacements |
|---|---|---|---|
| P01 Home | 13 | P15 About | 1 |
| P02 Explore | 12 | P16 Contact | 0 |
| P03 Restaurant menu | 6 | P17 Admin login | 0 |
| P04 Food details | 4 | P18 Admin overview | 0 |
| P05 Offers | 3 | P19 Restaurants | 7 |
| P06 Cart | 3 | P20 Cuisines | 6 |
| P07 Checkout | 2 | P21 Menu categories | 0 |
| P08 Customer login | 1 | P22 Food management | 9 |
| P09 Customer registration | 1 | P23 Promotions | 3 |
| P10 Profile | 0 | P24 Order management | 0 |
| P11 Addresses | 1 | P25 Customers | 0 |
| P12 Order history | 5 | P26 Analytics | 0 |
| P13 Order detail and tracking | 2 | P27 Content | 5 |
| P14 Notifications | 1 | P28 Inquiries | 0 |

Totals: 85 replacements, 0 unresolved mappings, 0 missing local targets.

## 5. Approved design preserved

No redesign was attempted. Verified against `docs/design-system.md` and `docs/design.md`:

- Ivory `#F5EFE5` canvas, forest `#354619` headings, olive `#77842D` accents, lime `#C6FF00` primary CTA and charcoal `#161813` body remain in the exported Tailwind config and rendered output.
- Playfair Display headings and Inter UI text remain as declared in the original exports.
- Chef-hat wordmark, centered Home / Explore / Offers navigation, cinematic food imagery, restaurant and food cards, cuisine thumbnails, cart and checkout layouts, order tracking, editorial footer, light admin workspace and light collapsible sidebar are unchanged.
- No image sizing, cropping, `object-fit` or positioning values were altered — the replacements occupy the same elements with the same classes, so aspect-ratio treatment is identical to the approved export.

## 6. Preview index

`design/stitch-preview/index.html` lists all 28 screens with page ID and page name, grouped as **Customer-facing screens** (P01–P16, 16 links) and **Administrator screens** (P17–P28, 12 links). All 28 link targets were checked to exist.

## 7. Browser verification (executed)

Automation: Playwright `chromium-headless-shell` v1255 (Chrome for Testing 159.0.8154.6), driven by Node.js 24.21.0 against `http://127.0.0.1:8000/`. Raw evidence: `design/stitch-preview/verification-results.json`.

**Test matrix:** 28 screens × 3 viewports = **84 page loads**. Viewports: desktop 1440×900, tablet 768×1024, mobile 390×844.

| Check | Desktop (28) | Tablet (28) | Mobile (28) | Total |
|---|---|---|---|---|
| Document loaded HTTP 200 | 28/28 | 28/28 | 28/28 | 84/84 |
| Images with `naturalWidth > 0` (no broken icons) | 28/28 screens, 0 broken | 28/28, 0 broken | 28/28, 0 broken | **0 broken images** |
| Failed image requests | 0 | 0 | 0 | **0** |
| Failed requests of any type | 0 | 0 | 0 | **0** |
| Distorted images (`object-fit: fill` aspect mismatch) | 0 | 0 | 0 | **0** |
| Remote `<img>` URLs remaining | 0 | 0 | 0 | **0** |
| Major horizontal document overflow (>2 px) | 0 | 0 | 0 | **0** |
| Console errors | 0 | 0 | 0 | **0** |
| Full-page screenshots captured | 28 | 28 | 28 | **84** |

Additional evidence:

- 240 image network responses were captured across the run; all 240 returned HTTP 200 with `Content-Type: image/webp`.
- 50 distinct local image URLs were fetched, matching A01–A50 exactly. No 404s and no Google image requests remain.
- Inline `data:` images (32 total across the suite) were checked through the DOM image audit: every image reported `complete === true` and `naturalWidth > 0`.
- Computed `body` background on every screen is `rgb(245, 239, 229)` = `#F5EFE5`; computed UI font stack begins with `Inter`. Headings render in Playfair Display from the exported styles.
- Visual spot checks were performed on the rendered desktop/mobile screenshots for P01 Home, P15 About, P18 Admin overview, P17 Admin login (tablet), P22 Food management (mobile) and P27 Content: approved ivory/forest/olive/lime palette, chef-hat logo, centered Home/Explore/Offers navigation, exploded burger hero, restaurant/food cards, editorial footer, light admin sidebar and white cards all remain intact. No redesign is visible.

**Screenshot locations:** `design/stitch-preview/screenshots/<screen-id>/{desktop,tablet,mobile}.png` — 84 PNG files total.

**Manual reproduction:** start the server as in section 8, open `http://127.0.0.1:8000/`, click any of the 28 links, and check each image visually; browser DevTools → Network with “Img” filter should show only `127.0.0.1` URLs with status 200.

### UNPROVEN items

- Interaction states (modals, filters, cart drawer, form validation) were **not** exercised — the task covers static visual integration only.
- Accessibility beyond visual inspection (keyboard traversal, focus order, contrast measurement, screen-reader labels) was not formally tested.
- The Tailwind CDN and Google Fonts are external, non-image resources; they loaded successfully during this run but no offline fallback was added, as changing them is outside image integration scope.
- Pixel-colour conformance was confirmed from the exported CSS tokens and computed body background, not by an automated reference-image diff against `docs/approved-homepage.webp`.
- Human owner sign-off on individual screens is still required; engineering verification is not design approval.

## 8. Localhost preview

Python's built-in server is the documented command:

```
cd D:\Projects\Cravehub
python -m http.server 8000 --directory design/stitch-preview
```

**Environment limitation:** no real Python interpreter is installed on this machine (`python.exe` / `python3.exe` in `WindowsApps` are Microsoft Store stubs that exit with “Python was not found”). The preview was therefore actually served with a Node.js fallback, `design/stitch-preview/serve.js`, using Node v24.21.0:

```
node design/stitch-preview/serve.js 8000
```

Preview URL: **http://127.0.0.1:8000/**

The exported screens still load Tailwind and Google Fonts from their original CDNs; those are not image assets and were left untouched. A network connection is needed for their styling, as in the original exports.

## 9. Remaining issues, UNPROVEN items and stop condition

The executed results and the explicit UNPROVEN list are in section 7. No application development was started; human approval is required before any implementation work.

## 10. Final status

All acceptance criteria are met for this task: 28 originals unchanged; 28 preview screens accessible; 53 assets accounted for; no known broken images in verified screens; approved design preserved; changes and results documented. No Django project, database, API, authentication, 3D model, commit or push was created. Work stops here pending human approval before application development.
