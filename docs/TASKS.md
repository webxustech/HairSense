# Implementation Roadmap & Task Checklist: HAIRSENSE

**Status:** MVP Built & Verified (Phases 1–5 Complete)  
**Approved Stakeholder Decisions (from `docs/PRD.md`):**
- [x] Brand colors confirmed: `#30295d` (Indigo) + `#ed2e59` (Rose) on `#f8f7fa` / `#eeebf2` cool off-white surfaces (`#c82148` for small rose text on light; `#f58da5` on dark)
- [x] Nigeria branch metadata approved: Lagos (Lekki Phase 1), Abuja (Wuse II), Ilorin (GRA), `Tue–Sun, 9 am – 8 pm`, `hello@hairsense.ng`
- [x] `₦` Naira pricing approved across all 16 mirrored services and 5 add-ons
- [x] Local extraction of exact Scissor photography into `public/images/` approved
- [x] Lightweight Branch Selector (`Lagos | Abuja | Ilorin`) in Booking & Contact approved

**Binding Specs:** `docs/PRD.md` · `docs/DESIGN.md` · `docs/ARCHITECTURE.md` · `docs/AGENTS.md`

---

## Phase 1 — Project Scaffold, Design Tokens & Local Asset Pipeline

**Goal:** Establish a clean, zero-error Vite + React 19 + TypeScript + Tailwind CSS v4 foundation with exact design tokens and 100% locally verified Scissor photography.

- [ ] **T1.1 Initialize Project & Dependencies**
  - Create `package.json`, `vite.config.ts`, `tsconfig.json` (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`).
  - Install strictly the 6 approved runtime packages (`react`, `react-dom`, `react-router-dom`, `motion`, `lenis`, `lucide-react`) and approved dev packages (`vite`, `@vitejs/plugin-react`, `typescript`, `tailwindcss@^4`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`).
- [ ] **T1.2 HTML Shell, Fonts & Favicon**
  - Create `index.html` loading `General Sans` (Fontshare: 400, 500, 700 + italics) and `Inter` (Google Fonts: 400, 500) with `font-display: swap`, semantic metadata, and `public/favicon.svg`.
- [ ] **T1.3 Design System Tokens & Base CSS (`src/styles/index.css`)**
  - Define Tailwind v4 `@import "tailwindcss";` and `@theme` mapping all 14+ `--hs-*` color tokens, `General Sans` font stack, exact responsive typography utility classes (`112px` -> `13px`), sharp radii (`2px`, `4px`, `8px`, `12px`), `tabular-nums`, focus-visible rings, and Lenis CSS rules.
- [ ] **T1.4 Reference Media Extraction (`scripts/extract-assets.mjs` -> `public/images/*`)**
  - Write standalone Node dev script to parse all 12 Scissor pages (`https://scissor.framer.website/*`) and download every unique `.webp`/`.png` asset into categorized folders under `public/images/` (`hero/`, `panels/`, `services/`, `transformations/`, `stylists/`, `work/`, `visit/`, `reviews/`, `lookbook/`, `pages/`).
  - Run script and verify every downloaded file exists with non-zero bytes and zero failed fetches.
- [ ] **Phase 1 Gate:** `npx tsc --noEmit` passes, `npm run build` succeeds, and all extracted assets in `public/images/` are verified.

---

## Phase 2 — Domain Types, Data Layer, Pure Helpers & Shared UI / Motion Primitives

**Goal:** Implement the entire strongly typed static data layer, pure utilities, global chrome, and every reusable UI & Framer Motion primitive without duplicating styles or logic.

- [ ] **T2.1 Domain Types (`src/types/domain.ts`)**
  - Define strict interfaces and literal unions (`BranchId`, `Branch`, `ServiceCategory`, `ServiceItem`, `AddOnItem`, `StylistSlug`, `Stylist`, `TransformationCase`, `VisitStep`, `ClientReview`, `LookbookItem`, `FaqItem`, `BookingRequest`, `BookingFieldErrors`, `BookingConfirmation`).
- [ ] **T2.2 Static Data Modules (`src/data/`)**
  - `brand.ts`: Brand metadata, 3 Nigerian branches (Lagos, Abuja, Ilorin), nav links, footer columns.
  - `services.ts`: 4 categories (`01 Cuts`, `02 Colour`, `03 Grooming`, `04 Care` — 16 services) + 5 add-ons priced in `₦`, mapped to verified local `/images/services/...` paths.
  - `stylists.ts`: Exact 4 stylists (`priya-shah`, `jonah-kim`, `ava-laurent`, `marcus-reid`) with bios, roles, specialties, experience, portraits, and 3 recent-work photos each.
  - `home.ts`: Hero slides, service ticker, 5 expanding panels, 4 Why HAIRSense cards, 4 before/after transformations, 4 Your Visit steps, client reviews + ticker, lookbook archive photos, and 6 FAQs.
  - `pages.ts`: About story/founder quote/4 promises/studio gallery, Privacy Policy (7 sections), Terms of Service (9 sections), and 404 copy localized to HairSense Nigeria.
- [ ] **T2.3 Pure Utilities & Adapters (`src/lib/`)**
  - `motion.ts`: Export `EASE_OUT_EXPO = [0.16, 1, 0.3, 1]`, `EASE_CROSSFADE = [0.65, 0, 0.35, 1]`, `SPRING_SNAPPY`, `SPRING_SMOOTH`, `SPRING_BOUNCE`, and viewport reveal presets.
  - `validation.ts`: Pure `validateBookingRequest()` (required fields, Nigerian/international phone check, `date >= today`) and `parseBookingParams()` allow-list sanitizer for `?service=`, `?stylist=`, `?branch=`.
  - `bookingAdapter.ts`: UI-only `submitBookingRequest()` returning a formatted confirmation summary after `~350ms` (Phase 2 API seam).
  - `useDocumentTitle.ts`: Updates `document.title` and meta description per route.
- [ ] **T2.4 Reusable UI Primitives (`src/components/ui/`)**
  - Build `Logo.tsx`, `Button.tsx` (`primary`, `indigo`, `light`, `glass`, `outline`), `SectionChip.tsx`, `SectionHeader.tsx`, `PageHero.tsx`, `TagPill.tsx`, `StylistCard.tsx`, `MediaFrame.tsx` (aspect-locked + branded loading tint + `onError` fallback), and `BranchSwitcher.tsx`.
- [ ] **T2.5 Signature Scissor Motion Primitives (`src/components/motion/`)**
  - Build `HeroSlideshow.tsx` (crossfade + Ken Burns zoom), `MarqueeTicker.tsx` (infinite seamless loop + rose asterisk dividers + reduced-motion pause), `ScrollRevealText.tsx` (`opacity: 0.16 -> 1` over `["start 85%", "end 40%"]` + `#ed2e59` highlight words), `ExpandingPanels.tsx` (5-panel horizontal accordion), `BeforeAfterSlider.tsx` (pointer/touch/keyboard accessible comparison slider), and `CurvedArchive.tsx` (3D parabolic lookbook carousel with `curve: 9`, drag/button stepping, and tick ruler).
- [ ] **T2.6 Global Layout Shell (`src/components/layout/`)**
  - Build `ErrorBoundary.tsx`, `LenisProvider.tsx` (smooth scroll + route scroll-to-top + `#hash` anchor scroll + reduced-motion bypass), `Navbar.tsx` (floating glass transition + mobile/tablet Deep Indigo overlay drawer with focus trap & `Escape` close), `Footer.tsx` (closing CTA + 4 columns + legal row), and `RootLayout.tsx` (skip link + Navbar + `<main>` + Footer).
- [ ] **Phase 2 Gate:** `npx tsc --noEmit` passes with zero errors; all import paths obey `AGENTS.md §2` one-way layer boundaries.

---

## Phase 3 — Domain Sections & Complete HomePage (`/`)

**Goal:** Build all 9 reusable domain sections and assemble the complete 12-section editorial HomePage mirroring `https://scissor.framer.website/`.

- [ ] **T3.1 Core Interactive Sections (`src/components/sections/`)**
  - `ServicesMenuSection.tsx`: 4 expandable categories (`01 Cuts` open by default), animated `+`/`×`, tags, photo, `₦` pricing rows, and `"Book this service"` prefill links.
  - `WhyHairSenseSection.tsx`: Full-width `#30295d` Indigo band with sticky left intro + 4 `#3d3573` reason cards (`01/04`–`04/04`).
  - `TransformationsSection.tsx`: 4 accessible case tabs + `BeforeAfterSlider` + case metadata sidebar + `"Book this look"` prefill CTA.
  - `StylistsGridSection.tsx`: Staggered 2-column desktop portrait grid (balanced on tablet, 1-col mobile) linking to `/stylists/:slug`.
  - `YourVisitSection.tsx`: Desktop sticky viewport pinned 4-step scroll stage (`Book -> Consult -> Create -> Care`) with vertical progress rail & crossfading photos; clean stacked cards below `1024px`.
  - `ClientReviewsSection.tsx`: Interactive client avatar selector + animated quote transition + `4.9★` proof + bottom `ReviewTicker`.
  - `LookbookSection.tsx`: `"Fresh from the chair."` header + `CurvedArchive` carousel + `"Book your look"` CTA.
  - `FaqSection.tsx`: Sticky left heading + 6 spring-animated accordion items.
  - `BookingSection.tsx`: Split dark Indigo Info Panel (synced `BranchSwitcher`: Lagos / Abuja / Ilorin) + White Form Panel with URL prefill, inline `#c82148` validation, `<noscript>` notice, and animated confirmation receipt card (zero backend calls).
- [ ] **T3.2 HomePage & App Entry (`src/pages/HomePage.tsx`, `src/App.tsx`, `src/main.tsx`)**
  - Compose all 12 sections on `/` in exact alternating tonal cadence (`Hero` -> `ServiceTicker` -> `StudioIntro` -> `ServicesMenu` -> `WhyHairSense` -> `Transformations` -> `Stylists` -> `YourVisit` -> `ClientReviews` -> `Lookbook` -> `Faq` -> `Booking`).
  - Wire `App.tsx` with `ErrorBoundary`, `MotionConfig reducedMotion="user"`, `LenisProvider`, and `BrowserRouter`.
- [ ] **Phase 3 Gate:** `npx tsc --noEmit` and `npm run build` pass cleanly; HomePage verified locally via dev server.

---

## Phase 4 — All 7 Secondary Page Templates (11 Additional Routes)

**Goal:** Deliver 100% route parity with Scissor's sitemap using lazy-loaded secondary pages and shared section components.

- [ ] **T4.1 AboutPage (`/about`)**
  - `PageHero` -> `Our Story` (`ScrollRevealText` + founder portrait, narrative & pull-quote) -> `Four Promises` (`01–04` dark indigo cards) -> `Designed to slow you down` (studio gallery) -> `StylistsGridSection`.
- [ ] **T4.2 ServicesPage (`/services`)**
  - `PageHero` -> `ServicesMenuSection` -> `Add-ons` (`"Make it a little extra."` 5-card `₦` grid) -> `FaqSection` -> `BookingSection`.
- [ ] **T4.3 StylistsPage (`/stylists`)**
  - `PageHero` -> `All Stylists` 2×2 grid -> `ClientReviewsSection` -> `BookingSection`.
- [ ] **T4.4 StylistDetailPage (`/stylists/:slug` — 4 Routes)**
  - Resolve `priya-shah`, `jonah-kim`, `ava-laurent`, `marcus-reid` (render `<NotFoundPage />` on unknown slug).
  - `PageHero` (portrait + name + role + `"Book with {Name}"` CTA) -> `Profile` (full bio + details card) -> `Recent Work` (3-photo gallery) -> `More Stylists` (remaining 3 stylists) -> `BookingSection` (auto-preselecting stylist).
- [ ] **T4.5 ContactPage (`/contact`)**
  - `PageHero` -> `BookingSection` -> `Visit Our Studios` (3 branch cards for **Lagos**, **Abuja**, and **Ilorin** with addresses, hours, `tel:` links, and Google Maps links).
- [ ] **T4.6 Legal Pages (`/privacy` & `/terms`)**
  - Light editorial `Header Frame` + `max-w-[660px]` readable legal prose (7 privacy sections / 9 terms sections localized to HairSense Nigeria) + `"Questions?"` CTA card.
- [ ] **T4.7 NotFoundPage (`/404` & `*`)**
  - Framed dark hero (`"This chair is empty."`) + `"Back to home"` and `"Explore services"` CTAs.
- [ ] **T4.8 Lazy Route Wiring (`src/App.tsx`)**
  - Register all 12 routes with `React.lazy` + `<Suspense>` for secondary pages.
- [ ] **Phase 4 Gate:** `npx tsc --noEmit` and `npm run build` pass with zero errors/warnings.

---

## Phase 5 — Final Verification, Accessibility & Release QA

**Goal:** Prove every PRD success criterion (`PRD.md §10.3`) and `AGENTS.md §7` verification gate passes before handoff.

- [ ] **T5.1 Automated Build, Type, Security & Asset Audits**
  - Run `npx tsc --noEmit` (0 errors) and `npm run build` (0 warnings/errors).
  - Verify every `/images/...` path referenced in `src/data/` resolves to a non-zero local file in `public/images/`.
  - Verify pure logic in `src/lib/validation.ts` (required fields, invalid/past dates, phone validation, URL allow-list filtering).
  - Confirm zero `dangerouslySetInnerHTML`, zero `localStorage` PII writes, `rel="noopener noreferrer"` on all external links, and zero unexpected dependencies.
- [ ] **T5.2 Visual, Interactive & Responsive Verification**
  - Verify all 12 routes across **Desktop (`1440px`)**, **Tablet (`960px`)**, and **Mobile (`390px`)** with zero console errors and zero horizontal overflow.
  - Test every interactive widget via pointer & keyboard: Hero slideshow, tickers, `ScrollRevealText`, `ExpandingPanels`, `ServiceAccordion`, `BeforeAfterSlider` (all 4 tabs), `YourVisit` pinned stages, `ClientReviews` switcher, `CurvedArchive` lookbook, `FAQ`, `BranchSwitcher`, and Booking prefill + validation + confirmation receipt.
- [ ] **T5.3 Accessibility & Reduced-Motion Spot Check**
  - Verify skip link, single `<h1>` per route, WCAG contrast (`#c82148` small rose text on light, `#f58da5` on dark), visible focus rings, and `prefers-reduced-motion` behavior.
- [ ] **T5.4 Walkthrough Summary**
  - Document completed build, verification outputs, and instructions to run locally (`npm run dev` / `npm run build`).
