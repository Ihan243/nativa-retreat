# NATIVA — Motion Specifications (Final Audit)

**Project:** NATIVA — Boutique Retreat (La Fortuna, Costa Rica)  
**Studio:** AB Studio  
**Engine Target:** Hardware-Accelerated CSS Transforms + Optional Three.js / GSAP Depth Upgrade

---

## 1. Signature Interactive Experience: *Into the Wild*

- **Total Duration:** `2000ms` post-interaction (`0ms` State 01 → `1000ms` State 02 → `2000ms` State 03)
- **Easing Curve:** `cubic-bezier(0.16, 1, 0.3, 1)` (organic deceleration)
- **Audio Policy:** Strictly silent on load; no auto-playing audio.

### Visual Layers, Z-Index, Masks & Trajectories

| Layer ID | Z-Index | Role | State 01 (Forest) | State 02 (Interaction) | State 03 (Discovery / Hero Merge) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `layer-villa` | `z-0` | Architectural reveal (`hero_villa_forest.jpg`) | `scale(0.94)`, `opacity: 0.15` | `scale(1.01)`, `opacity: 0.78` | `scale(1.05)`, `opacity: 1.0` |
| `layer-villa-scrim` | `z-0` | Progressive lighting mask | `opacity: 0.80` | `opacity: 0.55` | `opacity: 0.40` (matches Homepage Hero) |
| `layer-canopy-bg` | `z-10` | Midground canopy (`into_the_wild_canopy.jpg`) | `scale(1.0)`, `opacity: 1.0` | `scale(1.12)`, `opacity: 0.45` | `scale(1.24)`, `opacity: 0` |
| `layer-mid-foliage` | `z-15` | Secondary SVG depth fronds (1.25x parallax) | `scale(1.0)`, `opacity: 0.70` | `scale(1.22)`, `opacity: 0.30` | `scale(1.38)`, `opacity: 0` |
| `layer-mist` | `z-20` | Atmospheric gradient veil | `scale(1.0)`, `opacity: 0.72` | `scale(1.10)`, `opacity: 0.35` | `scale(1.15)`, `opacity: 0.08` |
| `layer-leaf-left` | `z-30` | Foreground SVG foliage (Left) | `translateX(0)`, `leafSwayLeft` (7s) | `translateX(-48%) scale(1.14)` | `translateX(-115%) scale(1.25)`, `opacity: 0` |
| `layer-leaf-right` | `z-30` | Foreground SVG foliage (Right) | `translateX(0)`, `leafSwayRight` (7.5s) | `translateX(48%) scale(1.14)` | `translateX(115%) scale(1.25)`, `opacity: 0` |
| `state03-nav` / `state03-hero` | `z-40` | Sticky Navbar + Hero Title + CTAs | `opacity: 0`, `translateY(24px)` | `opacity: 0.4–0.5` | `opacity: 1`, `translateY(0)` |

### Fallbacks & Accessibility
- **Non-WebGL Fallback:** Pure CSS `transform` + `opacity` layers (zero WebGL dependency required for 60fps playback).
- **Skip Intro:** Persistent `Skip Intro` button + `Escape` key jump directly to State 03.
- **Keyboard:** `Enter` / `Space` on `Explore` triggers the sequence.
- **`prefers-reduced-motion: reduce`:** Disables `leafSway*` keyframes and collapses all transitions to `200ms` opacity crossfades.

---

## 2. Editorial Scroll & Gallery Choreography

- **Image Mask Reveals:** `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` over `900ms` (`cubic-bezier(0.22, 1, 0.36, 1)`).
- **Left-to-Right Scroll Reveal:** `translateX(-24px)` + `opacity: 0 → 1` at `IntersectionObserver` threshold `0.15`.
- **UI State Transitions:** `200ms` (`cubic-bezier(0.25, 0.1, 0.25, 1)`).
- **Performance Rule:** Animate **only** `transform` and `opacity`; never animate layout properties.
