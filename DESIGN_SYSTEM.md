# Seven Essence Design System

Adapted from **[Taste Skill](https://github.com/leonxlnx/taste-skill)** (`design-taste-frontend` + `high-end-visual-design` + `stitch-design-taste`) and localized for a luxury organic nail salon.

## Taste Skill dials (salon preset)

| Dial | Value | Effect on Seven Essence |
|------|-------|-------------------------|
| **DESIGN_VARIANCE** | 8 | Asymmetric split hero, masonry gallery, no centered hero |
| **MOTION_INTENSITY** | 6 | Spring physics, stagger reveals, blur fade-up, image hover zoom |
| **VISUAL_DENSITY** | 4 | `py-24`–`py-40` sections, gallery-airy whitespace |

## Vibe archetype

**Editorial Luxury** (Taste Skill §3A.2): warm ivory canvas, camel/sage accents, film grain, Mediterranean spa calm — not SaaS purple, not generic salon templates.

## Color tokens

| Token | Hex | Role |
|-------|-----|------|
| `ivory` | `#F1EDE5` | Primary canvas |
| `camel` | `#A96E4F` | Accent, CTAs, eyebrows |
| `sage` | `#7F8367` | Secondary accent |
| `matte-black` | `#1C1C1C` | Ink (never `#000`) |
| `oak` | `#B28B67` | Warm highlights |
| `greige` | `#D9D3CC` | Surfaces, chat bubbles |
| `glow` | `#F4D8B2` | Ambient warmth |

Defined in `src/app/globals.css` (`@theme`) and `src/lib/design-tokens.ts`.

## Typography

| Role | Family | Notes |
|------|--------|-------|
| Display | **Instrument Serif** | Editorial headlines, thin elegant presence |
| UI / body | **Outfit** | Clean luxury sans (Taste-approved; Inter banned) |

Scales in `design-tokens.ts`: display uses `clamp()`, body max `65ch`.

## Layout

- Container: `max-w-[1400px]`, responsive horizontal padding
- Sections: `Section` component with optional `ambient` mesh + `dark` mode
- Grid-first layouts; mobile collapses to single column `< 768px`
- Full viewport: `min-h-[100dvh]` only (never `h-screen`)

## Components (design/)

| Component | Taste Skill pattern |
|-----------|---------------------|
| `BezelCard` | Double-bezel (Doppelrand) nested shell |
| `LuxuryButton` | Button-in-button trailing arrow |
| `Reveal` / `Stagger` | Blur fade-up + stagger orchestration |
| `EditorialImage` | Arch frame + hover zoom |
| `Section` | Macro whitespace + ambient mesh |

## Motion (`src/lib/motion.ts`)

- Spring: `stiffness: 100, damping: 20`
- Entrance easing: `cubic-bezier(0.16, 1, 0.3, 1)`
- Animate only `transform` + `opacity`
- Grain overlay: fixed `pointer-events-none` layer only

## Anti-patterns (enforced)

- No Inter / Roboto
- No centered hero at variance 8
- No 3-column equal feature cards without asymmetry
- No broken Unsplash URLs (use `picsum.photos/seed/...`)
- No emojis in UI
- No pure black `#000000`
- No `h-screen` for heroes

## File map

```
src/lib/design-tokens.ts   — tokens & dials
src/lib/motion.ts          — Framer variants
src/components/design/     — reusable design system
src/components/sections/   — page sections
src/services/booking/      — booking placeholder API
src/services/chat/         — chat placeholder API
```
