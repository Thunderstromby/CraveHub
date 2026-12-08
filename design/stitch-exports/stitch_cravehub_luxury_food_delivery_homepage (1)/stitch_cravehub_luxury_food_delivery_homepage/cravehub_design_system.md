---
name: "CraveHub Organic Luxury"
description: "Premium editorial food delivery design system pairing warm ivory surfaces, deep forest green, olive accents, electric lime ordering CTAs, Playfair Display headlines, and Inter UI typography."
---

## Overview

CraveHub embodies an **Organic Luxury** aesthetic: a calm, editorial food-brand experience built on minimalist restraint rather than noisy marketplace clutter. Warm ivory canvases and crisp white surfaces frame realistic culinary photography, while deep forest green anchors trust and electric lime highlights only the primary ordering actions.

- **Audience:** Discerning diners ordering curated local cuisine across Pakistan (PKR / Cash on Delivery).
- **Personality:** Editorial, appetizing, unhurried, and trustworthy.
- **Theme Polarity:** Light mode only.

## Colors

The palette balances warm organic neutrals with deep botanical greens and a single high-energy electric lime action accent.

- **Canvas & Surfaces:** Warm ivory (`#F5EFE5`) grounds the page; pure white (`#FFFFFF`) elevates cards, search capsules, and interactive surfaces.
- **Forest (`#354619`):** Primary brand anchor for dark action buttons, active pills, and high-contrast surfaces.
- **Olive (`#77842D`):** Decorative accent and editorial italic emphasis for large display typography and architectural hero shapes.
- **Electric Lime (`#C6FF00`):** Reserved strictly for key ordering actions (`Find Food →`, `Order Now`, `Claim Offer`) paired with charcoal `#161813` text. Never used for decorative borders or passive badges.
- **Charcoal (`#161813`) & Muted (`#596748`):** High-legibility ink hierarchy, separated by hairline `#D4D8C9` borders.

```yaml
colors:
  primary: "#354619"
  on-primary: "#FFFFFF"
  olive: "#77842D"
  on-olive: "#131313"
  accent: "#C6FF00"
  on-accent: "#161813"
  surface: "#F5EFE5"
  on-surface: "#161813"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#EFE8DA"
  surface-container: "#EAE2D3"
  on-surface-variant: "#596748"
  outline: "#75786C"
  outline-variant: "#D4D8C9"
  success: "#2E5A27"
  on-success: "#FFFFFF"
  warning: "#7A5800"
  on-warning: "#FFFFFF"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

A high-contrast editorial pairing: **Playfair Display** (Bold, SemiBold, and Italic) brings culinary magazine authority to display and section titles, while **Inter** handles all navigation, inputs, metadata, and pricing with crisp tabular legibility.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 70px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Playfair Display"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.6px
  display-md-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.3px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

A **Fixed-Max-Width 12-Column Grid** capped at `1440px` on desktop with `48px` horizontal page gutters, stepping down to `24px` on tablet (`768px`) and `16px` on mobile (`360px`). All spacing follows an `8px` rhythmic base step (`4px` half-step for micro-adjustments).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 48px
```

## Elevation & Depth

Hierarchy relies on tonal surface separation (`#F5EFE5` ivory ground vs. `#FFFFFF` card surfaces), hairline `#D4D8C9` borders, and soft natural studio shadows (`0 12px 32px -8px rgba(22, 24, 19, 0.08)`). No glassmorphism, no `backdrop-blur`, no neon glows, and no heavy drop shadows.

## Shapes

Restrained `8px` to `16px` radii across cards, inputs, and buttons. Pill radii (`9999px`) are reserved strictly for filter chips, badges, and the hero search capsule.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, tactile, and understated. Interactive hover and focus transitions resolve in `150ms`, while subtle surface reveals decelerate smoothly. Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, appetizing, and direct. No marketplace hype or buzzwords.
- **Capitalisation:** Title Case for brand headlines and section titles; Sentence case for explanatory copy, labels, and descriptions.
- **Currency & Payment:** Always display prices in `PKR` formatted as `Rs. 1,250` with `tabular-nums`. Payment is **Cash on Delivery (COD)** only.
- **Do's and Don'ts:**
  - **Do** use realistic culinary photography and generous whitespace.
  - **Don't** add heart/favorite icons on restaurant or food cards.
  - **Don't** use orange/red themes, generic gradients, `backdrop-blur`, or neon halos.
  - **Don't** place filled CTA buttons in the footer.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
