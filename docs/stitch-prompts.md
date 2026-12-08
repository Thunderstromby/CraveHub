# CraveHub — Final Google Stitch designer edition

Revision 1.3 | 2026-12-08 | 28 individually rewritten prompts; generation and exports not yet tested.

## Start here
Use one Stitch project to preserve design context. Attach `design/approved-homepage.webp` to P01. Generate P01, compare it with the reference and approve it before moving through P02–P16. For admin, generate P18 first, then P17 and P19–P28 using P18 as the reference. Paste only the text inside one fenced block at a time. Where Stitch supports reference images, attach the approved customer or admin screen again if style drifts. Do not ask it to generate all screens together. Generate mobile and interaction variants separately only if required; the default is a full desktop page.

The approved screenshot is the composition anchor; later explicit decisions take priority (centered Home/Explore/Offers, chef hat, no favorites, no filled footer CTA, light admin). Exact tokens are documented implementation proposals. Use `stitch-asset-recovery.md` for offline assets; asset names are requested deliverables, not evidence that Stitch can export them.

## P01 — Home

```text
Design CraveHub — Home (P01).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Compose a premium food-brand landing page, not a marketplace template. At 1440px, use an approximately 52:48 split hero, with editorial copy on the left and the approved exploded burger artwork on the right. The burger floats above a low stone plinth, against curved olive architectural shapes, with a few realistic tomato slices and leaves; natural studio shadows, no extra scooter, phone, particles or neon halo. Keep the left half quiet and the burger clear of text.

CONTENT AND INTERACTIONS
Use the actual headline “Everything You Crave, Delivered.” with the second line italic olive, a small uppercase eyebrow, short explanatory copy and a single search capsule containing manually entered address, search and lime “Find Food →”. The address is not GPS or a delivery eligibility check. Add a restrained benefit strip (Browse restaurants / Track your order / Discover offers), then a horizontal cuisine/category strip with miniature realistic food illustrations, a featured restaurant row with three wide cinematic photo cards, featured food and offer sections, then the spacious footer. Replace the reference’s heart icons with no control, because favorites are not in scope.

SECTION ORDER / SCREEN CONTRACT
- Route: `/` | Access: Public | Requirements: FR-01, FR-02, FR-17, FR-19
1. Navbar
2. split cinematic hero with approved food composition and search
3. benefit strip
4. cuisine cards
5. featured restaurants
6. featured foods/offers
7. footer

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. The hero artwork is a still design reference for future Three.js ingredient float, scroll assembly and subtle pointer parallax; show a static poster fallback. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: hero-burger-poster.webp; separate burger layers and leaves as asset requests; six cuisine thumbnails and category thumbnails as needed; featured restaurant photos; featured food photos; chef-hat-logo.svg. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P02 — Explore

```text
Design CraveHub — Explore (P02).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Design a calm editorial catalog with a short title and generous whitespace, not another oversized homepage hero. Place the search field near the heading, then compact horizontal cuisine chips and a visible Filters button.

CONTENT AND INTERACTIONS
Use Restaurants and Food tabs, result count, sort control and 3-column restaurant cards at desktop (4 only if readable). Cards have wide photos, name, cuisine, rating, open/closed label and delivery fee. Food results use isolated photos, price and Customize. Show the advanced filter drawer as a separate interaction state, not permanently covering the results; include category, cuisine, price, rating, offers, clear and apply. Include a separate empty-state specification.

SECTION ORDER / SCREEN CONTRACT
- Route: `/explore/` | Access: Public | Requirements: FR-01, FR-02, FR-07
1. Heading/search
2. quick cuisine chips
3. advanced filters drawer
4. sort
5. restaurant and food tabs
6. results grid
7. empty/reset
8. footer

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: restaurant-cover photos; food thumbnails; cuisine illustrations; search-empty.webp. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P03 — Restaurant menu

```text
Design CraveHub — Restaurant menu (P03).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Create a restaurant editorial cover with wide natural food photography and a concise identity band below, rather than a full-screen hero. The menu is the focus.

CONTENT AND INTERACTIONS
Use fictional Burger Point, rating 4.8, open status, daily hours and Rs. 100 delivery fee. Sticky category tabs, grid/list toggle and food grid with image, title, short description, price, availability and Customize. Show a quick-customization modal as a separate state using the exact P04 controls. Keep cart accessible; closed restaurants and unavailable foods have clear text and disabled ordering.

SECTION ORDER / SCREEN CONTRACT
- Route: `/restaurants/<slug>/` | Access: Public | Requirements: FR-01, FR-05, FR-06
1. Cover
2. name/rating/hours/fee
3. sticky category tabs
4. grid/list
5. food cards/quick modal
6. cart trigger

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: burger-point-cover.webp; burger-point food photos; shared cart icon. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P04 — Food details

```text
Design CraveHub — Food details (P04).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Use a split editorial product-detail layout: left large realistic food photograph on quiet ivory, right a readable customization form. Keep visual styling consistent with the homepage but no extra decorative 3D scene.

CONTENT AND INTERACTIONS
Show breadcrumb/back, “Classic Smash Burger”, description, selectable Small/Medium/Large with prices, extra cheese and sauce with prices, notes field, quantity stepper and live price preview. Make the lime Add to cart button prominent. Show related available food from the same restaurant below. No allergen or health claims. Modal version reuses controls and prices, with close button and scrolling.

SECTION ORDER / SCREEN CONTRACT
- Route: `/foods/<slug>/` | Access: Public | Requirements: FR-01, FR-05, FR-06
1. Back link
2. cinematic photo
3. name/description/price
4. variant/add-ons/notes/quantity
5. add CTA
6. related food from same restaurant

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: classic-smash-burger.webp; related food photos. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P05 — Offers

```text
Design CraveHub — Offers (P05).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Create an editorial offers directory, not a wall of loud sale banners. Use airy cards, restrained olive labels and occasional realistic food photo.

CONTENT AND INTERACTIONS
Show active item and restaurant offers and coupon cards with code, discount type/value, scope, minimum subtotal and expiry. Include browse restaurant action and clear expired/unavailable states separately; no countdowns, fake urgency or stacking claims.

SECTION ORDER / SCREEN CONTRACT
- Route: `/offers/` | Access: Public | Requirements: FR-07
1. Editorial header
2. active restaurant/item offers and coupons
3. conditions
4. browse CTA
5. empty state

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: offer-burger.webp; offer-pizza.webp; optional promotion art. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P06 — Cart

```text
Design CraveHub — Cart (P06).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Design an orderly cart with line items on the left and a compact, sticky white summary on the right. Use generous spacing rather than many nested cards.

CONTENT AND INTERACTIONS
Show Burger Point cart with two customized items, quantity stepper, edit customization, remove, coupon input and a single clear Checkout action. Example: two Rs. 650 burgers plus Rs. 80 cheese each = Rs. 1,460; Rs. 100 delivery; no coupon = Rs. 1,560. Show a right-side quick cart drawer separately, plus empty cart, stale quote and switch-restaurant confirmation states. Do not show products from different restaurants together.

SECTION ORDER / SCREEN CONTRACT
- Route: `/cart/` | Access: Public | Requirements: FR-06, FR-07
1. Items and edit controls
2. restaurant name
3. coupon
4. totals
5. checkout CTA
6. empty browse link
7. drawer shortcut globally

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: cart food thumbnails; empty-cart.webp. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P07 — Checkout

```text
Design CraveHub — Checkout (P07).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Make checkout the quietest customer screen: white/ivory two-column composition, left accordion and right sticky order summary; no decorative hero.

CONTENT AND INTERACTIONS
Use numbered sections Delivery address, Contact details, Cash on Delivery and Review order. Saved Home/Office selection and manual address entry, clear editable contact fields, COD only, coupon summary and single Place order button. Use the same illustrative Rs. 1,560 total as P06. Show quote-change acknowledgment, invalid coupon, closed restaurant and submitting-disabled state separately. Stack on mobile; no credit card or map.

SECTION ORDER / SCREEN CONTRACT
- Route: `/checkout/` | Access: Customer | Requirements: FR-04, FR-07, FR-08
1. Address accordion
2. contact
3. COD
4. review
5. sticky quote summary
6. place order
7. inline error/requote

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: food thumbnails reused from P06; optional small COD outline icon. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P08 — Customer login

```text
Design CraveHub — Customer login (P08).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Use a compact shared customer auth shell, with a back-to-site link. 

COMPOSITION
Design a compact customer sign-in screen with a calm ivory background, chef-hat brand and one focused form. Optional narrow food photograph should not dominate.

CONTENT AND INTERACTIONS
Label email and password, add visibility toggle, Sign in action and link to registration; show inline invalid credentials and retry-later state separately. No social sign-in or forgot-password email link. Return-to-cart context may be a short line, not a new feature.

SECTION ORDER / SCREEN CONTRACT
- Route: `/login/` | Access: Public | Requirements: FR-03, FR-06
1. Brand
2. email/password
3. show/hide
4. validation
5. register link
6. return to safe local next

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: chef-hat-logo.svg; optional shared auth-food.webp. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P09 — Customer registration

```text
Design CraveHub — Customer registration (P09).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Use a compact shared customer auth shell, with a back-to-site link. 

COMPOSITION
Use exactly the same auth shell, form width and typography as P08. Keep it uncluttered and welcoming.

CONTENT AND INTERACTIONS
Label name, email, password and confirmation. Show strength guidance, visibility toggle, inline duplicate-email and mismatch errors, registration action and understated Sign in link. No social account or verification flow.

SECTION ORDER / SCREEN CONTRACT
- Route: `/register/` | Access: Public | Requirements: FR-03, FR-06
1. Name/email/password/confirmation
2. terms-free academic form
3. login link
4. validation

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: reuse P08 brand and optional auth-food.webp. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P10 — Profile

```text
Design CraveHub — Profile (P10).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Use a clean account workspace with an editorial page heading, compact account navigation and white content panels. Avoid a marketing hero.

CONTENT AND INTERACTIONS
Profile edit fields, change-password form with current/new/confirm fields, saved address preview, links to orders and notifications, logout. Save and error feedback must be local to the relevant panel; show expired-session message separately.

SECTION ORDER / SCREEN CONTRACT
- Route: `/account/` | Access: Customer | Requirements: FR-03, FR-04
1. Profile edit
2. password change
3. saved addresses
4. orders/notifications links
5. logout

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: shared account outline icons. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P11 — Addresses

```text
Design CraveHub — Addresses (P11).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Design a practical address book with a roomy card list, clearly labeled Home/Office/Other and default indicator.

CONTENT AND INTERACTIONS
Show add address, edit, set default and delete actions. Provide a manual-address dialog with labels and confirmation before delete; no maps. Add empty address state and return to account or checkout.

SECTION ORDER / SCREEN CONTRACT
- Route: `/account/addresses/` | Access: Customer | Requirements: FR-04
1. Labelled address list
2. default indicator
3. add/edit/delete confirmation
4. return

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: shared address icons; optional empty-address illustration. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P12 — Order history

```text
Design CraveHub — Order history (P12).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Create a simple order archive, with white order cards and readable status labels instead of a dense marketplace dashboard.

CONTENT AND INTERACTIONS
Each card shows order reference/date, restaurant, food thumbnails or short summary, total and separate COD payment status. Track or view details, and only for delivered orders show Reorder and restaurant star rating. Include empty history and reorder price/availability warning as separate states.

SECTION ORDER / SCREEN CONTRACT
- Route: `/orders/` | Access: Customer | Requirements: FR-09, FR-10, FR-11, FR-12
1. Status/date cards
2. payment label
3. details, track, delivered reorder/rate
4. empty browse

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: order thumbnails reused from catalog; empty-orders.webp. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P13 — Order detail and tracking

```text
Design CraveHub — Order detail and tracking (P13).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Give current order status the strongest hierarchy, with a small cinematic 3D illustration beside the text, not a map.

CONTENT AND INTERACTIONS
Show CH-1024 in Preparing stage, then the six-stage tracker (Placed, Confirmed, Preparing, Ready, Out for delivery, Delivered), timestamp history and order summary with delivery address, COD state and price. Horizontal desktop and vertical mobile. Separately describe cancelled state with reason and time, cancel action only while Placed, and delivered rating/reorder actions. No invented ETA or rider location.

SECTION ORDER / SCREEN CONTRACT
- Route: `/orders/<uuid>/` | Access: Customer | Requirements: FR-09, FR-10, FR-11, FR-12, FR-13
1. Status heading
2. six-stage tracker + timestamp history
3. illustration
4. order/address/COD summary
5. cancel if eligible
6. rating/reorder after delivery

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: status-placed.webp; status-confirmed.webp; status-preparing.webp; status-ready.webp; status-out-for-delivery.webp; status-delivered.webp; status-cancelled.webp. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P14 — Notifications

```text
Design CraveHub — Notifications (P14).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Use an understated inbox layout with clear unread emphasis and timestamp hierarchy. Keep each notification compact and readable.

CONTENT AND INTERACTIONS
All/Unread views, mark-read action, links to relevant orders, visible count, notification rows for confirmed/preparing/delivered/cancelled and empty state. No chat or email controls.

SECTION ORDER / SCREEN CONTRACT
- Route: `/notifications/` | Access: Customer | Requirements: FR-13
1. Unread/all list
2. mark read
3. order links
4. empty state

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: outline bell/status icons; optional empty-notifications.webp. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P15 — About

```text
Design CraveHub — About (P15).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Create a magazine-like About page with one wide authentic food photograph, elegant editorial heading and a short story in a narrow reading column.

CONTENT AND INTERACTIONS
Describe the fictional CraveHub marketplace and how browse/order/track works; editable story and contact links. Add a quiet Explore text CTA and shared footer. No fabricated partners, awards, customer testimonials or verified claims.

SECTION ORDER / SCREEN CONTRACT
- Route: `/about/` | Access: Public | Requirements: FR-17
1. Editorial image and editable story
2. service information
3. explore link
4. footer

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: about-food-table.webp. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P16 — Contact

```text
Design CraveHub — Contact (P16).

ART DIRECTION
Use the approved CraveHub Organic Luxury design: premium editorial with minimalist restraint. Warm ivory #F5EFE5 canvas, white #FFFFFF surfaces, forest #354619, olive #77842D for decoration, electric lime #C6FF00 only for key ordering actions with dark text, charcoal #161813, muted #596748 and border #D4D8C9. Playfair Display bold/semibold and italic for editorial titles, Inter for all UI. Use realistic natural food imagery, soft shadows, 8–16px restrained radii (pill only for chips/search), 12-column desktop grid, max 1440px, 48px desktop gutters, 24px tablet, 16px mobile, 8px-based rhythm. No generic gradient, glass, neon glow, excessive decoration or orange/red theme. Keep the shared customer shell: chef-hat wordmark left; Home, Explore, Offers precisely centered independently of right actions; notification bell, cart, sign-in/profile right (guest bell only if relevant). Sticky desktop nav. Mobile bottom Home, Explore, Cart, Orders, Profile, with safe-area padding. Footer: ivory, generous whitespace, oversized olive CraveHub wordmark and simple text links including About and Contact; no filled CTA. 

COMPOSITION
Design a welcoming two-column contact page, with editable contact information on left and a simple inquiry form on right.

CONTENT AND INTERACTIONS
Use labels for name, email, subject and message as defined by the inquiry form; Submit, validation and success message. Fictional contact details only, no map, email integration or chat widget. Footer shared.

SECTION ORDER / SCREEN CONTRACT
- Route: `/contact/` | Access: Public | Requirements: FR-18
1. Editable contacts
2. inquiry form
3. validation/success
4. footer

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: shared outline contact icons. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P17 — Admin login

```text
Design CraveHub — Admin login (P17).

ART DIRECTION
Use the same light ivory, white, sage and olive admin palette as P18, Inter typography, no dashboard sidebar before authentication. 

COMPOSITION
Create a professional light admin sign-in screen, visually related to customer auth but clearly identified as administration. No dark background or cinematic scene.

CONTENT AND INTERACTIONS
Show CraveHub Administration, email, password, visibility toggle, Sign in, error/throttling state and return to customer site. No public admin registration.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/login/` | Access: Public | Requirements: FR-03
1. Light brand layout
2. email/password
3. throttling feedback
4. customer site link

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: shared chef-hat-logo.svg. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P18 — Admin overview

```text
Design CraveHub — Admin overview (P18).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Establish the master admin shell: light ivory collapsible left sidebar about 240px wide (72px collapsed), white cards, sage active navigation, slim topbar and roomy workspace. Use Inter throughout.

CONTENT AND INTERACTIONS
Dashboard heading, date range, KPI cards for restaurants/customers/foods/orders and confirmed COD revenue. Two restrained charts for revenue and order status; below, popular food/top restaurants, recent orders and registrations. Use fictional sample data that is visibly illustrative, not production metrics. Charts have readable labels and data-table alternative. No export action.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/` | Access: Admin | Requirements: FR-16
1. Collapsible light sidebar
2. topbar
3. date filters
4. KPIs
5. revenue chart
6. statuses
7. popular foods/restaurants
8. recent activity

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: local logo and outline icons; charts rendered as UI not images. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P19 — Restaurants

```text
Design CraveHub — Restaurants (P19).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Use the exact P18 shell; focus on a practical restaurant management table, no marketing imagery except small thumbnails.

CONTENT AND INTERACTIONS
Search and Add restaurant, table with name, cuisines, availability, delivery fee and actions. Editor drawer with name, description, cuisines multi-select, fee, daily hours/closed days, manual closure and local cover image preview. Archive confirmation and field errors.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/restaurants/` | Access: Admin | Requirements: FR-14
1. Search/table
2. create/edit/archive
3. fee/hours/cuisines/availability
4. image upload

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: restaurant cover thumbnails reused; local upload previews. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P20 — Cuisines

```text
Design CraveHub — Cuisines (P20).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Reuse the light P18 shell and use a compact taxonomy management workspace.

CONTENT AND INTERACTIONS
Show cuisine search, Add cuisine, table with name, assigned restaurant count and edit/archive actions. Editor with cuisine name and applicable image preview; confirmation and in-use errors.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/cuisines/` | Access: Admin | Requirements: FR-14
1. Search/table
2. create/edit/archive
3. assigned restaurants

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: existing cuisine thumbnails if applicable. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P21 — Menu categories

```text
Design CraveHub — Menu categories (P21).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Use the P18 shell with a clear restaurant selector before the category list.

CONTENT AND INTERACTIONS
Show restaurant filter, search, Add category, category name, restaurant, food count and edit/archive actions. Editor must clearly identify restaurant; empty state and archive/in-use confirmation.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/categories/` | Access: Admin | Requirements: FR-14
1. Restaurant filter
2. category CRUD/archive
3. food counts

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: existing category thumbnails if applicable. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P22 — Food management

```text
Design CraveHub — Food management (P22).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Create a clean catalog table in the P18 admin shell. Use small food thumbnails for scanning, not oversized product cards.

CONTENT AND INTERACTIONS
Filters for restaurant/category and availability, search, Add food, table with item/name/restaurant/category/price/availability/actions. Editor drawer includes description, base price, variants, add-ons, local images, availability, save and archive. No ingredient inventory or stock counts.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/foods/` | Access: Admin | Requirements: FR-14
1. Restaurant/category filters
2. list
3. create/edit/archive
4. variants/add-ons/prices/images
5. availability

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: local food thumbnail and editor upload previews. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P23 — Promotions

```text
Design CraveHub — Promotions (P23).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Use the P18 shell for a disciplined promotions workspace, with two tabs Offers and Coupons.

CONTENT AND INTERACTIONS
Show scope, type, discount, minimum subtotal, expiry, activation status and actions. Editor includes restaurant/item association where applicable, amount/percentage, coupon code, dates, minimum and active toggle. Show validation; one coupon per order, no discount on delivery, no unlimited stacking.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/promotions/` | Access: Admin | Requirements: FR-07, FR-14
1. Offer/coupon tabs
2. list
3. create/edit/deactivate
4. scope, dates, limits/discount fields

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: optional existing promotional thumbnails; shared icons. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P24 — Order management

```text
Design CraveHub — Order management (P24).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Design the operational order workspace in the P18 shell with a scan-friendly table and separate detail drawer.

CONTENT AND INTERACTIONS
Search, date/status filters and columns for ID/customer/restaurant/date/total/order status/payment status. Detail includes line items, price breakdown, delivery address and timestamp history. Forward status controls and cancel with reason; separate COD Pending/Paid/Unpaid action and timestamp. No driver controls, maps or reverse status jumps.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/orders/` | Access: Admin | Requirements: FR-09, FR-11, FR-15
1. Search/status/date filters
2. order list
3. detail
4. legal progress/cancel and independent payment controls
5. audit history

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: shared outline status icons; no new photos needed. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P25 — Customers

```text
Design CraveHub — Customers (P25).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Use the P18 shell for customer management with a restrained, readable table.

CONTENT AND INTERACTIONS
Search and active/suspended filter; name, email, status and order count. Detail shows customer information and order history, activate/suspend with confirmation. Never show passwords/hashes or unrelated private data.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/customers/` | Access: Admin | Requirements: FR-03, FR-15
1. Search/status
2. customer details and orders
3. activate/suspend confirmation

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: shared user outline icon. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P26 — Analytics

```text
Design CraveHub — Analytics (P26).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Create a dedicated analytics screen using P18 chart styling with more space for comparisons.

CONTENT AND INTERACTIONS
Date range, confirmed COD revenue totals and trend, status breakdown, popular food and top restaurants, supporting readable tables and no-data state. Use consistent illustrative data labels. No CSV, print report or download controls.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/analytics/` | Access: Admin | Requirements: FR-16
1. Range filters
2. revenue/status charts
3. popular items, top restaurants
4. accessible data tables

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: Chart.js-style chart visuals; no raster charts required. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P27 — Content

```text
Design CraveHub — Content (P27).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Design a content workspace with P18 shell and simple tabbed editors rather than a page builder.

CONTENT AND INTERACTIONS
Tabs Banners, Featured restaurants/foods, About and Contact; list/edit banner images, feature selection, editable text/contact values, local upload preview and save feedback. No color/font/theme or section-order controls.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/content/` | Access: Admin | Requirements: FR-17
1. Banners, featured content, About/contact tabs
2. local image upload
3. preview
4. save

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: existing homepage banners; local image upload previews. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

## P28 — Inquiries

```text
Design CraveHub — Inquiries (P28).

ART DIRECTION
Use CraveHub Light Professional admin: ivory #F5F2E9 sidebar/workspace, white #FFFFFF cards, sage #DDE5D3 active nav, olive #596748 and forest #354619 controls, charcoal #20231F text, #D4D8C9 dividers. Inter throughout; restrained 8–12px radii, 24–32px workspace gutters, simple outline icons and calm green charts. No dark sidebar, lime-filled surfaces, 3D or marketing hero. Reuse P18 shell: collapsible sidebar, grouped Catalog (Restaurants, Cuisines, Categories, Foods), Operations (Orders, Customers, Inquiries), Content (Promotions, Content), Insights (Overview, Analytics); topbar with admin account and logout. Mobile slide-out drawer. 

COMPOSITION
Design a clean inquiry inbox in the P18 shell with a list and message-detail pane.

CONTENT AND INTERACTIONS
New/Read/Resolved filters, sender/subject/date list, readable message detail and mark read/resolved actions. Show empty state. No email reply, ticket conversation or external integration.

SECTION ORDER / SCREEN CONTRACT
- Route: `/manage/inquiries/` | Access: Admin | Requirements: FR-18
1. New/read/resolved filters
2. message detail
3. status action

RESPONSIVE AND QUALITY
Use fictional sample data, English and PKR (Rs.), COD only. Generate ONE high-fidelity full-length desktop screen at 1440px, not a collage or screenshot of a device. Continue below the fold; never crop the footer or table. Adapt the same composition for 768px and 360px when requested, with labelled controls, visible focus, readable contrast, accessible touch targets and no horizontal overflow except intentional tables. Status colors include text labels. Keep loading, empty, error and modal states separate from the default canvas; describe them if multiple canvases are not supported. Do not invent pages, controls, integrations or business rules. No external runtime dependencies; this is a design reference for Django templates, not an instruction to change architecture. Use restrained transitions and gentle feedback; do not represent a static picture as working animation. 

ASSET HANDOFF
Keep text and controls editable, never bake them into imagery. Use distinct replaceable image layers with meaningful alt text and stable asset names. Requested assets: shared mail outline icons. If possible provide each original image/logo separately as PNG, WebP or SVG plus a source list; if export cannot include them, identify the missing asset and its intended crop/aspect ratio. No screenshot-as-background or temporary external URL as a final dependency.

FINAL CHECK
Match approved visual reference and prior screen styling; prioritize the page composition and required controls. Produce a coherent default screen with real layout hierarchy, not a wireframe.
```

