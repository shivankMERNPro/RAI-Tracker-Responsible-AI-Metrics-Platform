# AI_LOG.md — AI-Assisted Development Log

**Project:** RAIT Tracker – Responsible AI Metrics Configuration Platform  
**Developer:** Shivank Singh  
**Submission Note:** This log documents every AI interaction during development, what was accepted, what was rejected, and what required manual correction or architectural redesign.

---

## Philosophy

AI tools were used as a **high-velocity scaffolding layer**, not as an autonomous author. Every generated block was reviewed against three criteria before merge:
1. Does it follow the project's architectural patterns?
2. Is it type-safe and free of implicit `any`?
3. Does it produce correct runtime behaviour — not just correct-looking code?

Roughly 30–40% of AI-generated code required non-trivial modification before acceptance.

---

## Tool Used

**Primary:** Antigravity (Google DeepMind Advanced Agentic Coding Assistant)  
**Supplementary review:** Manual code inspection, browser DevTools, TypeScript compiler feedback

---

## Interaction Log

---

### 1. Project Bootstrap & Initial Architecture

**Used AI for:** Generating the base Next.js 15 App Router structure, folder layout, and initial TypeScript type definitions (`src/types/metric.ts`).

**What was accepted:** The overall folder structure (`app/(dashboard)/`, `components/`, `hooks/`, `lib/`) and the `Metric` type shape.

**What I changed:**
- Reorganised the `alertConfig` nested type to be a flat, explicit interface rather than the AI-generated inline `Record<string, any>`.
- Enforced strict `MetricCategory` and `MetricStatus` union literals instead of `string` types.
- Moved all global providers to `src/app/layout.tsx` — AI initially placed them in the dashboard layout causing hydration scope issues.

---

### 2. MetricWizard (4-Step Creation Flow)

**Used AI for:** Generating the wizard step shell (`WizardStep1–4`), progress stepper UI, and the floating action footer.

**What was accepted:** Visual structure of the stepper dash bar, step rendering logic, and the `handleNext/handleBack` pattern.

**What I changed:**
- AI generated `defaultValue` on all form inputs — **replaced entirely** with controlled `value + onChange` pattern to ensure form state consistency and enable pre-population during metric editing.
- Step validation was missing for Step 2 (threshold fields) — wrote full validation logic manually including edge cases like `threshold.min === ''` vs `0`.
- `WizardStep4` (Review screen) was generated as a static mockup — rewired to read live `data` prop and render real metric field values.

---

### 3. Alert Conditions Checkboxes (WizardStep3)

**Used AI for:** Generating the custom styled checkbox UI using Tailwind `peer` selectors.

**What AI generated:** A structure with the `peer` input as `sr-only` and the SVG nested **inside** the styled div.

**Critical bug identified and fixed:**  
Tailwind's `peer-checked:` CSS selector (`input:checked ~ .sibling`) only resolves against **direct siblings**. The AI-generated nesting of the SVG inside the styled div broke the peer chain — checkboxes rendered but clicking had no visual effect.

**Fix:** Restructured all three elements (input, visual div, SVG) as direct siblings inside a `relative` container, switching from `sr-only` to `opacity-0 absolute inset-0` so the input remained physically interactive.

```
Before (broken):    After (correct):
div.relative        div.relative.w-5.h-5
  input.peer.sr-only  input.peer.opacity-0   ← sibling 1
  div                 div (visual)           ← sibling 2
    svg ❌ not sibling  svg (checkmark)      ← sibling 3
```

---

### 4. Global Search with Debounce

**Used AI for:** Wiring debounced search into the `Header` component and `MetricsProvider` context.

**What was accepted:** The `useEffect` + `clearTimeout` debounce pattern and the `searchQuery` context shape.

**What I changed:**
- AI placed `searchQuery` in component-local state in `Header` only — **moved to `MetricsProvider` context** so both the Metrics Library page and Global Reports page could filter from a single source of truth without prop drilling.
- Added `useMemo` to all filter functions consuming `searchQuery` — AI had used inline `.filter()` in JSX which re-ran on every render.

---

### 5. User Profile System (`useProfile` Hook)

**Used AI for:** Generating the initial `ProfileContext`, `localStorage` persistence pattern, and avatar file input.

**What was accepted:** The `FileReader` → base64 data URL pipeline for avatar storage and the `initials` derivation logic.

**What I changed:**
- AI generated a single monolithic `useProfile` hook file with an embedded default profile object. **Separated into**: explicit `UserProfile` interface, `DEFAULT_PROFILE` constant, and named `STORAGE_KEY` — following single-responsibility convention.
- The avatar upload had no file size validation — added 1MB guard with a user-facing alert.
- AI wrapped `ProfileProvider` inside `MetricsProvider` — **inverted** the nesting so `ProfileProvider` is outermost (profile data is app-level, metrics data is feature-level).
- Settings form used a single shared `draft` state object. AI's initial `useEffect` dependency array was `[profile]` causing infinite re-renders — corrected to `[profile.name]` to only sync on actual name changes.

---

### 6. Right-Side Filter Drawer (Reports Page)

**Used AI for:** Generating the slide-in drawer overlay using Tailwind animation classes.

**What was accepted:** The `fixed inset-0 z-50` overlay architecture and backdrop blur.

**What I changed:**
- AI initially placed the filter panel inline (expanding the page height) — **redesigned entirely** as a fixed overlay drawer that doesn't affect page layout.
- The "Show X Results" button in the drawer footer was connected to a static count — **corrected to use `filteredMetrics.length`** which reactively reflects the live checkbox state.
- Added `animate-in slide-in-from-right duration-300` for entry animation and ensured the drawer closes on backdrop click.

---

### 7. ThresholdIndicator — Edge Case Fixes

**Used AI for:** Generating the initial progress bar and min/target marker layout.

**Critical bugs identified:**
- When `target === min` (e.g., both = 100), the scale denominator was `target * 1.5 = 150`, making `min / 150 = 66%` — but the bar showed 0% creating a confusing visual gap.
- The min marker label used `calc(X% - 20px)` which overflowed the container at extreme values.
- `.toFixed(2)` was applied to all numbers, showing `100.00` for integer values.

**Fixes applied manually:**
- Scale max changed to `target * 1.4` with a `target > 0` zero-division guard.
- Min marker clamped between `2%` and `95%` using `Math.min(Math.max(...))`.
- Smart `fmt()` formatter: integers render without decimals, floats render to 2dp.

---

### 8. Success Toast Popup (MetricWizard)

**Used AI for:** Generating the animated `motion.div` popup with Framer Motion.

**What was accepted:** The `AnimatePresence` + spring animation exit pattern and the progress bar depletion animation.

**What I changed:**
- AI removed the `Metric` import when adding the popup imports — **caught via TypeScript compiler errors** and restored immediately.
- AI routed directly with `router.push('/')` inside `handleSubmit` — replaced with a **deferred redirect** (3500ms display window + 400ms exit animation buffer) so the popup has time to animate out before navigation.
- The metric name shown in the popup was hardcoded as `data.name` which could be `undefined` on edge cases — added `|| 'Metric'` fallback.

---

### 9. Display Density Feature

**Used AI for:** Generating the `data-density` attribute mechanism and localStorage persistence.

**What was accepted:** The `document.documentElement.dataset.density` pattern and CSS override structure.

**What I changed:**
- AI generated a `useEffect` with `[profile]` as dependency — changed to `[]` (mount-only) since density is independent of profile state.
- CSS selectors used `.p-6 { padding: 1rem }` without `!important` — Tailwind's utility classes have higher specificity in production builds. Added `!important` to all density overrides.
- TypeScript type for `density` was inferred as `string` — explicitly typed as `'comfortable' | 'compact'` union.

---

### 10. Mute All (Alerts Module)

**Used AI for:** Generating the `isMuted` toggle state and `displayAlerts` derived array.

**What was accepted:** The amber button state styling and the context-aware empty state messaging.

**What I changed:**
- AI's empty state rendered different JSX trees for muted vs normal — **unified into a single conditional render path** using ternary expressions inside unchanged JSX to avoid component unmounting/remounting.
- The stats cards (Total Alerts, Critical Escalations) still referenced `activeAlerts` after the mute — **corrected all three cards** to reference `displayAlerts` so the numbers zero-out consistently when muted.

---

## Summary Assessment

| Area | AI Contribution | Manual Correction Required |
|---|---|---|
| Visual UI scaffolding | High | Low |
| State management architecture | Medium | High |
| CSS peer selector logic | Generated (broken) | Complete structural fix |
| Type safety | Low | Significant |
| Edge case handling | Minimal | Extensive |### 11. Mobile-First Responsive Overhaul (Reports & Metrics)

**Used AI for:** Generating responsive grid classes (`md:`, `lg:`) and the mobile hamburger/sliding sidebar drawer.

**What was accepted:** The initial `framer-motion` drawer transition logic and basics of the `md:grid-cols-2` column switching.

**What I changed:**
- **Fixed Layout Architecture**: AI generated a scrollable body on mobile which caused page headers to disappear. **Redesigned the entire root layout** to use a viewport-locked container (`h-screen overflow-hidden`) with independent scroll areas for the Sidebar and Main Content, providing a "native app" feel.
- **Sticky Actions Footer**: In the Metric Wizard, the action buttons (Next/Back) were floating in the middle of long forms on mobile. **Manually implemented a fixed bottom footer** with dynamic sidebar-aware offsets (`lg:left-64`) to ensure buttons are always accessible but don't overlap the sidebar on desktop.
- **Hover Tooltips (Accessibility & Hydration)**: AI generated tooltips using `div` inside `p` tags which caused React hydration errors. **Corrected HTML semantics** while adding `AnimatePresence` for smooth interaction. Added `role="tooltip"` for screen reader compatibility.
- **Filter Experience**: AI provided a simple toggle. **Implemented a sliding drawer with backdrop logic** and "Apply Filters" locking to improve UX on small touch targets.

---

## Summary Assessment

| Area | AI Contribution | Manual Correction Required |
|---|---|---|
| Visual UI scaffolding | High | Low |
| State management architecture | Medium | High |
| CSS peer selector logic | Generated (broken) | Complete structural fix |
| Type safety | Low | Significant |
| Edge case handling | Minimal | Extensive |
| Performance (useMemo, debounce) | Partial | Dependency array fixes |
| Bug detection | None | All critical bugs found manually |
| Mobile Layout Consistency | High | Medium (Fixed positioning edge cases) |

**Total AI-generated code accepted as-is:** ~55%  
**Modified before acceptance:** ~35%  
**Rejected and rewritten from scratch:** ~10%
