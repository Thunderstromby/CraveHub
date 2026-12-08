# CraveHub — Stitch visual handoff

Revision 1.2 | 2026-12-08 | Actual asset integration completed; browser verification recorded in `stitch-asset-integration-report.md`.

## Evidence and authority

The approved reference is `docs/approved-homepage.webp` (the path `design/approved-homepage.webp` cited in earlier documents does not exist on disk). SRS, permissions, business rules, sitemap and the locked architecture govern behavior; `design.md` and `design-system.md` govern visuals. Generated UI is not a source of new requirements. This revision records the first actual inspection of the supplied exports; earlier “pending / not inspected” statements are superseded below.

Actual exports are now present under `design/stitch-exports/` as one nested folder containing 28 screen directories, a shared `assets/` library (53 files), `asset-manifest.json`, `asset-manifest.csv`, `ASSET-INVENTORY.md` and `OPENCODE-PROMPT.md`.

## Source inventory (verified)

| Surface | Location | HTML screens | Images | Integrity |
|---|---|---|---|---|
| Customer P01–P16 | `design/stitch-exports/stitch_cravehub_luxury_food_delivery_homepage (1)/stitch_cravehub_luxury_food_delivery_homepage/` | 16 | 29 WebP + 3 embedded | 28 original exports checksummed; unchanged |
| Admin P17–P28 | same export root | 12 | 21 WebP + embedded logo | unchanged |
| Shared library | `design/stitch-exports/assets/` | — | 50 WebP + 3 embedded (53) | all manifest filenames match disk |

Original Google image URLs are broken as images: sampled URLs return HTTP 200 with `text/html` (Google sign-in page), not image content. All 50 unique URLs were mapped to local replacements through `asset-manifest.json`.

## Screen mapping and integration register

Preview root: `design/stitch-preview/`. Every preview screen is `cravehub_pXX/code.html`; screenshots are under `design/stitch-preview/screenshots/cravehub_pXX/{desktop,tablet,mobile}.png`.

| ID | Screen | Export path (unchanged) | Preview path | Images repaired | Embedded preserved | Review |
|---|---|---|---|---|---|---|
| P01 | Home | `…/cravehub_home_p01/code.html` | `cravehub_home_p01/code.html` | 13 | logo + burger | Integrated; visually inspected |
| P02 | Explore | `…/cravehub_explore_p02/code.html` | `cravehub_explore_p02/code.html` | 12 | logo + burger | Integrated; browser check in report |
| P03 | Restaurant menu | `…/cravehub_restaurant_menu_p03/code.html` | `cravehub_restaurant_menu_p03/code.html` | 6 | logo + burger | Integrated; browser check in report |
| P04 | Food details | `…/cravehub_food_details_p04/code.html` | `cravehub_food_details_p04/code.html` | 4 | logo | Integrated; browser check in report |
| P05 | Offers | `…/cravehub_offers_p05/code.html` | `cravehub_offers_p05/code.html` | 3 | logo | Integrated; browser check in report |
| P06 | Cart | `…/cravehub_cart_p06/code.html` | `cravehub_cart_p06/code.html` | 3 | logo | Integrated; browser check in report |
| P07 | Checkout | `…/cravehub_checkout_p07/code.html` | `cravehub_checkout_p07/code.html` | 2 | logo | Integrated; browser check in report |
| P08 | Customer login | `…/cravehub_customer_login_p08/code.html` | `cravehub_customer_login_p08/code.html` | 1 | logo | Integrated; browser check in report |
| P09 | Customer registration | `…/cravehub_customer_registration_p09/code.html` | `cravehub_customer_registration_p09/code.html` | 1 | logo | Integrated; browser check in report |
| P10 | Profile | `…/cravehub_profile_p10/code.html` | `cravehub_profile_p10/code.html` | 0 | logo | Integrated (no remote images); browser check in report |
| P11 | Addresses | `…/cravehub_addresses_p11/code.html` | `cravehub_addresses_p11/code.html` | 1 | logo | Integrated; browser check in report |
| P12 | Order history | `…/cravehub_order_history_p12/code.html` | `cravehub_order_history_p12/code.html` | 5 | logo | Integrated; browser check in report |
| P13 | Order detail and tracking | `…/cravehub_order_detail_tracking_p13/code.html` | `cravehub_order_detail_tracking_p13/code.html` | 2 | logo | Integrated; browser check in report |
| P14 | Notifications | `…/cravehub_notifications_p14/code.html` | `cravehub_notifications_p14/code.html` | 1 | logo | Integrated; browser check in report |
| P15 | About | `…/cravehub_about_p15/code.html` | `cravehub_about_p15/code.html` | 1 | logo | Integrated; visually inspected desktop/mobile |
| P16 | Contact | `…/cravehub_contact_p16/code.html` | `cravehub_contact_p16/code.html` | 0 | logo | Integrated (no remote images); browser check in report |
| P17 | Admin login | `…/cravehub_admin_login_p17/code.html` | `cravehub_admin_login_p17/code.html` | 0 | logo | Integrated; browser check in report |
| P18 | Admin overview | `…/cravehub_admin_overview_p18/code.html` | `cravehub_admin_overview_p18/code.html` | 0 | logo | Integrated; visually inspected desktop |
| P19 | Restaurants | `…/cravehub_restaurants_p19/code.html` | `cravehub_restaurants_p19/code.html` | 7 | logo | Integrated; browser check in report |
| P20 | Cuisines | `…/cravehub_cuisines_p20/code.html` | `cravehub_cuisines_p20/code.html` | 6 | logo + BBQ thumb | Integrated; browser check in report |
| P21 | Menu categories | `…/cravehub_menu_categories_p21/code.html` | `cravehub_menu_categories_p21/code.html` | 0 | logo | Integrated; browser check in report |
| P22 | Food management | `…/cravehub_food_management_p22/code.html` | `cravehub_food_management_p22/code.html` | 9 | logo | Integrated; browser check in report |
| P23 | Promotions | `…/cravehub_promotions_p23/code.html` | `cravehub_promotions_p23/code.html` | 3 | logo | Integrated; browser check in report |
| P24 | Order management | `…/cravehub_order_management_p24/code.html` | `cravehub_order_management_p24/code.html` | 0 | logo | Integrated; browser check in report |
| P25 | Customers | `…/cravehub_customers_p25/code.html` | `cravehub_customers_p25/code.html` | 0 | logo | Integrated; browser check in report |
| P26 | Analytics | `…/cravehub_analytics_p26/code.html` | `cravehub_analytics_p26/code.html` | 0 | logo | Integrated; browser check in report |
| P27 | Content | `…/cravehub_content_p27/code.html` | `cravehub_content_p27/code.html` | 5 | logo | Integrated; browser check in report |
| P28 | Inquiries | `…/cravehub_inquiries_p28/code.html` | `cravehub_inquiries_p28/code.html` | 0 | logo | Integrated; browser check in report |

Totals: 85 image references repaired; 50 unique local assets used; 32 inline images preserved; 0 unresolved mappings; 0 missing image files.

## Token / visual reconciliation

Rendered previews retain the approved values already declared in the exports: customer ivory `#F5EFE5`, forest `#354619`, olive `#77842D`, lime `#C6FF00`, charcoal `#161813`; admin light canvas with white cards and sage active state. Headings render in Playfair Display and UI text in Inter. Centered Home/Explore/Offers navigation, chef-hat logo, cinematic food photography, restaurant/food cards, cuisine illustrations, cart and checkout layouts, order tracking, editorial footer and the light collapsible admin sidebar are visually intact. No layout, sizing, cropping or `object-fit` declarations were changed — only `img src` strings.

## Static verification performed

- 28 original screens still contain all 85 original Google URLs (untouched); checksums in `design/stitch-preview/original-checksums.txt`.
- 28 preview screens contain 0 Google URLs, 85 `../assets/` references, 32 inline `data:` images, 0 external `<img>` URLs.
- All 85 local image targets resolve on disk.
- Preview `index.html` contains 28 working links, grouped 16 customer / 12 administrator.

## Deviations and limitations

- `design/approved-homepage.webp` does not exist; `docs/approved-homepage.webp` was used as the approved reference path in documentation.
- Python is not installed, so the actual server used was the Node fallback `design/stitch-preview/serve.js`. The Python command is documented for machines that have it.
- Previews still reference the Tailwind CDN and Google Fonts from the original exports (non-image resources). They were not changed because the task is image integration only; internet access is required for their styling during preview.
- Extracted E01–E03 files are present in the shared asset library, but their byte-identical inline `data:` versions were preserved in the HTML as instructed, so they are not referenced by a local path. This is intentional, not a missing integration.
- Owner approval of individual generated screens is still pending; this document records engineering verification only, not design sign-off.

## handoff status

Asset integration: complete. Browser verification: see `docs/stitch-asset-integration-report.md` section 7 for executed results and screenshot locations. No Django project, database, API, authentication, 3D model, commit or push was created. Development must wait for human approval.
