# Austin STEM Center Website

## Stack
- **Framework:** Next.js 16 (App Router, React 19)
- **Styling:** Tailwind CSS v4
- **Animation:** Motion (motion/react)
- **Runtime:** Bun

## Commands
- `bun dev` — start dev server
- `bun run build` — production build
- `bun run lint` — run ESLint

## Brand Colors
- Primary: `#435c7e`
- Primary Light: `#6589bb`
- Primary Dark: `#303030`
- Secondary (gold): `#ddb13a`
- Accent (red): `#e64519`
- Cream: `#f2ecde`

## Fonts
- **Headings:** Bebas Neue (`font-heading`)
- **Body:** Libre Caslon Text (`font-sans`)

## Component Conventions
- **Server components by default.** Only add `"use client"` when the component directly uses hooks or motion elements.
- Section components that only compose client sub-components (ScrollReveal, Accordion, Carousel) stay as server components.
- `ScrollReveal` wraps content for scroll-triggered fade-in animations. It respects `prefers-reduced-motion`.
- `EyesSVG` is a mouse-tracking interactive element — hidden on mobile.

## File Structure
```
app/             — Pages, layout, global styles, robots, sitemap
components/
  layout/        — Navbar, Footer
  sections/      — Page sections (Hero, VideoReveal, ProgramsShowcase, etc.)
  ui/            — Reusable UI (Button, Card, Accordion, Carousel, SectionHeading)
  interactive/   — Animated components (ScrollReveal, FloatingIcons, EyesSVG)
  SEO/           — JsonLd structured data
lib/             — Constants, types
public/logos/    — Brand logos
```
