# Design System & UX Specification: HAIRSENSE

**Document Status:** Production Design Spec (Synced with `docs/PRD.md`)  
**Product:** HAIRSENSE — Luxury Unisex Hair Salon & Barbershop Web Template (Nigeria: Lagos, Abuja, Ilorin)  
**Design Reference:** `https://scissor.framer.website` (1:1 structural, typographic, spacing, and motion mirror)  
**Brand Palette:** Indigo (`#30295d`) + Rose (`#ed2e59`) on Cool-Tinted Editorial Off-White Surfaces  

---

## 1. Visual Direction & Design Principles

### 1.1 Aesthetic Identity
**HAIRSENSE** is an **editorial luxury unisex studio** — calm, architectural, unhurried, and gender-neutral. It rejects generic SaaS chrome (no glowing gradients, no floating drop-shadow cards, no rounded-pill neon badges, no stock-dashboard layouts) in favor of:
- **Full-bleed photography inside crisp architectural frames** (`8px`–`12px` radius)
- **Editorial typographic hierarchy** (`General Sans`, tight negative tracking on large display headings, restrained regular body copy)
- **Alternating tonal bands** (Cool Off-White `#f8f7fa` <-> Soft Lavender-Mist `#eeebf2` <-> Deep Brand Indigo `#30295d` <-> Midnight Indigo `#1c1738`)
- **Razor-sharp structural hairlines** (`1px solid #ddd8e6` on light, `rgba(248, 247, 250, 0.14)` on dark) instead of heavy drop shadows
- **Purposeful, tactile motion** (smooth inertia scrolling, scroll-linked word reveals, spring accordions, physical Before/After drag)

### 1.2 Core Design Principles
1. **Photography & Craft Lead; Chrome Recedes:** Hair transformations, portraits, and studio atmosphere occupy maximum visual real estate. UI chrome uses hairline borders, flat tonal surfaces, and minimal frosted glass over photography.
2. **One Standard, Zero Gender Split:** Typography, card density, and color weight treat barbering (skin fades, beard sculpts) and salon work (balayage, long layers, curl care) identically.
3. **Disciplined Color Restraint (75 / 20 / 5 Rule):** ~75% cool-tinted off-white & indigo structural canvas, ~20% primary indigo ink/dark sections (`#30295d`), and **<=5% Rose (`#ed2e59`)** reserved strictly for primary CTAs, active indicators, key highlight words, star ratings, and brand accents. Overusing `#ed2e59` destroys the luxury feel.
4. **System Over One-Offs:** Every spacing step, type size, border radius, button variant, section header (`[01] Eyebrow`), and motion curve is pulled from a fixed token set. No arbitrary magic numbers.
5. **Accessible Luxury by Default:** High-contrast typography (`12.29:1` primary ink), keyboard-operable interactive widgets, and graceful `prefers-reduced-motion` fallbacks.

---

## 2. Color & Typography System

### 2.1 Semantic Color Tokens (14-Token Contrast Ladder)

All colors are defined as semantic CSS custom properties (`--hs-*`) mapped 1:1 from Scissor's contrast ladder:

| Semantic Token | Hex / Value | Role & Strict Usage Rule |
| :--- | :--- | :--- |
| `--hs-surface` | `#f8f7fa` | Default page canvas & light band background |
| `--hs-surface-alt` | `#eeebf2` | Secondary light band (Services, FAQ, Details cards, subtle hover fills) |
| `--hs-surface-pure` | `#ffffff` | Form inputs, confirmation receipt card, pure contrast handles |
| `--hs-border` | `#ddd8e6` | `1px` hairlines, dividers, accordion separators, input borders on light |
| `--hs-indigo` | **`#30295d`** | **Primary Brand Dark & Light-Mode Ink:** All headings & primary text on light surfaces; background for dark sections (`Why HAIRSense`, `Booking Info`) |
| `--hs-indigo-950` | `#1c1738` | **Deepest Dark:** Footer canvas, hero gradient scrims, deepest contrast surface |
| `--hs-indigo-800` | `#3d3573` | **Elevated Dark Surface:** Reason cards, dark pills, branch tabs on `#30295d` |
| `--hs-muted` | `#645d78` | Secondary body copy, service descriptions, durations, captions on light surfaces |
| `--hs-muted-light` | `#b8b1c7` | Secondary body copy, metadata labels, subtle captions on dark indigo surfaces |
| `--hs-rose` | **`#ed2e59`** | **Primary Brand Accent:** Primary CTA fill, active indicator dots, star ratings, asterisk dividers, `ScrollRevealText` large highlight words (`>= 30px`) |
| `--hs-rose-dark` | `#c82148` | **Accessible Small-Text Rose & CTA Hover:** Primary CTA hover fill, inline form validation errors (`14px`), small active text links/labels on light backgrounds |
| `--hs-rose-soft` | `#f58da5` | **Dark-Surface Accent:** Eyebrow numbers, active links, and subtle highlights on `#30295d` / `#1c1738` surfaces |
| `--hs-glass-strong` | `rgba(248, 247, 250, 0.24)` | Hero glass secondary buttons, hero bottom-right featured card (`backdrop-filter: blur(16px)`) |
| `--hs-glass-subtle` | `rgba(248, 247, 250, 0.12)` | Dark hairline borders, subtle glass chips over photography |
| `--hs-nav-glass` | `rgba(28, 23, 56, 0.78)` | Scrolled floating navbar backdrop over dark/mixed sections (`backdrop-filter: blur(14px)`) |
| `--hs-hero-scrim` | `linear-gradient(180deg, rgba(28,23,56,0.32) 0%, rgba(28,23,56,0.18) 45%, rgba(28,23,56,0.82) 100%)` | Ensures hero white text & glass cards maintain legible contrast across all slideshow photos |

**Strict Rose Contrast Rule (Non-Negotiable):**
- Never place `#ed2e59` text smaller than `24px` directly on `#f8f7fa` or `#eeebf2` (contrast is `3.83:1`). Use **`#c82148`** (`--hs-rose-dark`, `5.22:1` AA-Normal) for small rose text, inline errors, and active text labels on light surfaces.
- On `#30295d` or `#1c1738` dark surfaces, never use `#ed2e59` for small text; use **`#f58da5`** (`--hs-rose-soft`, `5.77:1`–`7.51:1` AA/AAA).

### 2.2 Typography System

- **Primary Family:** `"General Sans"`, `"Inter"`, `-apple-system`, `BlinkMacSystemFont`, `sans-serif`
- **Weights Loaded:** `400` (Regular), `500` (Medium — primary display & UI weight), `700` (Bold — emphasis only), plus `400/500/700` italic.
- **Loading Strategy:** Fontshare WOFF2 with `font-display: swap`.
- **Numeric Style:** `font-variant-numeric: tabular-nums` on all index chips (`01`–`11`), `₦` prices, durations (`45 min`), and star ratings (`4.9`).

| Style Token | Desktop (`>=1200px`) | Tablet (`810–1199px`) | Mobile (`<810px`) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `type-display` (`h1`) | `112px` | `84px` | `54px` | `500` | `1.00em` | `-0.01em` | Home & inner-page hero display headlines |
| `type-h2` (`h2`) | `50px` | `36px` | `38px` / `32px` | `500` | `1.02em` | `-0.04em` | Section titles (`One menu for every head of hair.`) |
| `type-statement` | `40px`–`44px` | `32px` | `26px` | `500` | `1.14em` | `-0.03em` | `ScrollRevealText` editorial statements & founder quote |
| `type-h3-lg` | `36px` | `26px` | `22px` | `500` | `1.05em` | `-0.035em` | Service category titles (`Cuts`, `Colour`), large card titles |
| `type-h3` | `30px` | `24px` | `20px` | `500` | `1.10em` | `-0.03em` | Reason cards, transformation titles, Visit steps, Booking form heading |
| `type-h4` | `24px` | `21px` | `20px` | `500` | `1.15em` | `-0.02em` | Stylist names, service row titles, FAQ questions, feature card title |
| `type-lead` | `17px` | `17px` | `16px` | `400` | `1.55em` | `0em` | Hero intro paragraph, section sub-descriptions |
| `type-body` | `16px` | `16px` | `16px` | `400` | `1.60em` | `0em` | General body copy, bios, FAQ answers, legal copy |
| `type-ui` | `16px` | `16px` | `16px` | `500` | `1.00em` | `0em` | Buttons, nav links, tab labels, form labels |
| `type-meta` | `14px` | `14px` | `14px` | `400` | `1.50em` | `0em` | Durations, captions, branch details, footer links, validation text |
| `type-chip` | `13px` | `13px` | `13px` | `500` | `1.20em` | `+0.02em` | Numbered section index chips (`01`, `02`), service tags, eyebrow badges |

---

## 3. Spacing, Grid & Layout System

### 3.1 Base Spacing Scale (4px / 8px Editorial Rhythm)
Use strictly defined spacing steps matching Scissor's measured gaps and paddings:
- **Micro:** `2px`, `4px`, `6px`, `8px`, `10px`, `12px`, `14px`, `16px`
- **Component:** `20px`, `24px`, `28px`, `32px`, `36px`, `40px`, `44px`, `48px`
- **Section:** `56px`, `64px`, `72px`, `80px`, `96px`, `100px`, `140px`

### 3.2 Container & Grid Architecture
- **Outer Frame (`max-w-outer`):** `1320px`, centered, used for full-bleed framed heroes (`Hero Frame`), footer outer wrapper, and wide showcases.
- **Inner Content Container (`max-w-inner`):** `1224px`, centered, used for all standard editorial bands.
- **Horizontal Page Gutters:** `48px` (Desktop `>=1200px`), `24px` (Tablet `810–1199px`), `16px` (Mobile `<810px`).
- **Editorial Max Reading Widths:** Section intro descriptions `460px–520px`; long-form bios & legal prose `660px`; single-line statement blocks `100%` of inner container with `text-wrap: balance`.
- **Section Vertical Rhythm:**
  - Major editorial bands (Studio Intro, Why HAIRSense, Transformations, Stylists, Booking): `140px 0` desktop -> `96px 0` tablet -> `64px 0` mobile
  - Standard bands (Services, Reviews, Lookbook, FAQ): `100px 0` desktop -> `80px 0` tablet -> `56px 0` mobile
  - Hero Frame inner padding: `168px 48px 44px` desktop -> `136px 24px 32px` tablet -> `112px 16px 24px` mobile

### 3.3 Border Radius & Elevation Rules
- **No decorative drop shadows on content cards.** Hierarchy is expressed through surface contrast (`#f8f7fa` vs `#eeebf2` vs `#30295d`) and `1px` borders. Only floating overlays (scrolled Navbar, Hero Glass Feature Card, Mobile Drawer) use `backdrop-filter: blur(16px)` and a subtle `0 12px 32px rgba(28, 23, 56, 0.18)` lift.
- **Radius Tokens:**
  - `--hs-radius-xs: 2px` — Section index number boxes (`01`)
  - `--hs-radius-sm: 4px` — Service tags, form inputs, compact badges
  - `--hs-radius-md: 8px` — Primary/secondary buttons, portraits, accordion rows, reason cards, hero frame, booking panels
  - `--hs-radius-lg: 12px` — Expanding specialty panels, Before/After frame, Curved Lookbook cards, featured glass card
  - `--hs-radius-full: 9999px` — Client avatar selectors, Before/After drag handle, step indicator dots

---

## 4. Reusable Component Library

Every visual pattern is built once and reused across all 12 routes without one-off overrides:

1. **`SectionChip` (Numbered Eyebrow):**
   - Structure: Inline flex (`gap: 10px`), left bordered/filled square number box (`24×24px`, `2px` radius, tabular `01`–`11`), right eyebrow text (`13px/500`).
   - Variants: `on-light` (Rose/Indigo box + Indigo text), `on-dark` (Soft Rose `#f58da5` tint box + Off-White text), `on-photo` (Glass subtle box + White text).
2. **`Button` & Action Links:**
   - Fixed height `48px` (standard) / `42px` (compact nav/card), `8px` radius, horizontal padding `22px`, `16px/500`, optional trailing `ArrowUpRight` (`16px`) that translates `(2px, -2px)` on hover.
   - **Variants:**
     - `primary` — Background `#ed2e59`, text `#ffffff`; hover `#c82148` (high-impact booking CTAs)
     - `indigo` — Background `#30295d`, text `#f8f7fa`; hover `#1c1738` (editorial primary actions on light bands)
     - `light` — Background `#f8f7fa`, text `#30295d`; hover `#eeebf2` (primary CTA on dark indigo / hero backgrounds)
     - `glass` — Background `rgba(248,247,250,0.20)`, `1px solid rgba(248,247,250,0.28)`, `backdrop-filter: blur(14px)`, text `#ffffff`; hover `rgba(248,247,250,0.32)` (secondary Hero CTAs)
     - `outline` — Transparent bg, `1px solid #ddd8e6` (light) or `rgba(248,247,250,0.24)` (dark); hover shifts border to `#30295d` / `#f58da5`
3. **`SectionHeader`:**
   - Standard 2-column desktop split (`items-end justify-between gap-8`): Left stack (`SectionChip` + `type-h2` headline), Right column (`max-w-[440px]`, `type-lead` muted intro + optional action CTA). Collapses to single vertical stack (`gap: 20px`) below `810px`.
4. **`PageHero` (Inner Pages):**
   - Full-bleed framed photography (`min-h-[540px]` desktop / `420px` mobile, `8px` radius inside `1320px` outer frame with `12px` viewport margin), dark indigo gradient scrim, bottom-anchored 2-column row: Left (`SectionChip` + split `type-display` H1 with final accent phrase in `--hs-rose-soft`), Right (`Glass` intro card `max-w-[400px]` with lead copy + optional CTA).
5. **`TagPill`:**
   - `4px` radius, `padding: 5px 10px`, `13px/500`, subtle border (`#ddd8e6` on light; `rgba(248,247,250,0.16)` on dark). Used in Services headers (`Fades`, `Crops`, `Long layers`) and Why HAIRSense cards (`Face shape`, `Texture check`, `Clear pricing`).
6. **`StylistCard`:**
   - `aspect-[3/4]` portrait with `8px` radius, `overflow-hidden`, subtle image scale (`1.04` over `0.6s`) on hover, followed by clean vertical metadata: `Role` (`13px` muted/rose), `Name` (`24px/500` Indigo), `Specialty` (`14px` muted). No heavy box borders around the whole card — editorial gallery look.
7. **`MediaFrame`:**
   - Unified image wrapper enforcing aspect ratio, branded skeleton tint (`#eeebf2` / `#3d3573`), `object-cover`, lazy loading (unless `priority`), and graceful branded fallback if an image fails to load.
8. **`BranchSwitcher`:**
   - Compact segmented control (`Lagos` | `Abuja` | `Ilorin`, `4px` inner pill radius) styled natively in the Booking Info Panel (`#3d3573` track, `#ed2e59` active pill with `#ffffff` text) and synchronized with the Booking Form's Branch select.

---

## 5. Navigation & Form UX Patterns

### 5.1 Navigation Architecture
- **Desktop Header (`>=1200px`):** Floating top container (`height: 76px`, `max-w: 1320px`, `top: 16px`, `px: 24px`). Left: **HAIRSENSE** wordmark + minimalist shear mark + 4 links (`About`, `Services`, `Stylists`, `Contact`). Right: `"Book a chair"` CTA (`light` variant over dark hero -> `primary` rose or `indigo` after scrolling).
  - **Active Route State:** Subtle `#ed2e59` (light) / `#f58da5` (dark) bottom dot (`4px`) + `100%` opacity; inactive links `78%` opacity transitioning to `100%` on hover.
  - **Scroll State:** Starts transparent over framed dark Hero; after `64px` scroll, transitions smoothly (`0.3s`) into a frosted glass floating bar (`--hs-nav-glass`, `1px solid rgba(248,247,250,0.14)`, `8px` radius). On legal pages without dark heroes (`/privacy`, `/terms`), defaults to a clean frosted light bar (`rgba(248,247,250,0.88)` with `#30295d` ink and `#ddd8e6` hairline).
- **Tablet & Mobile Drawer (`<1200px`):** Single top bar with Logo (left) and `"Menu"` toggle button (right). Expanding reveals a full-viewport Deep Indigo (`#1c1738`) overlay drawer with staggered large display nav links (`36px/500`), active branch quick summary (Lagos / Abuja / Ilorin), and full-width `"Book a chair"` Rose CTA at bottom. Supports `Escape` key, focus trap, and locks background scroll.
- **Footer:** Full-width `#1c1738` dark canvas:
  1. **Closing CTA Row:** Large `"Ready for your next cut?"` (`type-h2`) + `"Book a chair"` Rose button.
  2. **Hairline Divider** (`rgba(248,247,250,0.14)`).
  3. **4-Column Grid** (`repeat(4, 1fr)` desktop -> `2×2` tablet -> `1 col` mobile):
     - *About:* HairSense mark + unisex Nigeria tagline
     - *Explore:* About, Services, Stylists, Reviews (`/#reviews`), Contact
     - *Visit:* Compact Lagos, Abuja, and Ilorin city addresses & hours
     - *Contact:* Phone, `hello@hairsense.ng`, Instagram
  4. **Bottom Legal Row:** Copyright + `Privacy` / `Terms` links.

### 5.2 Booking & Contact Form UX (UI-Only)
- **Split 2-Panel Layout (`BookingSection`):** `grid-cols-1 lg:grid-cols-[440px_1fr]`, `gap: 24px`, `8px` panel radius.
  - **Left Panel (Dark Indigo `#30295d`, `padding: 40px`):** SectionChip (`Booking`), `type-h2` `"Book your chair."`, `BranchSwitcher` (`Lagos | Abuja | Ilorin`), live-updating Studio Details (`Visit us`, `Opening hours`, `Call`, `Email`), and `"Call the studio"` glass button.
  - **Right Panel (Pure White `#ffffff` / `1px solid #ddd8e6`, `padding: 40px`):** Heading `"Request an appointment"`, helper `"Fields marked with a star are required."`, clean 2-column field grid on desktop (`1-col` mobile):
    - `Name *` (text) | `Phone *` (tel, Nigerian format placeholder `+234 809 555 0147`)
    - `Branch *` (select: Lagos / Abuja / Ilorin — two-way synced with left Info Panel!) | `Preferred date *` (date, `min=today`)
    - `Service *` (grouped `<optgroup>` select: Cuts, Colour, Grooming, Care, Add-ons — showing `₦` price) | `Preferred stylist` (select: No preference, Priya Shah, Jonah Kim, Ava Laurent, Marcus Reid)
    - `Anything we should know?` (full-width textarea, 3 rows, optional)
- **Input Styling Rules:** Height `48px`, `4px` radius, `1px solid #ddd8e6`, `#f8f7fa` resting fill -> `#ffffff` on focus with `2px solid #30295d` focus ring (no jarring neon glow). Required asterisks rendered in `#c82148`.
- **Prefill Intelligence:** Clicking `"Book this service"` (from Services), `"Book this look"` (from Transformations), or `"Book with {Stylist}"` (from Stylist Profile) smoothly scrolls to `#booking` (or navigates to `/#booking?service=...&stylist=...`) and highlights the pre-filled select with a brief soft tint pulse so the user notices the pre-selection.

---

## 6. Loading, Empty & Error States

| State Context | Visual & UX Specification |
| :--- | :--- |
| **Font Loading** | `font-display: swap` prevents blank flashes; `General Sans` fallback metrics match `Inter` closely to minimize reflow. |
| **Image Loading** | Every `MediaFrame` reserves exact aspect ratio with a static subtle surface fill (`#eeebf2` on light, `#3d3573` on dark) and fades the decoded image in (`opacity: 0 -> 1`, `0.35s`) — no jarring spinner icons over photography. |
| **Image Load Failure** | Renders a calm branded `#30295d` / `#eeebf2` frame displaying the HairSense monogram at `15%` opacity + descriptive alt caption. Never displays broken browser image icons. |
| **Booking Submission (Loading)** | Submit button transitions to disabled state (`opacity: 0.85`, label `"Sending request..."`) for `~350ms` to provide tactile feedback before revealing the confirmation state. |
| **Booking Validation Error** | Invalid fields get `1px solid #c82148` border + concise `13px` `#c82148` inline message directly beneath the field (`aria-describedby`), plus a subtle top summary notice (`"Please fill in the required fields"`). First invalid field receives focus automatically. |
| **Booking Confirmation (Success)** | Form smoothly crossfades (`AnimatePresence`) into a clean **Appointment Request Summary Card** displaying a `#ed2e59` check badge, requested Branch (with address), Service, Stylist, Date, `"We confirm within the hour — no payment was charged online (template preview)"`, and a `"Book another appointment"` reset button. |
| **Unknown Route / Invalid Stylist Slug** | Renders `NotFoundPage` (`/404`) with framed salon hero, `"This chair is empty."` display headline, and `"Back to home"` + `"Explore services"` buttons. |

---

## 7. Interactions & Animation Language

Mirroring Scissor's exact Framer Motion & Lenis choreography — calm, weighted, zero bouncy cartoon effects:

### 7.1 Motion Tokens
- **Primary Editorial Ease (`EASE_OUT_EXPO`):** `[0.16, 1, 0.3, 1]` (Scissor's `vr` curve — fast decisive launch, long silky settle)
- **Photographic Crossfade (`EASE_CROSSFADE`):** `[0.65, 0, 0.35, 1]`
- **Snappy Structural Spring (`SPRING_SNAPPY`):** `{ type: "spring", stiffness: 500, damping: 60, mass: 1 }` (accordions, tab underlines, drawer)
- **Tactile Drag Spring (`SPRING_SMOOTH`):** `{ type: "spring", stiffness: 160, damping: 32, mass: 0.6 }` (Before/After slider, Curved Lookbook)
- **Micro Pop (`SPRING_BOUNCE`):** `{ type: "spring", bounce: 0.2, duration: 0.4 }` (chips, active badges)

### 7.2 Signature Interactive Mechanics
1. **Lenis Smooth Scroll:** Enabled globally on non-touch desktop (`lerp: 0.1`, `smoothWheel: true`); automatically bypassed when `prefers-reduced-motion: reduce` is active.
2. **Hero Slideshow:** Cycles every `5.5s` with `1.2s` `[0.65, 0, 0.35, 1]` crossfade + continuous subtle Ken Burns zoom (`scale: 1.07 -> 1.0`, linear) so the hero feels alive without distracting from the H1.
3. **Scroll-Linked Word Reveal (`ScrollRevealText`):** Tracks element scroll progress (`offset: ["start 85%", "end 40%"]`); each word smoothly interpolates `opacity: 0.16 -> 1.0` sequentially. Highlight words render in `#ed2e59`.
4. **Expanding Specialty Panels (`Studio Intro`):** 5 horizontal flex panels on desktop (`flex: 1` resting -> `flex: 3.2` active, `0.7s` `[0.16, 1, 0.3, 1]`). Active panel reveals description copy with `0.15s` staggered delay; inactive panels dim softly with vertical/bottom titles.
5. **Service & FAQ Accordions:** Click header to toggle; `+` icon rotates `45deg` into `×` (`0.3s`), details expand via smooth height + opacity animation (`SPRING_SNAPPY`).
6. **Before/After Comparison Slider:** Drag anywhere along the frame or circular center handle (`48×48px`, `#ffffff` ring with `#ed2e59` chevron arrows) using pointer/touch events or Left/Right arrow keys (`5%` steps). Updates `clip-path: inset(0 calc(100% - var(--pos)) 0 0)` with zero layout thrashing; displays subtle `Before` / `After` corner glass pills.
7. **Pinned "Your Visit" Stage (Desktop `>=1024px`):** Outer scroll track (`320vh`–`360vh`) holds a `sticky top-0 h-screen` stage. Scrolling advances active index `0 -> 3` (`Book`, `Consult`, `Create`, `Care`), animating the vertical Indigo/Rose progress rail and crossfading the right-hand studio photograph. Below `1024px`, switches to a clean 2×2 / 1-column card stack (never traps mobile touch scrolling).
8. **Curved Archive Lookbook:** Horizontal track of `320×440px` (`12px` radius) portrait cards arranged along a gentle downward parabolic arc (`curve = 9`: vertical offset `y = d² * curve` and rotation `rot = d * 2.2deg` based on normalized distance `d` from viewport center). Supports pointer drag, prev/next buttons, and subtle tick ruler underneath.
9. **Scroll Entrance Discipline:** Standard sections fade + translate `y: 24px -> 0` once (`viewport={{ once: true, amount: 0.18 }}`, `duration: 0.65`, `EASE_OUT_EXPO`). Never animate elements out when scrolling back up (except scroll-linked scrub effects like `ScrollRevealText` and `YourVisit`).

---

## 8. Responsive Behavior

Three canonical breakpoints matching Scissor's exact media queries:

| Aspect | Desktop (`>= 1200px`) | Tablet (`810px – 1199px`) | Mobile (`< 810px`) |
| :--- | :--- | :--- | :--- |
| **Outer Gutters** | `48px` | `24px` | `16px` |
| **Navbar** | Full horizontal links + CTA | Logo + Menu Drawer Toggle | Logo + Menu Drawer Toggle |
| **Hero Bottom Row** | Headline/CTAs left + Glass Feature Card bottom-right | Headline/CTAs stacked + compact Feature Card below | Full-width stacked; Feature Card becomes compact horizontal strip |
| **Expanding Panels** | 5-panel horizontal accordion (`h-[520px]`) | 5-panel horizontal accordion (`h-[440px]`) | Vertical tap-to-expand cards or clean swipeable horizontal strip |
| **Services Accordion** | Inside open panel: Photo left (`36%`) + Service rows right (`64%`) | Photo top (`16:9`) + Service rows below | Photo top (`16:10`) + stacked service rows (price + duration inline) |
| **Why HAIRSense** | Sticky left heading + 2×2 dark card grid right | Top heading + 2×2 dark card grid | Top heading + 1-column card stack |
| **Transformations** | 4 horizontal tabs + Split slider (`62%`) & case details (`38%`) | Scrollable tabs + slider top + 2-col details below | Horizontally scrollable pill tabs + full-width `4:5` slider + stacked details |
| **Stylists Grid** | Staggered 2-column grid (Column B offset downward by `80px`) | Balanced 2-column grid (no vertical stagger) | Single-column portrait stack (`gap: 32px`) |
| **Your Visit** | Sticky viewport pinned 4-step stage | 2×2 step cards with images | Single-column step cards with images |
| **Curved Lookbook** | Full 3D parabolic curved track (`320×440px` cards) | Gentler curve (`280×380px` cards) | Touch-swipeable gentle-curve carousel (`240×330px` cards) |
| **Booking Section** | 2-column split (`440px` Info Panel + fluid Form) | Stacked (Info Panel full width -> Form below) | Stacked (`padding: 24px`, 1-col inputs) |
| **Footer Columns** | 4 columns | 2×2 grid | 1-column stack (`gap: 32px`) |

---

## 9. Accessibility Requirements (WCAG 2.1 AA)

1. **Verified Color Contrast:**
   - Primary text `#30295d` on `#f8f7fa` (`12.29:1` AAA) & `#eeebf2` (`11.12:1` AAA)
   - Muted text `#645d78` on `#f8f7fa` (`5.82:1` AA) & `#eeebf2` (`5.27:1` AA)
   - Light text `#f8f7fa` on `#30295d` (`12.29:1` AAA) & `#1c1738` (`16.01:1` AAA)
   - Muted light `#b8b1c7` on `#30295d` (`6.34:1` AA)
   - Soft Rose `#f58da5` on `#30295d` (`5.77:1` AA) & `#1c1738` (`7.51:1` AAA)
   - Small Rose text/errors on light surfaces MUST use `#c82148` (`5.22:1` AA), never `#ed2e59` (`3.83:1`)
2. **Focus Visibility:** Every interactive element (`a`, `button`, `input`, `select`, `textarea`, slider thumb, tab) shows a clear `2px solid #ed2e59` (dark surface) or `2px solid #30295d` (light surface) `focus-visible` ring with `2px` offset. Never strip focus outlines.
3. **Keyboard & Screen-Reader Semantics:**
   - Skip-to-content link (`"Skip to main content"`) visible on keyboard focus.
   - Single `<h1>` per route; strict heading hierarchy (`h1 -> h2 -> h3`).
   - Accordions use `<button aria-expanded aria-controls>` inside headings.
   - Transformation case tabs & Branch switcher implement `role="tablist"`, `role="tab"`, `aria-selected`, and arrow-key support.
   - `BeforeAfterSlider` exposes `role="slider"`, `aria-label="Before and after comparison"`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow`, and supports `ArrowLeft` / `ArrowRight`.
   - Decorative images, marquee duplicates (`aria-hidden="true"`), and asterisk dividers are hidden from assistive tech; meaningful photos include concise descriptive `alt` text.
4. **Motion Safety:** Global `<MotionConfig reducedMotion="user">` collapses spring/scroll transforms to instant or gentle opacity fades; `ScrollRevealText` renders all words at full opacity when reduced motion is enabled; marquee tickers pause smoothly under reduced motion.
5. **Touch Targets:** Minimum `44×44px` interactive hit area on all mobile buttons, accordion toggles, tab pills, slider handle, and client review avatar selectors.

---

## 10. Page-Level Layout Guidance (All 8 Templates / 12 Routes)

### 10.1 `/` — HomePage (Alternating Band Cadence)
1. **Hero (`#f8f7fa` outer margin framing dark `#1c1738` rounded `Hero Frame`):** Full-height slideshow (`min-h-[92vh]`), left display headline `"The art of great hair."` + lead + `"Book a chair"` (Rose) & `"Explore services"` (Glass), bottom-right Glass Feature Card (`Skin fade and beard · 45 min, from ₦28,000`).
2. **Service Ticker (`#eeebf2` strip, `1px` top/bottom `#ddd8e6`):** Continuous horizontal marquee of core services with Rose asterisks.
3. **02 Studio Intro (`#f8f7fa`):** `SectionChip` -> full-width `ScrollRevealText` editorial statement -> split row (`4.9★ from 980+ Google reviews` + studio intro copy & CTA) -> 5-panel `ExpandingPanels` showcase.
4. **03 Services Menu (`#eeebf2`):** `SectionHeader` (`"One menu for every head of hair."`) -> 4 stacked `ServiceAccordion` categories (`01 Cuts` open by default, `02 Colour`, `03 Grooming`, `04 Care`).
5. **04 Why HAIRSense (`#30295d` Deep Brand Indigo band):** Sticky left intro (`"Four reasons people stay."`) + 4 `#3d3573` Reason Cards (`01/04`–`04/04`) with tags.
6. **05 Transformations (`#f8f7fa`):** `SectionHeader` (`"Real results, side by side."`) -> 4 case tabs -> split `BeforeAfterSlider` + Case Details panel with `"Book this look"` CTA.
7. **06 Meet the Stylists (`#eeebf2`):** `SectionHeader` (`"The hands behind every chair."`) -> staggered 2-column portrait grid (`Priya Shah`, `Jonah Kim`, `Ava Laurent`, `Marcus Reid`).
8. **07 Your Visit (`#30295d` Dark Indigo Pinned Stage):** Sticky left step progression (`Book`, `Consult`, `Create`, `Care` with vertical progress rail & duration badges) + right crossfading editorial step imagery.
9. **08 Client Reviews (`#f8f7fa`):** Split Quote Column (large quote + author + service) & Client Avatar Selector (`4.9★`), followed by subtle `ReviewTicker`.
10. **09 Lookbook (`#eeebf2`):** Centered/split header (`"Fresh from the chair."`) + full-bleed `CurvedArchive` 3D curved photo carousel + `"Book your look"` CTA.
11. **10 FAQ (`#f8f7fa`):** 2-column split — left sticky heading (`"Questions, answered."` + `"Call the studio"`), right 6 accordion items.
12. **11 Booking (`#eeebf2`):** Split Dark Indigo `Info Panel` (with `Lagos | Abuja | Ilorin` switcher) + White `Form Panel`.

### 10.2 `/about` — AboutPage
- `01 PageHero` (`"A studio built for every head of hair."`) -> `02 Our Story` (`#f8f7fa`: `ScrollRevealText` + 2-column founder portrait & two-paragraph story + pull-quote) -> `03 What We Stand For` (`#30295d` dark band: 4 numbered promise cards `01–04`) -> `04 Studio Gallery` (`#f8f7fa`: `"Designed to slow you down."` asymmetric 3-photo editorial grid) -> `05 Team` (`#eeebf2`: `StylistsGridSection`).

### 10.3 `/services` — ServicesPage
- `01 PageHero` (`"Every service, priced fairly."`) -> `02 Service Menu` (`#eeebf2`: `ServicesMenuSection` with all 4 categories in `₦`) -> `03 Add-ons` (`#f8f7fa`: `"Make it a little extra."` clean 5-item card grid in `₦`) -> `04 FAQ` (`#eeebf2`) -> `05 Booking` (`#f8f7fa`).

### 10.4 `/stylists` — StylistsPage
- `01 PageHero` (`"The team behind every chair."`) -> `02 All Stylists` (`#f8f7fa`: 2×2 editorial portrait grid linking to `/stylists/:slug`) -> `03 Client Reviews` (`#eeebf2`) -> `04 Booking` (`#f8f7fa`).

### 10.5 `/stylists/:slug` — StylistDetailPage (4 Routes)
- `01 PageHero` (Stylist portrait + `Name` + `Role` + `"Book with {Name}"` CTA) -> `02 Profile` (`#f8f7fa`: 2-column split — left editorial bio, right `#eeebf2` Details Card listing Role, Specialty, Experience, Branches, and Instagram link) -> `03 Recent Work` (`#eeebf2`: `"Fresh from their chair."` 3-column `aspect-[4/5]` photo gallery) -> `04 More Stylists` (`#f8f7fa`: 3-column grid of remaining stylists) -> `05 Booking` (`#eeebf2`: stylist automatically pre-selected).

### 10.6 `/contact` — ContactPage
- `01 PageHero` (`"Come and sit in our chair."`) -> `02 Booking` (`#f8f7fa`: `BookingSection` with live `Lagos | Abuja | Ilorin` switcher) -> `03 Visit Our Studios` (`#eeebf2`: 3 equal cards for **Lagos (Lekki Phase 1)**, **Abuja (Wuse II)**, and **Ilorin (GRA)** showing address, hours, phone link, and `"Open in Maps"` link).

### 10.7 `/privacy` & `/terms` — Legal Pages
- Compact Light Editorial `Header Frame` (`#eeebf2`, `padding: 140px 0 64px` with `SectionChip`, `type-display` H1, and `"Last updated"` meta) -> Single-column prose container (`#f8f7fa`, `max-w-[660px]`, numbered `h2` headings + comfortable `1.65` line height) -> Subtle `"Questions?"` card linking to `/contact`.

### 10.8 `/404` & `*` — NotFoundPage
- Framed full-height dark `PageHero` (`"This chair is empty."`, muted explanation, `"Back to home"` primary Rose button + `"Explore services"` glass button) above global Footer.
