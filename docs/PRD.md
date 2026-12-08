# Product Requirements Document (PRD): HAIRSENSE

**Document Status:** Approved — Ready for Implementation  
**Product Name:** HAIRSENSE (Luxury Unisex Hair Salon & Barbershop Web Template)  
**Target Market:** Nigeria (Multi-branch: Lagos, Abuja, Ilorin)  
**Design Reference:** `https://scissor.framer.website` (1:1 UI/UX, typography, spacing, and motion mirror)  
**Tech Stack:** Vite + React 19 + TypeScript + Tailwind CSS v4 + React Router + `motion` (Framer Motion) + `lenis`  
**Backend / Integrations:** None in MVP (Frontend UI Template only)

---

## Approved Decisions & Labeled Assumptions

> **How to use this section:** All 5 stakeholder decisions below have been explicitly approved (`[APPROVED]`). Reasonable defaults carried forward from our Q&A and reference audit remain labeled `[ASSUMPTION]`.

### Approved Stakeholder Decisions
1. **[APPROVED — Brand Hex Typo Confirmation]:** Final brand hex codes confirmed as **`#ed2e59`** (Rose) and **`#30295d`** (Indigo) — correcting `#6#ed2e59` and `##30295d` from the initial prompt.
2. **[APPROVED — Generic Nigerian Branch Metadata]:** Approved placeholder branch addresses, phone numbers, hours, and email proposed in Section 7 (`Lagos — Lekki Phase 1`, `Abuja — Wuse II`, `Ilorin — GRA`, `Tue–Sun, 9 am – 8 pm`, `hello@hairsense.ng`).
3. **[APPROVED — Naira (`₦`) Service Price Table]:** Approved luxury `₦` pricing mapped 1:1 from Scissor's 16 services and 5 add-ons (detailed in Section 7).
4. **[APPROVED — Local Asset Extraction]:** Approved downloading the exact reference photos from `https://scissor.framer.website` into `public/images/` during project setup for zero hotlink breakage and offline reliability. Note: Stakeholder is responsible for licensing/swapping reference template photos before commercial production launch.
5. **[APPROVED — Branch Selector Scope]:** Approved adding a lightweight **Branch Selector** (`Lagos` | `Abuja` | `Ilorin`) to the Booking Info Panel, Booking Form, and Contact page while preserving Scissor's exact visual layout.

### Labeled Assumptions
- **[ASSUMPTION — Frontend Template Only]:** "Do not integrate anything yet / No backend integration" means appointment requests and contact submissions run purely in client-side React state (validation + confirmation receipt UI), with no API, database, email delivery, SMS, or payment gateway.
- **[ASSUMPTION — English Copy & Unisex Positioning]:** Copy mirrors Scissor's gender-neutral, time-based pricing philosophy ("One menu for every head of hair — priced by time and service, never by gender"), localized to Nigeria (`Lagos, Abuja & Ilorin`, `₦` currency).
- **[ASSUMPTION — Exact Reference Stylists]:** Stylist profiles retain the exact four reference stylists (`Priya Shah`, `Jonah Kim`, `Ava Laurent`, `Marcus Reid`) with their exact roles, bios, experience, portraits, and recent-work photos per stakeholder instruction.
- **[ASSUMPTION — No User Accounts or Admin CMS]:** All visitors are anonymous public guests; content is managed via typed static TypeScript data files (`src/data/*.ts`) so future CMS/API integration can swap the data layer cleanly.
- **[ASSUMPTION — Modern Browser Support]:** Targets evergreen desktop and mobile browsers (Chrome, Safari, Firefox, Edge — latest 2 versions). Reduced-motion OS preferences (`prefers-reduced-motion`) gracefully disable heavy scroll/parallax transitions.

---

## 1. Problem, Value Proposition & Target Users

### 1.1 Problem Statement
Unisex luxury hair salons and barbershops in Nigeria (spanning barbershop fades/beard grooming and full salon cuts, colour, curls, and hair care) frequently rely on generic, cluttered websites or social-media-only booking flows that fail to communicate editorial craft, transparent gender-neutral pricing, real before/after results, and multi-branch availability.

### 1.2 Value Proposition
**HAIRSENSE** delivers a production-grade, luxury editorial React 19 + TypeScript + Tailwind CSS v4 frontend template that mirrors the high-craft layout, typography (`General Sans` + `Inter`), spacing, and Framer Motion / Lenis animation choreography of `https://scissor.framer.website`, re-themed to HAIRSense's signature **Indigo (`#30295d`) & Rose (`#ed2e59`)** identity and tailored for multi-branch Nigerian operations (**Lagos, Abuja, Ilorin**) with transparent **`₦` Naira** pricing.

### 1.3 Target Users
1. **Prospective Salon & Barbershop Clients (Primary End Users):** Style-conscious men, women, and parents in Lagos, Abuja, and Ilorin seeking precision cuts, skin fades, beard sculpting, balayage/colour, curl shaping, or scalp/keratin care who want to inspect real work, compare transparent `₦` pricing, choose a stylist, and submit a booking request in under 2 minutes.
2. **Returning Clients:** Existing HairSense clients who want to navigate directly to their preferred stylist's profile (`/stylists/:slug`), check opening hours or branch contact info (`/contact`), or jump straight to the booking request form.
3. **Salon Brand Owner / Engineering Team (Template Consumers):** Maintainers who need a clean, strongly typed React 19 + Tailwind CSS v4 codebase where brand copy, branch details, `₦` pricing, stylists, and future booking APIs can be updated in centralized data files without rewriting UI components.

---

## 2. Core User Journeys & User Stories

### Journey 1: Discover Brand & Explore Services (Homepage -> Services -> Booking Prefill)
- **US-01:** As a first-time visitor, I want to see HairSense's editorial hero slideshow, unisex positioning, and social proof (`4.9★`) immediately so I trust the studio's luxury standard.
- **US-02:** As a prospective client, I want to expand service categories (`Cuts`, `Colour`, `Grooming`, `Care`) to see descriptions, durations, and starting `₦` prices without gender-based price tiers.
- **US-03:** As a client who finds a service I want, I want clicking **"Book this service"** to navigate/scroll to the Booking section with that service pre-selected in the form.

### Journey 2: Evaluate Craft & Social Proof (Transformations, Lookbook & Reviews)
- **US-04:** As a prospective client, I want to switch between 4 transformation cases and drag a Before/After comparison slider so I can judge real results side by side.
- **US-05:** As a visual shopper, I want to browse the interactive Lookbook curved carousel and switch through client reviews so I feel confident booking.

### Journey 3: Choose a Stylist & Book a Specific Chair
- **US-06:** As a client looking for a specialist (e.g., skin fades vs. balayage), I want to browse all 4 stylists, open an individual profile (`/stylists/:slug`) to read their bio, experience, and recent work gallery, and click **"Book with {Stylist}"** to pre-select them in the booking form.

### Journey 4: Select a Nigerian Branch & Submit an Appointment Request (UI-Only)
- **US-07:** As a client in Lagos, Abuja, or Ilorin, I want to switch between branches in the Booking Info Panel or Contact page to see the exact address, phone number, hours, and Google Maps link for my city.
- **US-08:** As a client ready to book, I want to fill out the booking request form (`Name*`, `Phone*`, `Branch*`, `Preferred date*`, `Service*`, `Preferred stylist`, `Notes`), receive clear inline validation if required fields are missing, and see a clear confirmation summary card upon valid submission.

### Journey 5: Learn Studio Story, Policies & Handle Broken Links
- **US-09:** As a curious visitor, I want to read HairSense's origin story, founder quote, 4 promises, FAQs, Privacy Policy, and Terms of Service.
- **US-10:** As a visitor who hits an invalid URL, I want a branded 404 page (`"This chair is empty."`) with direct links back to Home and Services.

---

## 3. Features & Functional Requirements

### 3.1 Visual Design System & Branding
- **FR-01 (Color Token Mapping):** Implement the 14-token contrast ladder replacing Scissor's warm cream/espresso/bronze palette with HairSense's Indigo (`#30295d`), Deep Indigo (`#1c1738`), Elevated Indigo (`#3d3573`), Rose (`#ed2e59`), Deep Rose (`#c82148`), Soft Rose (`#f58da5`), Cool Off-White Canvas (`#f8f7fa`), Secondary Surface (`#eeebf2`), Hairline Border (`#ddd8e6`), Muted Ink (`#645d78`), Muted Light Ink (`#b8b1c7`), and frosted Glass overlays (`rgba(248,247,250,0.24)` / `0.12`).
- **FR-02 (Exact Typography):** Load `General Sans` (weights `400`, `500`, `700` + italics) and `Inter` fallback matching Scissor's exact desktop/tablet/mobile type scale:
  - Hero `h1`: `112px` / `72px` / `48px` (`w500`, `lh 1.0`, `ls -0.01em`)
  - Section `h2`: `50px` / `40px` / `34px` (`w500`, `lh 1.02`, `ls -0.04em`)
  - Scroll-Reveal Statement: `40–44px` / `30px` / `24px` (`w500`, `lh 1.12–1.18`, `ls -0.03em`)
  - Feature Subheading & `h3`: `36px`, `30px`, `24px` (`w500`)
  - Lead (`17px`, `lh 1.55`), Body (`16px`, `lh 1.6`), UI/CTA (`16px`, `w500`, `lh 1.0`), Meta (`14px`), Eyebrow Index Chip (`13px`, `w500`, `ls 0.02em`).
- **FR-03 (Exact Layout & Radii):** Enforce Scissor's container max-widths (`1320px` outer frame, `1224px` inner container), breakpoints (`>=1200px` desktop, `810–1199px` tablet, `<810px` mobile), section paddings (`140px 0`, `100px 0`, `80px 0`), and sharp editorial radii (`2px`, `4px`, `8px`, `12px`, `50%`).

### 3.2 Navigation & Global Chrome
- **FR-04 (Floating Glass Navbar):** Fixed/sticky top bar containing HairSense brand logo, navigation links (`About`, `Services`, `Stylists`, `Contact`), and primary `"Book a chair"` CTA button. Transitions smoothly from transparent-over-hero to frosted glass backdrop on scroll.
- **FR-05 (Responsive Mobile/Tablet Drawer):** Below `1200px`, collapses nav links into a `"Menu"` toggle that opens a full-screen animated overlay drawer with route links, branch quick info, and `"Book a chair"` CTA; closes automatically on route navigation or `Escape`.
- **FR-06 (Global Footer):** Closing CTA banner (`"Ready for your next cut?"` + `"Book a chair"`), divider, 4-column layout (`About`, `Explore`, `Visit` summarizing Lagos/Abuja/Ilorin branches, `Contact`), copyright (`© 2026 HairSense Hair Studio. All rights reserved.`), and legal links (`Privacy`, `Terms`).

### 3.3 Core Interactive & Motion Modules (Exact Scissor Parity)
- **FR-07 (Smooth Scrolling):** `Lenis` smooth inertia scrolling across all routes, automatically resetting scroll position to top on page navigation and supporting smooth scrolling to `#booking` / `#services` hash anchors.
- **FR-08 (Hero Slideshow & Glass Featured Card):** Auto-advancing multi-photo hero background using `[0.65, 0, 0.35, 1]` crossfade + subtle linear Ken Burns zoom, paired with bottom-right glass `FeatureCard` (`"Most booked this week · Skin fade and beard · 45 min, from ₦28,000"`).
- **FR-09 (Infinite Marquee Tickers):** Seamless infinite horizontal `ServiceTicker` (below Hero) and `ReviewTicker` (inside Client Reviews) separated by rose asterisk divider icons.
- **FR-10 (Scroll-Linked Word Reveal):** `ScrollRevealText` animating words progressively from `opacity: 0.16` to `1.0` across viewport progress `["start 85%", "end 40%"]`, highlighting designated keywords in `#ed2e59`.
- **FR-11 (Expanding Specialty Panels):** 5 horizontal editorial panels (`Skin fade`, `Curls`, `Balayage`, `Beard`, `Long layers`) expanding smoothly (`0.7s`, `[0.16, 1, 0.3, 1]`) on click/hover (responsive stacked/touch-friendly layout on mobile).
- **FR-12 (Expandable Service Menu Accordion):** 4 numbered categories (`01 Cuts`, `02 Colour`, `03 Grooming`, `04 Care`) with category tags, animated `+`/`×` toggle, spring reveal (`stiffness: 500, damping: 60`), category image, 4 service rows each (name, description, `from ₦...`, duration), and `"Book this service"` prefill action.
- **FR-13 (Before/After Transformations Slider):** 4 selectable case tabs (`Skin fade and beard`, `Brunette to soft blonde`, `Curl reshape`, `From overgrown to sharp`) paired with a pointer/touch/keyboard draggable before-after comparison slider (`stiffness: 160, damping: 32, mass: 0.6`), case metadata (`Service`, `Time in chair`, `Stylist`), and `"Book this look"` prefill action.
- **FR-14 (Pinned "Your Visit" 4-Step Stage):** Desktop sticky viewport stage (`Book -> Consult -> Create -> Care`) driven by scroll progress markers (`0..4`) with animated progress indicator and crossfading step photos; degrades cleanly to stacked step cards on `<810px` mobile.
- **FR-15 (Interactive Client Reviews Switcher):** Clickable client avatar selector switching the featured testimonial quote, author, and service label with animated crossfade, paired with `4.9★` proof and review ticker.
- **FR-16 (Curved Archive Lookbook Carousel):** 3D arched horizontal lookbook (`320×440px` cards, parabolic `curve: 9` vertical arc and subtle rotation) supporting pointer drag, button controls, and subtle tick ruler.
- **FR-17 (FAQ Accordion):** 6 expandable studio questions with smooth spring expand/collapse (single or multi-open cleanly supported; first item open by default matching Scissor).
- **FR-18 (Branch-Aware Booking Form — UI Only):**
  - Left Dark Indigo (`#30295d`) **Info Panel** with branch tabs (`Lagos` | `Abuja` | `Ilorin`) dynamically updating displayed address, phone (`tel:`), email (`mailto:`), and hours.
  - Right Light **Form Panel** with fields: `Name*`, `Phone*`, `Branch*` (synced with Info Panel), `Preferred date*`, `Service*` (all 16 services + add-ons), `Preferred stylist` (`No preference` + 4 stylists), `Anything we should know?` (optional notes).
  - Supports pre-selection via URL query params or component state (`?service=...&stylist=...`).
  - Client-side validation for required fields + phone/date sanity; valid submit transitions to an interactive confirmation summary card with a `"Submit another request"` reset action. Zero network/API calls.

---

## 4. Non-Functional Requirements

- **NFR-01 (Performance):**
  - Hero primary image preloaded/eager-loaded (`fetchPriority="high"`); below-the-fold gallery, lookbook, and accordion images use `loading="lazy"` and explicit dimensions/aspect ratios to prevent layout shift (`CLS < 0.05`).
  - Animations run exclusively on GPU-composited properties (`transform`, `opacity`, `clip-path`) targeting `60fps`.
- **NFR-02 (Accessibility — WCAG 2.1 AA Baseline):**
  - Text contrast ratios meet `>= 4.5:1` for body text and `>= 3:1` for large headings (`#30295d` on `#f8f7fa`/`#eeebf2`, `#f8f7fa` on `#30295d`, `#ffffff` on `#ed2e59` large CTA labels / darkened rose where needed for small text).
  - Full keyboard accessibility for Navbar/Drawer, Service & FAQ accordions (`aria-expanded`), Transformation tabs (`role="tablist"`), Before/After slider (Left/Right arrow keys + `role="slider"`), Review switcher, and Booking form (`<label>` associations + `aria-invalid`).
  - Respect `prefers-reduced-motion: reduce` via Motion's `<MotionConfig reducedMotion="user">` and disabling Lenis smooth-scroll override when reduced motion is requested.
- **NFR-03 (Responsiveness):** Pixel-faithful layouts across Desktop (`1440px` / `>=1200px`), Tablet (`810px–1199px`), and Mobile (`390px` / `<810px`) with zero unintended horizontal overflow (`overflow-x: clip` where sticky elements are used).
- **NFR-04 (Code Quality & Maintainability):**
  - Strict TypeScript (`strict: true`, zero `any` in data/component contracts), clean `npx tsc --noEmit` and `npm run build`.
  - Strict separation of concerns: static domain content in `src/data/`, motion primitives in `src/components/motion/`, reusable UI in `src/components/ui/`, sections in `src/components/sections/`, routes in `src/pages/`.
- **NFR-05 (SEO & Metadata):** Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), single `<h1>` per route, dynamic document `<title>` per route (e.g., `HAIRSENSE | Luxury Unisex Hair Salon in Nigeria`).

---

## 5. Pages / Screens (All 8 Templates / 12 Routes)

| # | Route | Page Template | Sections Included (Exact Scissor Mirror) |
| :--- | :--- | :--- | :--- |
| 1 | `/` | **HomePage** | `01 Hero` (Slideshow + Glass Feature Card), `Service Ticker`, `02 Studio Intro` (ScrollRevealText + 4.9★ Proof + Expanding Panels), `03 Services Menu`, `04 Why HAIRSense` (Dark Indigo, 4 Reason Cards), `05 Transformations` (4 Tabs + Before/After Slider), `06 Meet the Stylists` (Staggered 2-col Grid), `07 Your Visit` (Pinned 4-Step Stage), `08 Client Reviews` (Interactive Switcher + Ticker), `09 Lookbook` (Curved Archive), `10 FAQ`, `11 Booking` |
| 2 | `/about` | **AboutPage** | `01 Framed PageHero` ("A studio built for every head of hair."), `02 Our Story` (ScrollRevealText + Founder Portrait, Story & Quote), `03 Four Promises` (`01–04` values cards), `04 Studio Gallery` ("Designed to slow you down."), `05 Team` (Stylists Grid) |
| 3 | `/services` | **ServicesPage** | `01 Framed PageHero` ("Every service, priced fairly."), `02 Services Menu` (All 4 expandable categories in `₦`), `03 Add-ons` ("Make it a little extra." — 5 add-ons in `₦`), `04 FAQ`, `05 Booking` |
| 4 | `/stylists` | **StylistsPage** | `01 Framed PageHero` ("The team behind every chair."), `02 All Stylists` (4-card portrait grid), `03 Client Reviews`, `04 Booking` |
| 5–8 | `/stylists/:slug` | **StylistDetailPage** | 4 routes (`priya-shah`, `jonah-kim`, `ava-laurent`, `marcus-reid`): `01 Framed PageHero` (Portrait + Name + Role + Book CTA), `02 Profile` (Full Bio + Details Card: Role, Specialty, Experience, Branches, Instagram), `03 Recent Work` (3-photo gallery), `04 More Stylists` (other 3 team members), `05 Booking` (stylist pre-selected) |
| 9 | `/contact` | **ContactPage** | `01 Framed PageHero` ("Come and sit in our chair."), `02 Booking` (Branch-aware Info Panel + Form), `03 Visit Our Studios` (3 branch cards for Lagos, Abuja & Ilorin with addresses, hours, phone & map links) |
| 10 | `/privacy` | **PrivacyPage** | `Header Frame` (Chip + Title + Last Updated) + 7 numbered privacy sections localized to HairSense Nigeria + `"Questions?"` CTA card |
| 11 | `/terms` | **TermsPage** | `Header Frame` (Chip + Title + Last Updated) + 9 numbered terms sections (bookings, cancellations, `₦` pricing, patch tests, etc.) + `"Questions?"` CTA card |
| 12 | `/404` & `*` | **NotFoundPage** | Framed Hero (`"This chair is empty."`) + Return Home & Explore Services CTAs |

---

## 6. Roles & Permissions

Because this MVP is a **public frontend template with zero backend integration**, there is no authentication, login flow, or role-based access control:

| Role | Access Scope | Permitted Actions |
| :--- | :--- | :--- |
| **Public Visitor (Anonymous)** | All 12 public routes | Browse all pages, interact with sliders/accordions/carousels/branch switcher, pre-fill and submit UI-only booking requests (local state only). |
| **Admin / Staff / Customer Account** | **Out of Scope (MVP)** | No dashboards, authentication, or CRUD portals in MVP. |

---

## 7. Data Requirements

All data lives in strongly typed TypeScript modules under `src/data/` (no database or persistence layer in MVP).

### 7.1 `Branch` (`src/data/brand.ts`) — `[APPROVED]` placeholder addresses
- `id`: `'lagos' | 'abuja' | 'ilorin'`
- `city`, `label`, `address`, `phone`, `phoneHref`, `hours`, `email`, `mapUrl`, `isFlagship`
- Default generic Nigerian branches:
  - **Lagos (Flagship):** `14 Admiralty Way, Lekki Phase 1, Lagos` · `+234 809 555 0147` · `Tue–Sun, 9 am – 8 pm`
  - **Abuja:** `28 Aminu Kano Crescent, Wuse II, Abuja` · `+234 809 555 0182` · `Tue–Sun, 9 am – 8 pm`
  - **Ilorin:** `12 Unity Road, GRA, Ilorin, Kwara State` · `+234 809 555 0194` · `Tue–Sun, 9 am – 8 pm`
  - **Email:** `hello@hairsense.ng`

### 7.2 `ServiceCategory`, `ServiceItem`, & `AddOnItem` (`src/data/services.ts`) — `[APPROVED]` `₦` prices
- **4 Categories, 16 Services:**
  - `01 Cuts` (`Fades`, `Crops`, `Long layers`):
    - Signature cut (`from ₦25,000` · `45 min`)
    - Skin fade (`from ₦15,000` · `40 min`)
    - Long cut and blow dry (`from ₦35,000` · `75 min`)
    - Kids cut (`from ₦12,000` · `30 min`)
  - `02 Colour` (`Balayage`, `Gloss`, `Grey blending`):
    - Full colour (`from ₦65,000` · `2 hrs`)
    - Balayage (`from ₦110,000` · `3 hrs`)
    - Grey blending (`from ₦35,000` · `1 hr`)
    - Gloss refresh (`from ₦28,000` · `40 min`)
  - `03 Grooming` (`Beard`, `Shave`, `Line up`):
    - Beard sculpt (`from ₦12,000` · `30 min`)
    - Hot towel shave (`from ₦18,000` · `40 min`)
    - Line up and tidy (`from ₦8,000` · `20 min`)
    - Cut and beard (`from ₦28,000` · `60 min`)
  - `04 Care` (`Gloss`, `Keratin`, `Scalp`):
    - Gloss treatment (`from ₦22,000` · `30 min`)
    - Keratin smoothing (`from ₦95,000` · `2.5 hrs`)
    - Scalp ritual (`from ₦28,000` · `40 min`)
    - Bond repair (`from ₦32,000` · `45 min`)
- **5 Add-ons (`/services`):** Scalp massage (`₦8,000`), Gloss top up (`₦12,000`), Beard oil finish (`₦5,000`), Brow tidy (`₦6,000`), Deep condition (`₦10,000`).

### 7.3 `Stylist` (`src/data/stylists.ts`)
- Exact 4 stylists from Scissor:
  1. `priya-shah` — **Priya Shah** (Senior stylist · Long layers and blow dries)
  2. `jonah-kim` — **Jonah Kim** (Barber and stylist · Textured crops and curls · 7 years)
  3. `ava-laurent` — **Ava Laurent** (Colour director · Balayage and lived in colour · 11 years)
  4. `marcus-reid` — **Marcus Reid** (Senior barber · Skin fades and beard sculpts · 12 years)
- Fields: `slug`, `name`, `role`, `specialty`, `experience`, `shortIntro`, `fullBio`, `portrait`, `recentWork: string[3]`, `branches`, `instagramUrl`.

### 7.4 Editorial & Proof Collections (`src/data/home.ts`, `src/data/pages.ts`)
- `HeroSlide[]`, `ExpandingPanel[]` (5 items), `ReasonCard[]` (4 items), `TransformationCase[]` (4 cases with `beforeImage`, `afterImage`, `title`, `description`, `service`, `duration`, `stylistName`), `VisitStep[]` (4 steps: `Book`, `Consult`, `Create`, `Care`), `ClientReview[]` + `ReviewTickerItem[]`, `LookbookItem[]`, `FaqItem[]` (6 items), `LegalSection[]` (Privacy & Terms).

### 7.5 Local Media Assets (`public/images/*`)
- Every unique `.webp`/`.png` photograph extracted from all 12 pages of `https://scissor.framer.website` stored locally in categorized folders and referenced by relative `/images/...` paths.

---

## 8. Integrations

- **MVP Integrations:** **None.** Strictly zero backend APIs, databases, booking engines (Fresha/Square/Calendly), payment gateways (Paystack/Flutterwave), analytics, or email/SMS providers.
- **External Static Links Only:**
  - `tel:` links for Nigerian branch phone numbers
  - `mailto:hello@hairsense.ng`
  - Standard Google Maps query links (`https://www.google.com/maps/search/?api=1&query=...`) for Lagos, Abuja, and Ilorin branches
  - Static Instagram profile link
  - Font CDN stylesheet (`General Sans` via Fontshare & `Inter` via Google Fonts)
- **Future Integration Readiness (Non-Over-Engineered):** Booking form submit handler is isolated behind a clean `onSubmit(payload: BookingRequest)` callback so a future phase can wire an API/webhook without touching form UI or validation.

---

## 9. Loading, Empty & Error States

| Area | Loading State | Empty / Fallback State | Error State |
| :--- | :--- | :--- | :--- |
| **Fonts & Initial Paint** | `font-display: swap` with clean `sans-serif` fallback metrics to avoid invisible text (FOIT). | N/A | Falls back cleanly to `Inter` / system sans-serif if Fontshare CDN is unreachable. |
| **Images (Hero, Portraits, Before/After, Lookbook)** | Subtle branded tinted surface placeholder (`#eeebf2` on light, `#3d3573` on dark) with locked aspect ratio until image decodes. | N/A (all data static & pre-verified). | `onError` fallback displays a clean branded Indigo/Rose placeholder frame with alt text — never broken browser icons. |
| **Booking Form** | Brief simulated UI processing state (`~350ms` button disabled + subtle label transition `"Sending request..."`) before rendering the confirmation card. | Default unselected dropdowns (`"Choose a service"`, `"No preference"` for stylist, default branch `"Lagos"`). | Inline field-level validation messages + summary banner (`"Please fill in the required fields"`) in `#ed2e59` if `Name`, `Phone`, `Branch`, `Preferred date`, or `Service` are missing/invalid (e.g., past date). |
| **Stylist Detail Route (`/stylists/:slug`)** | Instant synchronous resolution from static data. | Unknown `:slug` cleanly renders `NotFoundPage` (404). | Handled via catch-all `*` route. |
| **JavaScript Disabled / Reduced Motion** | `<noscript>` notice inside booking form (matching Scissor's `"Enable JavaScript to submit this form."`). | Reduced-motion users see final static opacity/positions immediately (`ScrollRevealText` renders full opacity without scroll gating). | No runtime crash on missing `ResizeObserver` / `IntersectionObserver`. |

---

## 10. MVP Scope, Out-of-Scope Items & Success Criteria

### 10.1 In Scope (MVP)
- Complete Vite + React 19 + TypeScript + Tailwind CSS v4 project scaffold in `/Applications/MAMP/htdocs/HairSense`.
- 1:1 visual, typographic, spacing, responsive, and motion parity with `https://scissor.framer.website` across all **8 page templates (12 routes)**.
- Full brand re-theming to **HAIRSENSE** (`#30295d` Indigo + `#ed2e59` Rose on `#f8f7fa` / `#eeebf2` cool off-white surfaces).
- Nigeria localization: **Lagos, Abuja, and Ilorin** branches + **`₦` Naira** pricing across all mirrored Scissor services and add-ons.
- Exact 4 Scissor stylists and extracted Scissor photography stored locally in `public/images/`.
- Pure frontend interactive Booking & Contact UI with branch switcher, service/stylist prefill, validation, and confirmation receipt state.

### 10.2 Out of Scope (Explicitly Excluded from MVP)
- Backend server, database, REST/GraphQL APIs, or serverless functions.
- Live appointment calendar availability, slot locking, email/SMS/WhatsApp confirmations, or CRM syncing.
- Online payments, deposits, gift card checkout, or e-commerce store (Paystack/Flutterwave/Stripe).
- User authentication, client accounts, stylist portals, or headless CMS / admin dashboard.
- Blog/editorial articles, multi-language switcher, or dark/light theme toggle (site uses Scissor's intentional alternating light/dark luxury design).

### 10.3 Success Criteria (Definition of Done)
1. **Build & Type Safety:** `npx tsc --noEmit` and `npm run build` complete with `0` errors and `0` warnings.
2. **Route Completeness:** All 12 routes (`/`, `/about`, `/services`, `/stylists`, 4 `/stylists/:slug` pages, `/contact`, `/privacy`, `/terms`, `/404` & wildcard `*`) render without console errors.
3. **Visual & Brand Fidelity:** `#30295d` and `#ed2e59` tokens, `General Sans` typography, spacing, and section rhythm match Scissor's luxury aesthetic across `1440px`, `960px`, and `390px` viewports with zero horizontal overflow.
4. **Asset Integrity:** 100% of extracted Scissor photos exist in `public/images/` and render with zero broken images (`naturalWidth > 0`).
5. **Interactive Parity:** Hero slideshow, infinite tickers, `ScrollRevealText`, `ExpandingPanels`, `ServiceAccordion`, `BeforeAfterSlider` (all 4 cases), `PinnedVisitStage`, `ClientReviews` switcher, `CurvedArchive` lookbook, `FAQ` accordion, Branch switcher (`Lagos`/`Abuja`/`Ilorin`), and Booking form prefill + validation + confirmation state all function smoothly with zero backend calls.
