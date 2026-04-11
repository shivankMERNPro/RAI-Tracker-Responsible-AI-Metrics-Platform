@AGENTS.md

<!-- BEGIN:project-agent-rules -->
# RAIT Tracker — Developer Agent Guidelines

This project is a **Responsible AI Metrics Tracking platform** built with Next.js 15 (App Router), Tailwind CSS v4, TypeScript, and Framer Motion.

## Stack Constraints

- **Next.js 15 App Router** — use `'use client'` where hooks or browser APIs are required. Server components are the default.
- **Tailwind CSS v4** — `@custom-variant` and `@theme` are used in `globals.css`. Do NOT replace with Tailwind v3 patterns.
- **State management** — Global state lives in React Context hooks under `src/hooks/`. Do NOT introduce Redux or Zustand.
- **No new external dependencies** without necessity — Framer Motion (`framer-motion`) and Lucide (`lucide-react`) are already available.

## Project Architecture

```
src/
├── app/(dashboard)/   # All dashboard routes — alerts, metrics, reports, settings
├── components/
│   ├── layout/        # Sidebar, Header — touch sparingly, shared across all routes
│   ├── metrics/       # Metric-specific components (wizard steps, cards, indicators)
│   └── ui/            # Primitive components (Button, Card, Badge, Label, Input)
├── hooks/
│   ├── useMetrics.tsx  # Central metrics context + search query
│   ├── useProfile.tsx  # User profile persisted to localStorage
│   └── useLocalStorage.tsx
├── lib/
│   ├── mockData.ts    # Seed data — replace with real API calls in production
│   └── utils.ts       # formatDate, cn() helper
└── types/
    └── metric.ts      # Core Metric type definition — single source of truth
```

## Key Conventions

1. **All new routes** must be placed under `src/app/(dashboard)/` to inherit the sidebar/header layout.
2. **New shared state** belongs in `src/hooks/` as a React Context, not local component state.
3. **Types** — always extend `src/types/metric.ts` for metric-related shapes, never use `any` in new code.
4. **Theme** — dark mode is controlled via `document.documentElement.classList` (`dark` class). Do not introduce `next-themes`.
5. **localStorage keys** — namespace all keys as `rait-*` (e.g., `rait-metrics`, `rait-user-profile`, `rait-density`).
6. **No `defaultValue` on form inputs** — always use controlled `value` + `onChange` pattern.
7. **Checkbox peer styling** — custom checkboxes must use the sibling pattern: `input.peer` → `div` (visual) → `svg` (check) as direct siblings inside a `relative` container.

## Current Settings Tabs

Settings page (`/settings`) has **3 tabs only**: Profile, Appearance, Notifications.  
Security & Access and API Keys tabs have been **intentionally removed** — do not re-add.

## Display Density

Applied via `document.documentElement.dataset.density = 'compact' | 'comfortable'` on save, persisted to `localStorage` under key `rait-density`. CSS overrides live in `globals.css`.

## Known Lint Warnings (Safe to Ignore)

- `Unknown at rule @custom-variant` — Tailwind v4 syntax, not supported by IDE CSS linter, works at runtime.
- `Unknown at rule @theme` — same as above.
<!-- END:project-agent-rules -->
