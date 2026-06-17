# SPA KUWAIT — Developer Handoff

## Project: Premium Men's Spa Website, Kuwait
## Design Philosophy: "Measured Presence"
## Stack: Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion

---

## QUICK START

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## PROJECT STRUCTURE

```
app/                    # Next.js App Router pages
  layout.tsx            # Root layout — fonts, metadata
  page.tsx              # Homepage — all 8 sections composed here
  rituals/              # /rituals page
  space/                # /space page
  membership/           # /membership page
  reserve/              # /reserve page
  journal/              # /journal page (Phase 2)

components/
  sections/             # One file per homepage section (8 total)
  ui/                   # Reusable primitives (Button, Image, Rule, Cursor)
  layout/               # Navigation + MobileMenu

lib/
  data/                 # Content data files (rituals, methods, membership)
  animations/           # Framer Motion variants + transition configs

hooks/                  # useScrollReveal, useCursorTracking
styles/                 # globals.css — tokens, resets, base styles
public/images/          # All photography — organised by section
```

---

## DESIGN TOKENS

All tokens are defined in two places (kept in sync):
- `tailwind.config.ts` — for Tailwind class usage
- `styles/globals.css` — CSS custom properties for direct CSS usage

### Colours
| Token | Value | Usage |
|---|---|---|
| `qarar` | `#0D0B09` | Primary background |
| `qarar-deep` | `#080604` | Hero, overlays |
| `qarar-mid` | `#131009` | Reserve section bg |
| `bronze` | `#A07848` | Primary accent |
| `bronze-light` | `#C49A62` | Hover highlights |
| `parchment` | `#E8E0D0` | Primary text |
| `parchment-dim` | `#A89880` | Secondary text |

### Typography
| Font var | Role | Weights |
|---|---|---|
| `--font-cormorant` | Serif display — headings | 300, 400, 500 |
| `--font-suisse` | Sans — body, nav, labels | 300, 400 (license required) |

---

## ANIMATION SYSTEM

Import all variants and transitions from:
```ts
import { surfaceUp, fadeIn, staggerContainer } from "@/lib/animations/variants"
import { luxuryTransition, viewportOnce }      from "@/lib/animations/transitions"
```

**Core rule:** `whileInView` with `viewport={viewportOnce}` on all section entrances.
Never repeat animations on re-scroll (`once: true` is enforced).

---

## IMAGE REQUIREMENTS

| Section | Dimensions | File |
|---|---|---|
| Threshold hero | 2400×1350px minimum | `/images/threshold/hero.jpg` |
| Statement texture | 800×1200px | `/images/statement/texture-detail.jpg` |
| Rituals (×4) | 1200×800px | `/images/rituals/ritual-0[1-4].jpg` |
| Space interior | 2400×1350px minimum | `/images/space/interior-main.jpg` |
| Membership accent | 800×1200px | `/images/membership/accent-detail.jpg` |

**Pre-grade all images before upload:**
- Desaturate 20–30%
- Warm shadow tone (amber)
- Cool midtones
- Do NOT apply CSS filters to images

---

## BUILD ORDER (Recommended)

```
Phase 1 — Foundation (complete)
  ✓ Project scaffold
  ✓ Design tokens
  ✓ Component shells
  ✓ Data files
  ✓ Animation library

Phase 2 — Homepage sections
  → Navigation + MobileMenu
  → ThresholdSection (hero)
  → StatementSection
  → RitualsSection + RitualPanel sub-component
  → SpaceSection
  → MethodSection
  → MembershipSection
  → ReserveSection
  → FooterSection

Phase 3 — UI Primitives
  → PrimaryButton (with Framer hover)
  → GhostButton (underline draw)
  → EditorialImage
  → BronzeRule + SectionLabel
  → CustomCursor

Phase 4 — Inner pages
  → /rituals
  → /space
  → /membership
  → /reserve
  → Page dissolve transitions (AnimatePresence)

Phase 5 — Polish
  → /journal (Phase 2 feature)
  → SEO metadata per page
  → Performance audit (Core Web Vitals)
  → Accessibility audit
```

---

## FONTS — ACTION REQUIRED

**Serif (Cormorant Garamond):** Loaded via `next/font/google` in `app/layout.tsx`.
No action required.

**Sans (Suisse Int'l / Neue Haas Grotesk):** Commercial license required.
Options:
1. License Suisse Int'l from Swiss Typefaces (preferred)
2. License Neue Haas Grotesk from Monotype
3. Use GT America as a close alternative (commercial, widely licensed)

Once licensed: self-host via `@font-face` in `styles/globals.css` and update
the `--font-suisse` variable in `app/layout.tsx`.

---

## PLACEHOLDER CONVENTION

All placeholder sections render:
```jsx
<p style={{ color: "red", padding: "2rem" }}>[SECTION — placeholder]</p>
```

Remove these as each section is implemented. Red ensures nothing ships to production accidentally.

---

## NOTES

- No `<form>` tags. All interactive forms use controlled React state.
- All images served via `next/image` with `fill` + `object-cover`. Never `<img>`.
- `data-cursor="hover"` attribute on any element that should expand the custom cursor.
- Arabic text support: pair with an authoritative Arabic typeface when final copy is ready. Never treat Arabic as decorative.
- Mobile: custom cursor disabled. Navigation collapses to MobileMenu overlay.
