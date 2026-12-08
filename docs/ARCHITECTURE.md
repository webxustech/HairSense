# System Architecture Specification: HAIRSENSE

**Document Status:** Production Architecture Spec (Synced with `docs/PRD.md` & `docs/DESIGN.md`)  
**Product:** HAIRSENSE — Luxury Unisex Hair Salon & Barbershop Web Template (Nigeria: Lagos, Abuja, Ilorin)  
**Architecture Style:** Static Client-Side Single Page Application (SPA) — Zero Backend in MVP  
**Deployment Model:** Static asset bundle (`dist/`) portable to any CDN/static host (Vercel, Netlify, Cloudflare Pages, Nginx/Apache/MAMP)

---

## 1. Architectural Principles

1. **Simplest Reliable Architecture:** Because MVP has zero backend integrations, authentication, or database requirements (`PRD.md §8, §10.2`), the application is built as a pure static **Vite + React 19 + TypeScript** SPA. No SSR server, no microservices, no container orchestration, and no external state-management framework.
2. **Data-Driven, Swappable Boundaries:** All domain content (branches, `₦` services, stylists, transformations, reviews, FAQs, legal copy) lives in typed static modules (`src/data/`), and booking submission is isolated behind a single typed callback/adapter boundary so Phase 2 API or CMS integration requires zero UI rewrites.
3. **Minimal Dependency Footprint:** Only 6 runtime packages (`react`, `react-dom`, `react-router-dom`, `motion`, `lenis`, `lucide-react`) — chosen specifically to achieve 1:1 fidelity with `https://scissor.framer.website` without bloat.
4. **Strict Separation of MVP vs. Future Scale:** MVP delivers an airtight, fast, accessible frontend template; future backend/booking/payment capabilities are explicitly isolated in Section 7 so we never over-engineer today.

---

## 2. Tech Stack & Reasoning

### 2.1 Core Runtime Dependencies (MVP)

| Layer | Technology | Reasoning |
| :--- | :--- | :--- |
| **Build Tool & Dev Server** | **Vite 6** | Sub-second HMR, native ES modules, optimal Rollup production bundling, zero SSR server overhead. |
| **UI Framework** | **React 19** | Requested by stakeholder; modern concurrent rendering, clean ref-as-prop ergonomics, zero legacy wrappers. |
| **Language** | **TypeScript 5 (`strict: true`)** | Enforces data integrity across branches, `₦` pricing, stylist slugs, and booking payloads at compile time. |
| **Styling** | **Tailwind CSS v4 (`@tailwindcss/vite`)** | CSS-first `@theme` block maps 1:1 to `--hs-*` tokens from `DESIGN.md`; eliminates JS config bloat and ships minimal purged CSS. |
| **Routing** | **React Router v7 (`react-router-dom`)** | Declarative client routing across all 8 page templates / 12 routes, wildcard `*` 404 fallback, and URL query-param booking prefill (`?service=&stylist=&branch=`). |
| **Motion & Scroll Physics** | **`motion` (Framer Motion)** | Required for exact parity with Scissor's Framer animations (`useScroll`, `useTransform`, `AnimatePresence`, spring accordions, `MotionConfig reducedMotion="user"`). |
| **Smooth Scrolling** | **`lenis`** | Exact smooth inertia scroll engine used on Scissor; lightweight and cleanly disabled when `prefers-reduced-motion: reduce` is active. |
| **Icons** | **`lucide-react`** | Tree-shakeable crisp stroke icons (`ArrowUpRight`, `Plus`, `Menu`, `X`, `Star`, `ChevronLeft/Right`, `Check`) — only imported icons enter the bundle. |

### 2.2 Explicitly Excluded Dependencies (Avoiding Over-Engineering)

| Excluded Tool | Why It Is Not Used in MVP |
| :--- | :--- |
| **Next.js / Remix / Astro** | Unnecessary server/hydration complexity for a static template with zero backend APIs. |
| **Redux / Zustand / Jotai** | App state is minimal (active branch, open accordion index, booking prefill, form state) — native React state + URL params + a tiny context handle it cleanly. |
| **TanStack Query / Axios** | Zero remote API calls in MVP. |
| **React Hook Form / Zod** | A single 7-field UI-only booking form is cleaner, lighter, and easier to maintain with a ~45-line pure TypeScript validator (`src/lib/validation.ts`). |
| **Component Libraries (MUI/Chakra/Shadcn)** | Scissor's luxury editorial design relies on bespoke sharp-radius primitives (`SectionChip`, `PageHero`, `BeforeAfterSlider`, `CurvedArchive`); third-party UI kits fight custom editorial styling. |

---

## 3. Frontend Architecture

### 3.1 High-Level Component & Layer Diagram

```mermaid
flowchart TB
    subgraph Entry["Application Shell (src/App.tsx)"]
        EB["ErrorBoundary"]
        MC["MotionConfig (reducedMotion='user')"]
        LP["LenisProvider (Smooth Scroll + Route Reset)"]
        BR["BrowserRouter (React Router v7)"]
        EB --> MC --> LP --> BR
    end

    subgraph Chrome["RootLayout (src/components/layout/RootLayout.tsx)"]
        Nav["Navbar (Floating Glass + Mobile Drawer)"]
        Out["Suspense + Outlet (12 Routes)"]
        Foot["Footer (Closing CTA + 4 Columns + Legal)"]
    end

    BR --> Chrome

    subgraph Pages["Pages (src/pages/*)"]
        Home["HomePage (Eager — 12 Sections)"]
        Inner["Lazy Pages: About, Services, Stylists, StylistDetail, Contact, Privacy, Terms, NotFound"]
    end

    Out --> Pages

    subgraph Layers["Strict One-Way Dependency Layers"]
        Sec["Domain Sections (src/components/sections/*)"]
        Mot["Motion Primitives (src/components/motion/*)"]
        UI["Reusable UI (src/components/ui/*)"]
        Data["Static Data Layer (src/data/*) + Types (src/types/*)"]
    end

    Pages --> Sec
    Sec --> Mot
    Sec --> UI
    Sec --> Data
    Mot --> UI
```

### 3.2 Rendering & Code-Splitting Strategy
- **Eager Home Route (`/`):** `HomePage` and shared shell (`Navbar`, `Footer`, core UI/motion) load immediately for fast First Contentful Paint.
- **Lazy Secondary Routes:** `/about`, `/services`, `/stylists`, `/stylists/:slug`, `/contact`, `/privacy`, `/terms`, and `/404` are split with `React.lazy` wrapped in a lightweight `<Suspense>` fallback preserving page background color (`#f8f7fa`) to prevent white flashes.
- **Route Document Titles:** A tiny `useDocumentTitle(title, description)` hook updates `document.title` and meta description on every route change (`PRD.md NFR-05`).
- **Build-Time Media Pipeline (`scripts/extract-assets.mjs`):** A standalone Node dev script (never bundled into `dist/`) fetches all unique `.webp`/`.png` reference images from `https://scissor.framer.website` into `public/images/*` and verifies non-zero file sizes.

### 3.3 Strict Import Hierarchy Rules
To keep the codebase maintainable and prevent circular dependencies:
1. `src/types/` imports nothing.
2. `src/data/` imports only from `src/types/`.
3. `src/lib/` imports only from `src/types/` and `src/data/` (pure utilities, motion tokens, form validation).
4. `src/components/ui/` imports only from `src/lib/` and `src/types/` (zero domain section coupling).
5. `src/components/motion/` imports only from `src/lib/`, `src/types/`, and `src/components/ui/`.
6. `src/components/sections/` composes `ui/`, `motion/`, `data/`, and `lib/`.
7. `src/pages/` composes `sections/`, `ui/`, and `data/`.

---

## 4. Data Flow

### 4.1 Static Content Flow (Unidirectional)
All display content flows strictly top-down from `src/data/*.ts` into pages and sections:
- `brand.ts` -> `Navbar`, `Footer`, `BookingSection`, `ContactPage` (Branches: Lagos, Abuja, Ilorin)
- `services.ts` -> `ServicesMenuSection`, `ServicesPage` (Add-ons), `BookingSection` (Service dropdown)
- `stylists.ts` -> `StylistsGridSection`, `StylistsPage`, `StylistDetailPage`, `BookingSection` (Stylist dropdown)
- `home.ts` -> `HeroSlideshow`, `ServiceTicker`, `ExpandingPanels`, `WhyHairSenseSection`, `TransformationsSection`, `YourVisitSection`, `ClientReviewsSection`, `LookbookSection`, `FaqSection`
- `pages.ts` -> `AboutPage`, `PrivacyPage`, `TermsPage`, `NotFoundPage`

### 4.2 Interactive State & Booking Prefill Flow

```mermaid
sequenceDiagram
    actor User
    participant Trigger as Service / Transformation / Stylist CTA
    participant Router as React Router (?service&stylist&branch)
    participant Booking as BookingSection (Local Form State)
    participant Validator as validateBookingRequest()
    participant Adapter as submitBookingRequest() [UI-Only Adapter]

    User->>Trigger: Clicks "Book this service" or "Book with Priya Shah"
    Trigger->>Router: Navigate/scroll to #booking with query params
    Router->>Booking: Allow-list validates params against src/data/*
    Booking->>User: Pre-fills Branch/Service/Stylist + highlights select
    User->>Booking: Switches Branch (Lagos / Abuja / Ilorin) & fills form
    User->>Booking: Submits Request
    Booking->>Validator: Run pure TypeScript validation
    alt Invalid fields
        Validator-->>Booking: Field errors map
        Booking-->>User: Focus first error + inline #c82148 error text
    else Valid payload
        Validator-->>Booking: Valid BookingRequest
        Booking->>Adapter: Simulated ~350ms UI transition (no network call)
        Adapter-->>Booking: Confirmation summary object
        Booking-->>User: Render Confirmation Receipt Card (volatile memory only)
    end
```

### 4.3 State Ownership Matrix

| State | Owner | Persistence |
| :--- | :--- | :--- |
| Active Route & Prefill Params (`?service=&stylist=&branch=`) | React Router URL | Browser URL history |
| Selected Branch (`lagos` \| `abuja` \| `ilorin`) | `BookingSection` local state (two-way synced between Info Panel & Form Select) | In-memory only |
| Open Service Category / FAQ Item / Active Transformation Tab / Active Review / Active Expanding Panel | Respective Section Component local `useState` | In-memory only |
| Mobile Drawer Open/Closed | `Navbar` local `useState` (auto-resets on `location.pathname` change) | In-memory only |
| Booking Form Draft & Confirmation Receipt | `BookingSection` local `useState` | Volatile memory only (never written to `localStorage`) |

---

## 5. Folder Structure

```text
/Applications/MAMP/htdocs/HairSense
├── docs/
│   ├── PRD.md                       # Product source of truth
│   ├── DESIGN.md                    # Visual design system & UX spec
│   └── ARCHITECTURE.md              # Engineering architecture spec (this file)
├── public/
│   ├── favicon.svg                  # HairSense shear monogram favicon
│   └── images/                      # Extracted local Scissor photography (zero hotlinks)
│       ├── hero/
│       ├── panels/
│       ├── services/
│       ├── transformations/
│       ├── stylists/
│       ├── work/
│       ├── visit/
│       ├── reviews/
│       ├── lookbook/
│       └── pages/
├── scripts/
│   └── extract-assets.mjs           # Dev-only asset extractor & verifier (not bundled)
├── src/
│   ├── main.tsx                     # React 19 createRoot entry
│   ├── App.tsx                      # ErrorBoundary + MotionConfig + LenisProvider + Routes
│   ├── styles/
│   │   └── index.css                # Tailwind v4 @import + @theme (--hs-* tokens) + typography classes
│   ├── types/
│   │   └── domain.ts                # All TypeScript interfaces (Branch, Service, Stylist, BookingRequest, etc.)
│   ├── data/
│   │   ├── brand.ts                 # Brand metadata, 3 Nigeria branches (Lagos/Abuja/Ilorin), nav & footer links
│   │   ├── services.ts              # 4 categories (16 services) + 5 add-ons in ₦
│   │   ├── stylists.ts              # Exact 4 stylists (Priya, Jonah, Ava, Marcus) + bios & galleries
│   │   ├── home.ts                  # Hero slides, ticker, panels, reasons, transformations, visit steps, reviews, lookbook, FAQs
│   │   └── pages.ts                 # About story/promises, Privacy policy, Terms of service, 404 copy
│   ├── lib/
│   │   ├── motion.ts                # EASE_OUT_EXPO, EASE_CROSSFADE, spring presets, shared reveal variants
│   │   ├── validation.ts            # Pure booking form validator + URL query allow-list sanitizer
│   │   ├── bookingAdapter.ts        # UI-only submission boundary (Phase 2 API swap point)
│   │   └── useDocumentTitle.ts      # Route title & meta updater hook
│   ├── components/
│   │   ├── layout/
│   │   │   ├── LenisProvider.tsx    # Smooth scroll lifecycle + hash scrolling + reduced-motion bypass
│   │   │   ├── Navbar.tsx           # Floating glass header + animated mobile/tablet drawer
│   │   │   ├── Footer.tsx           # Closing CTA + 4 columns + copyright/legal
│   │   │   ├── RootLayout.tsx       # Skip link + Navbar + <main><Outlet /></main> + Footer
│   │   │   └── ErrorBoundary.tsx    # Branded React error boundary fallback
│   │   ├── ui/
│   │   │   ├── Logo.tsx             # HairSense wordmark + minimalist shear mark (light/dark)
│   │   │   ├── Button.tsx           # primary, indigo, light, glass, outline variants
│   │   │   ├── SectionChip.tsx      # [01] Eyebrow numbered badge
│   │   │   ├── SectionHeader.tsx    # Standardized 2-col section header
│   │   │   ├── PageHero.tsx         # Framed inner-page photography hero
│   │   │   ├── TagPill.tsx          # Editorial 4px tag badge
│   │   │   ├── StylistCard.tsx      # 3:4 portrait card linking to /stylists/:slug
│   │   │   ├── MediaFrame.tsx       # Aspect-locked image frame with skeleton tint & onError fallback
│   │   │   └── BranchSwitcher.tsx   # Accessible Lagos | Abuja | Ilorin segmented control
│   │   ├── motion/
│   │   │   ├── ScrollRevealText.tsx # Word-by-word scroll opacity reveal with rose highlights
│   │   │   ├── MarqueeTicker.tsx    # Seamless infinite marquee with rose asterisks
│   │   │   ├── HeroSlideshow.tsx    # Crossfade + Ken Burns hero background
│   │   │   ├── ExpandingPanels.tsx  # 5-panel horizontal specialty accordion
│   │   │   ├── BeforeAfterSlider.tsx# Pointer/touch/keyboard comparison slider
│   │   │   └── CurvedArchive.tsx    # 3D parabolic curved lookbook carousel
│   │   └── sections/
│   │       ├── ServicesMenuSection.tsx
│   │       ├── WhyHairSenseSection.tsx
│   │       ├── TransformationsSection.tsx
│   │       ├── StylistsGridSection.tsx
│   │       ├── YourVisitSection.tsx
│   │       ├── ClientReviewsSection.tsx
│   │       ├── LookbookSection.tsx
│   │       ├── FaqSection.tsx
│   │       └── BookingSection.tsx
│   └── pages/
│       ├── HomePage.tsx             # /
│       ├── AboutPage.tsx            # /about
│       ├── ServicesPage.tsx         # /services
│       ├── StylistsPage.tsx         # /stylists
│       ├── StylistDetailPage.tsx    # /stylists/:slug
│       ├── ContactPage.tsx          # /contact
│       ├── PrivacyPage.tsx          # /privacy
│       ├── TermsPage.tsx            # /terms
│       └── NotFoundPage.tsx         # /404 & *
├── index.html                       # Fontshare (General Sans) + Google Fonts (Inter) + root mount
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 6. Error Handling Strategy

| Failure Class | Handling Mechanism | User Experience |
| :--- | :--- | :--- |
| **Unhandled React Render Crash** | Top-level `ErrorBoundary` wrapping `<App />` | Branded HairSense indigo/off-white recovery screen with `"Reload studio"` and `"Return home"` actions; logs error in dev console only. |
| **Unknown Route / Invalid Stylist Slug** | Catch-all `<Route path="*" element={<NotFoundPage />} />`; `StylistDetailPage` checks `STYLISTS.find(s => s.slug === slug)` and renders `<NotFoundPage />` if missing. | Branded 404 hero (`"This chair is empty."`) with Home & Services links. |
| **Broken or Slow Images** | Centralized `MediaFrame` component with `onError` state | Displays branded `#30295d`/`#eeebf2` monogram placeholder + alt text; never renders broken browser icons or layout shift. |
| **Invalid Booking Form Input** | Pure TypeScript `validateBookingRequest()` checking required fields (`name`, `phone`, `branchId`, `preferredDate`, `serviceId`), phone digit length (`>= 7`), and `preferredDate >= today`. | Inline `#c82148` messages linked via `aria-describedby`, `aria-invalid="true"`, top notice, and automatic focus on first invalid input. |
| **Malformed Prefill Query Params** | Allow-list check in `src/lib/validation.ts` (`parseBookingParams()`) against known `BRANCHES`, `SERVICES`, and `STYLISTS` IDs | Unknown or tampered `?service=` / `?stylist=` / `?branch=` values are silently ignored rather than injecting arbitrary text into form state. |
| **Browser API / Motion Edge Cases** | Guard `window.matchMedia`, `ResizeObserver`, and `Lenis` teardown inside `useEffect` cleanup | Zero runtime errors on resize, fast route changes, or reduced-motion browsers; `<noscript>` fallback inside form. |

---

## 7. Security Boundaries & MVP vs. Future Scalability

### 7.1 MVP Security Boundaries (Static Frontend Template)
1. **Zero Secrets & Zero Credentials:** No `.env` API keys, tokens, or database credentials exist in the client bundle.
2. **XSS Prevention by Construction:**
   - Strictly **no** `dangerouslySetInnerHTML`, `eval`, or dynamic HTML template injection anywhere in the codebase.
   - All text, user booking input (rendered in the confirmation summary card), and URL query parameters pass through React's default text escaping AND strict allow-list validation for IDs.
3. **Zero Client PII Persistence:** Client booking inputs (`Name`, `Phone`, `Notes`) live exclusively in volatile React component state and are never stored in `localStorage`, `sessionStorage`, cookies, or URL query strings.
4. **Safe External Links:** Every external link (`Instagram`, `Google Maps`) enforces `target="_blank" rel="noopener noreferrer"`. `tel:` and `mailto:` URIs are strictly sourced from typed static constants in `src/data/brand.ts`.
5. **Supply-Chain Hygiene:** Minimal 6-package runtime tree, committed `package-lock.json`, and `npm audit` verification prior to deployment.
6. **Recommended Production Static-Host Security Headers** *(applied at CDN/host layer such as Vercel/Netlify/Cloudflare when deployed)*:
   - `Content-Security-Policy`: `default-src 'self'; style-src 'self' 'unsafe-inline' https://api.fontshare.com https://fonts.googleapis.com; font-src 'self' https://cdn.fontshare.com https://fonts.gstatic.com; img-src 'self' data:; script-src 'self'; object-src 'none'; frame-ancestors 'none';`
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

### 7.2 MVP vs. Future Scalability Separation

| Concern | MVP (Current Build — Zero Backend) | Future Scalability (Phase 2+ — When Ready) |
| :--- | :--- | :--- |
| **Content & Pricing** | Typed static files (`src/data/*.ts`) | Swap `src/data/` reads for a Headless CMS (Sanity/Contentful) or REST endpoint; keep `src/types/domain.ts` contracts intact. |
| **Booking Submission** | `src/lib/bookingAdapter.ts` returns simulated local confirmation receipt | Replace adapter implementation with `POST /api/bookings` backed by serverless function + calendar engine (Fresha/Cal.com/custom DB). |
| **Notifications** | None | Backend triggers WhatsApp Business API / SMS / Email confirmation per branch (Lagos/Abuja/Ilorin). |
| **Payments & Deposits** | None | Add server-verified Paystack or Flutterwave checkout session + webhook signature verification (never trust client-side payment flags). |
| **Security & Compliance (Phase 2)** | Static client-side boundaries only | Add server-side schema validation, IP rate limiting, anti-bot protection (Cloudflare Turnstile), encrypted DB storage, and **Nigeria Data Protection Act (NDPA)** consent & retention controls. |
| **Multi-Branch Routing** | Shared pages + interactive Branch Switcher (`Lagos`/`Abuja`/`Ilorin`) | Optional branch-specific landing slugs (`/lagos`, `/abuja`, `/ilorin`) and branch-filtered stylist availability calendars. |
