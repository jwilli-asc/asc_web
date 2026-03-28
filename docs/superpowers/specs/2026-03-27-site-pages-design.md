# ASC Website — Inner Pages Design Spec

## Context

The Austin STEM Center website currently has a polished landing page but no inner pages. The live WordPress site (austinstemcenter.org) has content for About, Facilities, Programs (with 4 sub-pages), Blog, and Contact. This spec covers building all those pages in the new Next.js site, matching the live site's content while using the new design system's components, animations, and styling patterns.

Images are not yet available — all image slots will use styled placeholders.

## Pages to Build

### 1. About (`/about`)

**Sections:**
1. **PageHero** — Full-width banner with "About Us" heading, subtle background gradient or image placeholder
2. **Mission Statement** — Two paragraphs from the live site describing ASC's mission, partnership with ATX Robotics Inc., and nonprofit status. Uses ScrollReveal. Includes a "Donate Here" Button (gradient variant, links to external donate URL or placeholder).
3. **Image Gallery** — 3-4 image placeholders in a grid layout with ScrollReveal stagger
4. **Team Section** — SectionHeading "Our Team" + intro paragraph + grid of team member cards

**Team members (from live site):**
| Name | Role |
|---|---|
| Peter Wang | Co-Founder |
| Evan Marchman | Co-Founder |
| Danny Beesley | Executive Director |
| Lexi Little | Chief Operations Officer |
| Adrian Perez | Experiential Learning & Content |
| Luke Spence | Director of Shop & Mentorship |
| Rylee Lippenholz | Logistics Manager |
| Meason Wiley | Experiential Learning & Design |
| Joseph Williams | Shop Steward |

**Team card design:** Image placeholder (circle or rounded square), name (font-heading), role (font-sans, text-sm). Hover: subtle lift animation matching Card component pattern. Grid: 2 cols mobile, 3 cols md, 4-5 cols lg. Joseph Williams gets a full-width or centered card at the bottom (matching the live site's layout).

### 2. Facilities (`/facilities`)

**Sections:**
1. **PageHero** — "Our Facilities" heading
2. **Facility Sections** — Alternating left-right layout (image placeholder on one side, text on the other, flipping each row). Each facility gets its own row with ScrollReveal.

**Facilities content (from live site):**

1. **FIRST Arena** — FRC arena for robotics build, testing, and competition practice. Equipped with modular field components, safety barriers, tools, power infrastructure.
2. **Wood Shop** — Large-format CNC router (4x8), table saws, miter saws, drill presses, routers, spindle sanders, dust collection. CNC in its own room with viewing window.
3. **Metal Shop** — CNC mill, fiber laser, multiple CO₂ lasers, manual machining tools. Growing to include CNC press brake and welding equipment.
4. **Electronics Lab** — CAD/vector design software, circuit building, microcontrollers, servos, power systems, soldering stations, computer teardown/rebuild.
5. **Makerspace** — 3D printers (engineering-grade), vacuum forming, sewing machines, dye-sublimation printers.
6. **Teaching Kitchen** — Functional learning space for food science, nutrition, culinary exploration, event support.

### 3. Programs (`/programs`)

**Sections:**
1. **PageHero** — "Our Programs" heading
2. **Program Cards Grid** — 2x2 grid of cards, each with image placeholder, program name, and "Read More" link to sub-page. Uses Card component with hover animations.

**Programs:**
- Field Trips → `/programs/field-trips`
- Summer Camps → `/programs/summer-camps`
- Pre-Apprentice Program → `/programs/pre-apprenticeship`
- Professional Development → `/programs/professional-development`

### 4. Program Sub-Pages (shared layout)

All 4 program sub-pages use a **ProgramPageLayout** component. Content passed as props/children.

**Shared structure:**
1. **PageHero** — Program name as heading
2. **About This Program** — Image placeholder + text block (side by side)
3. **What Participants Experience** — Heading + bullet list + image placeholder (reversed layout)
4. **Why ASC** — Image placeholder + text block
5. **Contact CTA** — "Interested in scheduling?" heading + ContactFormPlaceholder

**Per-program content:**

#### Field Trips (`/programs/field-trips`)
- About: Immersive hands-on learning for elementary, middle, and high school groups
- Experience: Guided exploration of shops/labs, safe interaction with industry tools, career exposure, curiosity-driven learning
- Why: Access to tools and environments not found in traditional classrooms

#### Summer Camps (`/programs/summer-camps`)
- About: Multi-day immersive experiences, project-based, range of age groups
- Experience: Project-based learning with real tools, engineering/fabrication/design/technology exposure, iterative learning, supportive environment
- Why: Real labs and shops, guided by educators who understand learning and industry
- Extra CTAs: "Contact us with any questions!" (Calendly link), "Learn More About Our Camps!" (camps listing link)

#### Pre-Apprentice Program (`/programs/pre-apprenticeship`)
- About: For high school students and young adults, careers in robotics/automation/manufacturing
- Experience: Hands-on training with industry equipment, real manufacturing workflows, workforce-aligned skill development, bridge between education and employment
- Why: Intersection of education and industry, builds confidence and career clarity

#### Professional Development (`/programs/professional-development`)
- About: For educators, corporate teams, organizations. Hands-on, beyond lectures and theory.
- Experience: Interactive workshops, theory-to-practice connection, learning/making/innovation intersection, tailored experiences
- Why: Same as Pre-Apprentice (intersection of education and industry)

### 5. Blog (`/blog`)

**Sections:**
1. **PageHero** — "Words and Actions" heading
2. **Featured Post** — Latest post as a large card (image placeholder, title, author, date, excerpt)
3. **Post Grid** — 2-3 more posts in a card grid below

**Static posts (from live site):**
1. "Something Big Just Opened in Central Texas And It's About to Change How Your Kids Learn" — Rylee Lippenholz, March 24, 2026
2. "Painting STEM Into History" — Ken Hawthorn, September 8, 2025
3. "Discussing Backside Power with Middle School Students" — Ken Hawthorn, July 22, 2025

Each post card links to `#` (placeholder) since we're not building individual post pages.

### 6. Contact (`/contact`)

**Sections:**
1. **PageHero** — "Contact Us" heading
2. **Contact Layout** — Two-column: left side has contact info (address, phone, email, map placeholder), right side has the contact form UI

**Form fields (UI only, no submission):**
- Name (First, Last) *
- Email *
- Topic dropdown: Programs, Partnerships, Interested Parent, Other *
- How did you hear about ASC? *
- Comment or Message

## Shared Components to Create

### PageHero
- Full-width section with gradient background (primary → primary-dark) or cream background with accent elements
- Page title in font-heading, large (text-4xl md:text-6xl)
- Optional subtitle
- Consistent py-20 md:py-28 padding
- ScrollReveal entrance animation

### ProgramPageLayout
- Server component that composes the shared program sub-page structure
- Props: `title`, `aboutText`, `aboutImage`, `experienceItems` (string[]), `experienceImage`, `whyText`, `whyImage`, `extraCta?` (ReactNode)
- Alternates image/text placement per section
- Each section wrapped in ScrollReveal

### ContactFormPlaceholder
- Styled form UI matching the live site's fields
- Submit button (disabled or shows a "Coming soon" toast)
- Reused on Contact page and program sub-pages (Field Trips, Pre-Apprenticeship, Professional Development)

### TeamMemberCard
- Image placeholder (rounded), name, role
- Hover animation (lift + subtle scale)

### CountdownBanner
- Client component (needs timer logic)
- Target date: Grand Opening (~June 1, 2026 — need exact date)
- Shows days, hours, minutes, seconds
- Placed in footer area or as a sticky banner
- "Austin STEM Center Grand Opening" heading

### BlogPostCard
- Image placeholder, title, author, date, excerpt
- Hover animation matching Card patterns

## Data Updates to `lib/constants.ts`

### Update existing:
- **CONTACT_INFO.address**: "11525 Stonehollow Dr., Suite A100, Austin, TX 78758, USA"
- **CONTACT_INFO.addressUrl**: Google Maps share link

### Add new:
- **SOCIAL_LINKS**: Add Amazon, Bluesky, Google, TikTok (with URLs from live site)
- **TEAM_MEMBERS**: Array of { name, role, image? } objects
- **BLOG_POSTS**: Array of { title, author, date, excerpt, slug } objects
- **PROGRAM_PAGES**: Detailed content for each program sub-page (aboutText, experienceItems, whyText)
- **FACILITY_DETAILS**: Extended descriptions for the facilities page (longer than current FACILITIES data)
- **ABOUT_CONTENT**: Mission statement paragraphs
- **GRAND_OPENING_DATE**: ISO date string for the countdown

### Update types in `lib/types.ts`:
- Add: `TeamMember`, `BlogPost`, `ProgramPageContent`, `FacilityDetail`
- Update: `SocialLink` (if needed for new platforms)

## Navigation Updates

Update `NAV_ITEMS` in constants to match live site routing:
- About Us → `/about`
- Facilities → `/facilities`
- Programs → `/programs` (dropdown children link to sub-pages)
- Blog → `/blog`
- Contact Us → `/contact`

Update program dropdown children:
- Field Trips → `/programs/field-trips`
- Summer Camps → `/programs/summer-camps`
- Pre-Apprentice Program → `/programs/pre-apprenticeship`
- Professional Development → `/programs/professional-development`

## Footer Updates

- Update address to new location
- Add expanded social links
- Add CountdownBanner above or within footer

## Styling Patterns (matching landing page)

- **Section spacing**: `py-20 md:py-28`
- **Container**: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Background alternation**: white → cream → white → dark (primary-dark) for visual rhythm
- **Typography**: font-heading for all headings, font-sans for body
- **Animations**: ScrollReveal on all sections, staggered delays for grid items, Card hover animations
- **Image placeholders**: `bg-gray-200 rounded-2xl` with a subtle icon or "Image Coming Soon" text, aspect-ratio maintained
- **Buttons**: gradient variant for primary CTAs, outline for secondary
- **Colors**: Follow brand palette strictly

## Image Placeholder Strategy

Since images aren't available yet, use a consistent placeholder component:
```
ImagePlaceholder: rounded-2xl bg-gray-200 flex items-center justify-center
  - Camera icon or image icon (lucide-react) in gray-400
  - Accepts className for sizing (aspect-video, aspect-square, etc.)
```

## Verification Plan

1. `bun run build` — Ensure all pages compile without errors
2. `bun dev` — Manually verify each route renders correctly
3. Check responsive behavior at mobile, tablet, desktop breakpoints
4. Verify all nav links route to correct pages
5. Verify ScrollReveal animations trigger on scroll
6. Verify countdown timer updates in real-time
7. `bun run lint` — No lint errors
