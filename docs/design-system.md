# CraveHub — Design system

Revision 1.0 | 2026-12-08 | Planning baseline; implementation not verified.

## Tokens (implementation proposals consistent with approved visual direction)
| Token | Value | Use |
|---|---|---|
| canvas | #F5EFE5 | customer ivory background |
| forest | #354619 | headings, navigation, accessible buttons |
| olive | #77842D | decorative/support accents; do not use small text without contrast check |
| lime | #C6FF00 | primary ordering CTA on dark text |
| ink | #161813 | body |
| surface | #FFFFFF | form/card |
| muted | #596748 | secondary text, verify contrast |
| border | #D4D8C9 | dividers |
| admin-canvas | #F5F2E9 | light admin workspace/sidebar |
| admin-sage | #DDE5D3 | active sidebar |
| admin-ink | #20231F | admin text |
| success/warn/error | #21653D / #805300 / #A1222B | semantic text, icon and labels |

Typography: self-host Playfair Display bold/semibold/italic for editorial headings; Inter regular/medium/semibold/bold for UI, prices and all admin. Suggested scale H1 clamp(2.5rem,6vw,5.5rem), H2 2–3rem, H3 1.5rem, H4 1.125rem, body 1rem/1.6, small .875rem. No external fonts; include licenses. Grid 12 desktop, 8 tablet, 4 mobile; container max 1440px; 16/24/48px gutters; 4/8/12/16/24/32/48/64/96 spacing; breakpoints 640/768/1024/1280. Radius 8–16px restrained, soft shadows only, touch target ≥44px proposed. Avoid text over busy photos without contrast protection.

## Components
- Desktop sticky navbar: chef-hat wordmark left, Home/Explore/Offers exactly centered independently of right actions (bell/cart/sign-in/profile). Mobile bottom Home/Explore/Cart/Orders/Profile with safe-area and non-obscuring padding.
- Cards: homepage editorial cinematic photo overlay with contrast; restaurant listing clean photo + name/cuisine/rating/fee/hours; food card isolated photo/price/availability/quick add; admin white data cards.
- Buttons: lime for primary order action, forest/outline secondary, text links tertiary; loading/disabled/focus/error states; footer no filled CTA. Forms labeled, inline errors, password visibility.
- Modal/drawer: focus trap, Escape, restore focus, scroll lock, clear title; advanced filter, cart, food customization share responsive patterns. Tables responsive overflow, captions, headers, empty state; no hidden inaccessible controls.
- Footer ivory, roomy links, oversized olive wordmark, simple underlined Explore link, no filled button.
- Admin light ivory sidebar, white data cards, sage active state, olive buttons, Inter, collapsible icon-only mode with accessible labels, mobile drawer; no dark sidebar or 3D.

## Motion and 3D
150–200ms buttons, 250–350ms cards, 350–450ms drawer, 600–800ms reveal, 400–600ms route transition if supported, 1–1.4s nonblocking hero entrance. CSS/WAAPI; Three.js exploded burger with distinct bun/patty/cheese/greens layers, soft realistic shadows, gentle float, limited pointer parallax and scroll assembly, sparse leaves; no mouse tracking in forms; pause offscreen/hidden, cap DPR, dispose assets. Hero poster shown immediately; static fallback for unsupported WebGL, reduced motion or weak devices. Never gate navigation on animation. 3D food category/status/empty/success illustrations; outline functional icons. All assets local; use Blender authored/licensed models, not an image masquerading as interactive 3D. No model files supplied yet. No generative redesign beyond approved direction.

## Accessibility
Keyboard, focus visible, contrast target 4.5:1 ordinary text/3:1 large and UI boundaries as applicable, semantic HTML, alt, labelled fields, aria-live status, reduced motion removes parallax/continuous floating, not color-only statuses. Check mobile and 200% zoom. Exact token contrast must be tested before acceptance.
