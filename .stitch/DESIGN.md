# Design System: Subham Portfolio

## 1. Visual Theme & Atmosphere

A commanding, midnight-dark developer portfolio with surgical precision and confident asymmetry. The atmosphere channels a high-end creative studio — dense enough to feel substantial, airy enough to breathe. A single electric chartreuse accent slices through deep charcoal surfaces like a laser, creating immediate visual hierarchy without competing tones. Motion is fluid and spring-physics driven — elements arrive with weight and settle with purpose.

- **Density:** 6/10 — Balanced, with generous section spacing but compact component interiors
- **Variance:** 7/10 — Offset asymmetric hero, staggered project grids, non-uniform section rhythms
- **Motion:** 7/10 — Fluid CSS spring physics with perpetual micro-interactions on key elements

## 2. Color Palette & Roles

- **Void Black** (#0A0A0A) — Primary page background, deepest surface layer
- **Carbon Surface** (#141414) — Card backgrounds, elevated containers, navbar
- **Graphite Edge** (#1E1E1E) — Subtle borders, divider lines, input backgrounds
- **Steel Mist** (#2A2A2A) — Hover states on dark surfaces, secondary containers
- **Ash Text** (#9CA3AF) — Secondary text, descriptions, metadata, timestamps
- **Chalk White** (#F1F1F1) — Primary headings, high-contrast text, names
- **Electric Chartreuse** (#C9F31D) — Single accent for CTAs, active states, focus rings, stat highlights, icon fills
- **Chartreuse Dim** (rgba(201,243,29,0.15)) — Accent tint for hover backgrounds, card glows
- **Chartreuse Border** (rgba(201,243,29,0.3)) — Accent-tinted borders on active/hovered cards

### Banned Colors
- No purple, no neon blue, no pink accents
- No pure black (#000000) — always use Void Black (#0A0A0A) minimum
- No warm grays — stick to neutral/cool zinc spectrum
- Saturation on accent stays below 80% luminance

## 3. Typography Rules

- **Display/Headlines:** `Outfit` — Track-tight (-0.02em), controlled scale. Weight 700 for section titles, 800 for hero headline. Hierarchy through weight and accent color, not just massive size
- **Body:** `Outfit` — Weight 400, relaxed leading (1.7), max 65ch per line. Color: Ash Text (#9CA3AF) for descriptions, Chalk White (#F1F1F1) for emphasized body
- **Mono:** `JetBrains Mono` — For tech stack tags, code references, metadata badges
- **Scale:** Hero headline clamp(2.5rem, 5vw, 4rem), Section titles clamp(1.75rem, 3vw, 2.5rem), Body 1rem/16px minimum

### Banned Fonts
- Inter is BANNED
- Generic serif fonts (Times New Roman, Georgia, Garamond) are BANNED
- System font stacks are BANNED for display text

## 4. Component Stylings

* **Buttons:** Flat fill with Electric Chartreuse (#C9F31D) background, Void Black (#0A0A0A) text. No outer glow. Tactile -2px translateY on active. Border-radius 8px. Ghost variant: transparent background, Chartreuse border, Chartreuse text. Hover: subtle brightness increase (filter: brightness(1.1))
* **Cards:** Generously rounded corners (16px). Carbon Surface (#141414) background with 1px Graphite Edge (#1E1E1E) border. On hover: border shifts to Chartreuse Border, subtle Chartreuse Dim box-shadow glow. No heavy drop shadows — whisper-soft diffused glow only
* **Service Cards:** Same as cards but with accent icon container (Chartreuse Dim background, Electric Chartreuse icon). The active/featured card gets a Chartreuse border
* **Project Cards:** Image container with overlay gradient (transparent to Void Black). Tech stack shown as JetBrains Mono badges with Graphite Edge background
* **Stat Items:** Large number in Electric Chartreuse, label in Ash Text. Contained in a horizontal strip with Carbon Surface background
* **Skill Badges:** Pill-shaped (border-radius 9999px), Graphite Edge background, Ash Text color. On hover: Chartreuse Dim background, Electric Chartreuse text
* **Inputs/Forms:** Graphite Edge background, 1px border, Ash Text placeholder. Focus ring in Electric Chartreuse
* **Navigation:** Transparent by default, Carbon Surface with backdrop-blur on scroll. Active link in Electric Chartreuse

## 5. Layout Principles

- CSS Grid over Flexbox math — never use `calc()` percentage hacks
- Max-width containment: 1200px centered with `clamp(1rem, 5vw, 4rem)` horizontal padding
- Hero: Split-screen asymmetric layout — image left (45%), text right (55%) on desktop
- Services: 3-column grid on desktop, single column on mobile
- Projects: 2×2 grid with staggered reveal on desktop, single column on mobile
- Stats: Horizontal 4-column strip spanning full content width
- Section vertical gaps: `clamp(4rem, 10vw, 8rem)`
- No overlapping elements — every element occupies its own clear spatial zone
- Full-height hero uses `min-h-[100dvh]` — never `h-screen`

### Responsive Rules
- **Mobile-First Collapse (<768px):** All multi-column layouts collapse to single column
- **No Horizontal Scroll:** Horizontal overflow on mobile is a critical failure
- **Typography Scaling:** Headlines scale via clamp(). Body text minimum 1rem/16px
- **Touch Targets:** All interactive elements minimum 44px tap target
- **Navigation:** Desktop horizontal nav collapses to hamburger menu on mobile
- **Spacing:** Vertical section gaps reduce proportionally

## 6. Motion & Interaction

- **Spring Physics Default:** `stiffness: 100, damping: 20` — premium, weighty feel. No linear easing
- **Scroll Reveals:** Sections fade up with translateY(30px) → translateY(0) on viewport entry. Duration 0.6s, spring easing
- **Staggered Orchestration:** Project cards, skill badges, and service cards cascade with 0.1s delays
- **Counter Animation:** Stats numbers count up from 0 with easeOut over 2s when in view
- **Hover Micro-Interactions:**
  - Buttons: translateY(-2px) + brightness lift
  - Cards: border-color transition + subtle glow
  - Nav links: Electric Chartreuse color transition
  - Skill badges: background + color swap
- **Perpetual Micro-Interactions:** Subtle float animation on hero avatar (translateY ±8px, 3s infinite)
- **Performance:** Animate exclusively via `transform` and `opacity`. Never animate `top`, `left`, `width`, `height`

## 7. Anti-Patterns (Banned)

- No emojis anywhere in the UI
- No Inter font
- No generic serif fonts
- No pure black (#000000) — use Void Black (#0A0A0A)
- No neon/outer glow shadows
- No oversaturated accents
- No excessive gradient text on large headers
- No custom mouse cursors
- No overlapping elements — clean spatial separation always
- No 3-column equal card layouts with identical styling (stagger or differentiate)
- No generic names ("John Doe", "Acme")
- No fake round numbers or fabricated statistics
- No AI copywriting clichés ("Elevate", "Seamless", "Unleash", "Next-Gen")
- No filler UI text: "Scroll to explore", "Swipe down", scroll arrows, bouncing chevrons
- No broken image links
- No centered Hero sections — force asymmetric split layout
