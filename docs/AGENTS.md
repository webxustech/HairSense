# AI Coding Agent Rules & Engineering Guidelines: HAIRSENSE

**Document Status:** Binding Agent Rulebook  
**Sources of Truth (Read Before Every Task):**
1. `docs/PRD.md` — Product scope, Nigerian branches (`Lagos`, `Abuja`, `Ilorin`), `₦` pricing, user journeys, and MVP exclusions.
2. `docs/DESIGN.md` — 14-token color ladder (`#30295d`, `#ed2e59`, `#c82148`, `#f58da5`), `General Sans` type scale, spacing, motion curves, and WCAG 2.1 AA contrast rules.
3. `docs/ARCHITECTURE.md` — Tech stack, strict one-way layer boundaries, folder structure, data flow, error handling, and security boundaries.

---

## 0. Mandatory Pre-Flight Protocol (Non-Negotiable)

Before editing or creating **any** file, the coding agent **MUST**:
1. **Read Relevant Docs First:** Verify the task aligns with `PRD.md`, `DESIGN.md`, and `ARCHITECTURE.md`. Do not invent features listed as Out of Scope in `PRD.md §10.2` (no backend APIs, databases, payments, auth, or CMS in MVP).
2. **Inspect Existing Code Before Changing It:** Always read the target file(s), sibling components, and shared tokens/utilities before modifying anything. Never guess prop signatures, token names, or file paths.
3. **Scope Discipline (Zero Unrelated Changes):** Modify only files directly required for the active task. Do not reformat unrelated files, rename stable exports, or perform unsolicited refactors.
4. **No Unnecessary Rewrites:** Extend or patch existing components cleanly instead of rewriting working files from scratch.
5. **Never Expose Secrets or Persist PII:** Never commit `.env` files, API keys, tokens, or credentials. Never store client booking details (`Name`, `Phone`, `Notes`) in `localStorage`, `sessionStorage`, cookies, or URL query parameters.

---

## 1. Code Quality & Naming Conventions

### 1.1 General Code Quality
- Prefer small, single-responsibility, declarative React 19 functional components and pure TypeScript helper functions.
- Keep components readable and focused (split sub-parts when a component exceeds ~220 lines or mixes distinct concerns).
- No dead code, commented-out blocks, unused imports, or leftover `console.log` statements.
- Never use `dangerouslySetInnerHTML`, `eval`, or unescaped string interpolation into HTML.
- Use Tailwind CSS v4 utility classes and `--hs-*` semantic tokens from `src/styles/index.css`. Avoid arbitrary one-off hex colors (`bg-[#...]`) or magic pixel values when a semantic token or design scale value exists in `DESIGN.md`.

### 1.2 Strict Contrast & Styling Discipline
- Follow `DESIGN.md §2.1` contrast rules strictly:
  - Never render `#ed2e59` text smaller than `24px` on light surfaces (`#f8f7fa` / `#eeebf2`); always use `--hs-rose-dark` (`#c82148`, `5.22:1` AA).
  - On dark indigo surfaces (`#30295d` / `#1c1738`), use `--hs-rose-soft` (`#f58da5`) for small accent text — never `#ed2e59`.
- Never add decorative SaaS drop shadows or neon glows to content cards; preserve Scissor's editorial `1px` hairlines and flat tonal alternation.

### 1.3 Naming Rules
- **React Components & Files:** `PascalCase.tsx` matching the primary exported component name (e.g., `BeforeAfterSlider.tsx`, `BookingSection.tsx`, `StylistDetailPage.tsx`).
- **Hooks:** `camelCase.ts` prefixed with `use` (e.g., `useDocumentTitle.ts`).
- **Utilities, Data & Types:** `camelCase.ts` (e.g., `motion.ts`, `validation.ts`, `bookingAdapter.ts`, `services.ts`, `domain.ts`).
- **Constants & Static Collections:** `UPPER_SNAKE_CASE` for exported immutable data/config constants (e.g., `BRANCHES`, `SERVICE_CATEGORIES`, `STYLISTS`, `EASE_OUT_EXPO`).
- **Types & Interfaces:** `PascalCase`, descriptive domain nouns (e.g., `Branch`, `ServiceCategory`, `BookingRequest`, `BookingFieldErrors`). Never prefix interfaces with `I` (`IBranch` is forbidden).
- **CSS Custom Properties:** Always prefixed with `--hs-` (e.g., `--hs-indigo`, `--hs-rose`, `--hs-surface-alt`, `--hs-radius-md`).
- **Boolean Props & Variables:** Prefix with `is`, `has`, `should`, or `can` (e.g., `isOpen`, `isFlagship`, `hasError`).

---

## 2. Project & Folder Structure

Agents **MUST** place every file strictly according to `ARCHITECTURE.md §5` and obey its one-way import hierarchy:

| Directory | Purpose | Allowed Imports |
| :--- | :--- | :--- |
| `src/types/` | Pure TypeScript domain contracts (`domain.ts`) | Nothing (zero internal imports) |
| `src/data/` | Typed static copy, `₦` services, branches, stylists, FAQs | `src/types/` only |
| `src/lib/` | Pure helpers (`motion.ts`, `validation.ts`, `bookingAdapter.ts`, hooks) | `src/types/`, `src/data/` |
| `src/components/ui/` | Domain-agnostic reusable primitives (`Button`, `SectionChip`, `MediaFrame`, `PageHero`, `BranchSwitcher`) | `src/lib/`, `src/types/` |
| `src/components/motion/` | Reusable Scissor animation primitives (`ScrollRevealText`, `BeforeAfterSlider`, `CurvedArchive`, `ExpandingPanels`, `HeroSlideshow`, `MarqueeTicker`) | `src/lib/`, `src/types/`, `src/components/ui/` |
| `src/components/layout/` | Global chrome (`RootLayout`, `Navbar`, `Footer`, `LenisProvider`, `ErrorBoundary`) | `src/components/ui/`, `src/data/`, `src/lib/`, `src/types/` |
| `src/components/sections/` | Reusable page sections (`ServicesMenuSection`, `BookingSection`, etc.) | `src/components/ui/`, `src/components/motion/`, `src/data/`, `src/lib/`, `src/types/` |
| `src/pages/` | Thin route compositions for all 8 templates / 12 routes | `src/components/sections/`, `src/components/ui/`, `src/data/`, `src/lib/`, `src/types/` |
| `public/images/` | Local extracted Scissor `.webp`/`.png` photography organized by category | Referenced via root-relative `/images/...` paths |
| `scripts/` | Standalone dev-only tooling (`extract-assets.mjs`) — never imported by `src/` | Node built-ins only |

**Forbidden Violations:**
- Never import a `section` or `page` inside `src/components/ui/` or `src/components/motion/`.
- Never hardcode salon copy, Nigerian branch details, `₦` prices, or stylist metadata directly inside JSX components — always read from `src/data/`.
- Never place uncategorized files in `src/` root.

---

## 3. Component Reuse & Pattern Fidelity

- **Check Existing Primitives First:** Before creating a new button, eyebrow badge, section header, image wrapper, tag pill, or hero frame, inspect `src/components/ui/` and `src/components/motion/`.
- **Single Source of Visual Primitives:**
  - All images MUST render through `MediaFrame` (enforcing aspect ratio, lazy loading vs. `priority`, branded loading surface, and `onError` fallback).
  - All numbered eyebrows (`[01] Service menu`) MUST use `SectionChip`.
  - All primary/secondary buttons MUST use `Button` variants (`primary`, `indigo`, `light`, `glass`, `outline`) — never hand-style ad-hoc `<button>` classes across pages.
  - All inner-page heroes (`/about`, `/services`, `/stylists`, `/stylists/:slug`, `/contact`, `/404`) MUST reuse `PageHero`.
  - All animation timings and springs MUST import from `src/lib/motion.ts` (`EASE_OUT_EXPO`, `EASE_CROSSFADE`, `SPRING_SNAPPY`, `SPRING_SMOOTH`, `SPRING_BOUNCE`).
- **Reuse Shared Sections Across Routes:** `ServicesMenuSection`, `StylistsGridSection`, `ClientReviewsSection`, `FaqSection`, and `BookingSection` are shared across Home and subpages; parameterize via clean props (e.g., `defaultStylistSlug`, `defaultOpenCategoryId`) rather than duplicating markup.

---

## 4. Dependency Management

- **Approved MVP Runtime Stack (Strictly 6 Packages):**
  1. `react` (`^19`)
  2. `react-dom` (`^19`)
  3. `react-router-dom`
  4. `motion`
  5. `lenis`
  6. `lucide-react`
- **Approved Dev Dependencies:** `vite`, `@vitejs/plugin-react`, `typescript`, `tailwindcss@^4`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`.
- **Zero Unapproved Additions:** Do **NOT** install Redux, Zustand, TanStack Query, Axios, React Hook Form, Zod, GSAP, Swiper, Embla, MUI, Chakra, Shadcn, or any backend/database SDK without explicit stakeholder approval and an update to `docs/ARCHITECTURE.md`.
- **Lockfile Integrity:** Always keep `package-lock.json` committed and synchronized when installing approved packages. Never manually edit `node_modules/`.

---

## 5. Type Safety

- TypeScript `strict: true` (plus `noUnusedLocals: true`, `noUnusedParameters: true`) MUST remain enabled in `tsconfig.json`.
- **Zero `any` Policy:** Never use `any`, `@ts-ignore`, or `@ts-nocheck`. If narrowing external browser/DOM events, use `unknown` + proper type guards or official React event types (`React.PointerEvent`, `React.FormEvent`, `React.KeyboardEvent`).
- **Typed Domain Unions:** Constrain known identifiers via literal unions (`BranchId = 'lagos' | 'abuja' | 'ilorin'`, `StylistSlug = 'priya-shah' | 'jonah-kim' | 'ava-laurent' | 'marcus-reid'`, `ButtonVariant`, `SectionChipTone`).
- **Compile Gate:** Every change MUST pass `npx tsc --noEmit` with `0` errors before completion.

---

## 6. Error Handling & Resilience

- **Never Fail Silently or Crash the Tree:**
  - Keep the top-level `ErrorBoundary` wrapping `<App />` with a branded HairSense recovery UI.
  - Validate dynamic route params (`/stylists/:slug`) and render `<NotFoundPage />` for unknown slugs — never assume `.find()` returns a defined object.
- **Allow-List URL Inputs:** Always parse `?service=`, `?stylist=`, and `?branch=` through `parseBookingParams()` in `src/lib/validation.ts` against known `src/data/*` IDs; silently ignore unrecognized values.
- **Accessible Form Validation:** Keep all booking form validation pure and centralized in `src/lib/validation.ts`. On validation failure, display inline `#c82148` errors linked via `aria-describedby`, set `aria-invalid="true"`, and focus the first invalid field.
- **Browser & Reduced-Motion Guards:** Always clean up `Lenis`, `ResizeObserver`, timers (`HeroSlideshow`), and window event listeners in `useEffect` return callbacks. Wrap the app in `<MotionConfig reducedMotion="user">` and bypass `Lenis` when `prefers-reduced-motion: reduce` is active.
- **External Link Safety:** Every external link (`target="_blank"`) MUST include `rel="noopener noreferrer"`.

---

## 7. Testing & Verification Requirements

Before declaring any implementation task complete, the coding agent **MUST** run and verify all applicable checks:

1. **Static Typecheck:** `npx tsc --noEmit` exits with code `0`.
2. **Production Build:** `npm run build` exits with code `0` with zero bundler or Tailwind CSS v4 errors.
3. **Asset Verification (when touching images or `scripts/extract-assets.mjs`):** Confirm every `/images/...` path referenced in `src/data/` exists in `public/images/` with non-zero bytes.
4. **Unit Checks for Pure Logic (when touching `src/lib/validation.ts` or `src/lib/bookingAdapter.ts`):** Verify required-field validation, past-date rejection, phone validation, and URL query allow-list filtering cover happy paths and edge cases.
5. **Interactive & Responsive Verification:** Verify across Desktop (`1440px`), Tablet (`960px`), and Mobile (`390px`):
   - Zero console errors, zero React hydration/key warnings, zero horizontal overflow.
   - All 12 routes render cleanly (`/`, `/about`, `/services`, `/stylists`, all 4 `/stylists/:slug`, `/contact`, `/privacy`, `/terms`, unknown path -> `/404`).
   - All interactive widgets function via both pointer and keyboard (`Navbar` drawer, `ExpandingPanels`, `ServiceAccordion`, `BeforeAfterSlider`, `YourVisitSection`, `ClientReviews`, `CurvedArchive`, `FaqSection`, `BranchSwitcher`, and Booking prefill + validation + confirmation state).

---

## 8. Documentation Maintenance

- **Keep Source-of-Truth Docs Accurate:**
  - If an approved product requirement changes (e.g., updated Nigerian branch addresses, `₦` pricing, or added routes), update `docs/PRD.md` in the same change.
  - If a visual token, contrast rule, breakpoint, or component variant changes, update `docs/DESIGN.md`.
  - If folder structure, dependencies, or integration adapters change (e.g., Phase 2 API wiring), update `docs/ARCHITECTURE.md`.
- **Self-Documenting Code Over Noisy Comments:** Write clear names and strict types; add brief comments only to explain non-obvious *why* decisions (e.g., parabolic curve math in `CurvedArchive`, WCAG `#c82148` contrast rationale, or `overflow-x: clip` required for `position: sticky`).
- **No Unrequested Speculative Docs:** Do not create extra markdown files in the project root or `docs/` unless explicitly requested by the user.
