# NATIVA — Development Handoff (Final Audit · Codex Ready)

**Project:** NATIVA — Boutique Retreat (*Somewhere closer to nature*)  
**Studio:** AB Studio — Hospitality Commercial Showcase  
**Indexing Policy:** `<meta name="robots" content="noindex, nofollow">` on all pages while representing a fictional retreat.

---

## 1. Complete Screen & Deliverable Inventory

| Deliverable | Route / File | Viewport | Status |
| :--- | :--- | :--- | :--- |
| Design System | `DESIGN.md` + `tailwind.config.js` | Global | Complete |
| Component Kit | `components/{button,typography,card,input-field,tabs}.html` | Global | Complete |
| Into the Wild Experience | `screens/into-the-wild/IntoTheWildExperience.html` | Desktop / Responsive | Complete |
| Homepage | `screens/homepage/Homepage.html` | Desktop / Responsive | Complete |
| Accommodation Catalogue | `screens/accommodation-catalogue/AccommodationCatalogue.html` | Desktop / Responsive | Complete |
| Accommodation Details | `screens/accommodation-details/AccommodationDetails.html` | Desktop / Responsive | Complete |
| Experiences | `screens/experiences/Experiences.html` | Desktop / Responsive | Complete |
| Dining | `screens/dining/Dining.html` | Desktop / Responsive | Complete |
| Wellness & Facilities | `screens/wellness-facilities/WellnessFacilities.html` | Desktop / Responsive | Complete |
| Gallery | `screens/gallery/Gallery.html` | Desktop / Responsive | Complete |
| About & Location | `screens/about-location/AboutLocation.html` | Desktop / Responsive | Complete |
| Contact & Availability | `screens/contact-availability/ContactAvailability.html` | Desktop / Responsive | Complete |
| Mobile Experience | `screens/mobile-experience/MobileExperience.html` | Mobile (`390px`) | Complete |
| Motion Specifications | `docs/MOTION_SPECIFICATIONS.md` | Documentation | Complete |

---

## 2. Design Tokens & Typography

- **Palette:** Deep Forest (`#20372B`), Warm Linen (`#F3EFE5`), Moss (`#78866B`), Terracotta Clay (`#AD7958`), Dark Earth (`#302D26`), White (`#FFFFFF`), plus contrast-verified semantic roles (`light-tertiary: #825435`, `light-on-surface-variant: #4A463F`).
- **Fonts:** `Cormorant Garamond` (display/headlines), `Manrope` (navigation/labels), `Inter` (body/forms).

---

## 3. Graphic Assets (`images/`)

All 12 bespoke photographs are generated and linked via relative paths (`../../images/<name>.jpg`):
`hero_villa_forest.jpg`, `into_the_wild_canopy.jpg`, `forest_suite.jpg`, `canopy_villa.jpg`, `private_retreat.jpg`, `exp_trails.jpg`, `exp_birds.jpg`, `exp_hotsprings.jpg`, `dining_dish.jpg`, `dining_space.jpg`, `wellness_pool.jpg`, `cta_sunset.jpg`.

---

## 4. Bilingual EN/ES, Interactive States & Validation

- **Default Language:** English (`lang="en"`), switchable live to Spanish (`lang="es"`) via the sticky header `EN / ES` control.
- **Availability Inquiry Flow:** Accessible from Navbar, Homepage hero bar, Catalogue, Details, Mobile (`390px`), and Footer. Includes date-order validation (`departure > arrival`), live summary panel, and simulated confirmation without real booking or payment processing.
- **Gallery:** Category filtering (`All`, `Architecture`, `Nature`, `Accommodation`, `Experiences`, `Dining`) + keyboard-accessible lightbox (`Escape` to close).

---

## 5. Responsive, Accessibility & Phase 1 Exclusions

- **Responsive:** Verified at `390px` mobile and `1280px` laptop viewports with zero horizontal overflow.
- **Accessibility:** WCAG 2.2 AA contrast verified, keyboard navigation (`Enter`/`Space`/`Escape`), `prefers-reduced-motion` support, and `noindex, nofollow`.
- **Explicitly Excluded (Phase 1):** PMS, CRM, Business Management, Admin Panel, Authentication, Database, Live Booking Engine, Payment Processing, and Automations.
- **Attribution:** Footer retains `Designed & Developed by AB Studio.` and `Concept website — Demonstration project.`
