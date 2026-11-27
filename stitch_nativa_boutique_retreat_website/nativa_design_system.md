---
name: "NATIVA — Boutique Retreat Design System"
description: "Editorial tropical hospitality design system for NATIVA Boutique Retreat in La Fortuna, Costa Rica, by AB Studio."
---

## Overview

NATIVA — Boutique Retreat embodies quiet tropical luxury, architectural restraint, and an unhurried connection to the Costa Rican rainforest. Designed as a digital travel and architecture magazine rather than a conventional hotel template, the system pairs generous negative space and warm linen surfaces with deep forest greens, terracotta accents, and expressive serif typography. Every interaction feels unforced, tactile, and grounded in natural light.

## Colors

The palette draws directly from the volcanic earth, linen textiles, terracotta craft, and dense canopy of La Fortuna. **Deep Forest** anchors primary actions and nocturnal editorial bands, **Warm Linen** serves as the breathable canvas, **Moss** and **Terracotta Clay** provide organic accents, and **Dark Earth** grounds all editorial typography.

```yaml
colors:
  deep-forest: "#20372B"
  warm-linen: "#F3EFE5"
  moss: "#78866B"
  terracotta-clay: "#AD7958"
  dark-earth: "#302D26"
  white: "#FFFFFF"
  terracotta-soft: "#FFEDE4"
  moss-soft: "#E7F6D6"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  light:
    primary: "#20372B"
    on-primary: "#FFFFFF"
    primary-container: "#CEE9D7"
    on-primary-container: "#082015"
    secondary: "#3E4B33"
    on-secondary: "#FFFFFF"
    secondary-container: "#E7F6D6"
    on-secondary-container: "#131F0B"
    tertiary: "#825435"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDBC7"
    on-tertiary-container: "#311300"
    surface: "#F3EFE5"
    on-surface: "#302D26"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F0E5"
    surface-container: "#E8E2D7"
    surface-container-high: "#E6E2D8"
    surface-variant: "#E6E2D8"
    on-surface-variant: "#4A463F"
    outline: "#79776F"
    outline-variant: "#CAC6BD"
    inverse-surface: "#20372B"
    inverse-on-surface: "#F3EFE5"
```

## Typography

A three-font editorial hierarchy: **Cormorant Garamond** brings architectural poise and magazine-grade expressiveness to display and section headlines; **Manrope** provides crisp geometric clarity for navigation, metadata, and interactive controls; **Inter** ensures effortless legibility across long-form editorial copy and availability forms.

```yaml
typography:
  display-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 72px
    fontWeight: 500
    lineHeight: 76px
    letterSpacing: -1.2px
  display-xl-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 62px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 46px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  nav-label:
    fontFamily: "Manrope"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.6px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.3px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 1.0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
```

## Layout & Spacing

Editorial compositions rely on a **12-column Fluid-to-Fixed Grid** (max-width `1360px` on desktop, `24px` outer gutters on mobile, `48px`–`64px` on desktop) with generous vertical breathing room. Negative space is treated as a structural material, separating chapters of the story without heavy dividers.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 80px
  section-lg: 112px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through **tonal layering** (`Warm Linen` `#F3EFE5` → `surface-container-low` `#F7F0E5` → `surface-container-lowest` `#FFFFFF`) and **hairline natural borders** (`outline-variant` `#CAC6BD` at 1px). Drop shadows are avoided on editorial cards; floating availability bars and modal lightboxes use ultra-soft ambient shadows tinted with Deep Forest (`#20372B`).

## Shapes

Architectural and restrained: photography and editorial containers use crisp or subtly softened corners (`2px`–`4px`), while interactive pills, language toggles, and primary CTAs use either tailored `2px` architectural edges or `full` pill radii for floating controls.

```yaml
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried, organic, and weighted—evoking mist parting through rainforest leaves. All animations strictly animate `transform` and `opacity`, honoring `prefers-reduced-motion` with instant opacity crossfades.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.1, 0.25, 1)
  image-reveal:
    duration: 900ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  canopy-parting:
    duration: 2000ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-enter:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Poetic yet grounded, calm, architectural, and personal—never promotional or cliché. Avoid generic hospitality buzzwords ("luxury", "paradise", "unforgettable").
- **Capitalisation:** Sentence case for headlines and descriptions; tracked uppercase (`tracking-widest`) sparingly for small `label-sm` editorial eyebrows.
- **Bilingual parity:** English is the default international language (`EN`), with complete Spanish (`ES`) parity across every navigation item, heading, form label, and illustrative rate note.
- **Transparency:** All rates, availability checks, and contact details are clearly framed as illustrative demonstration content by AB Studio.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
