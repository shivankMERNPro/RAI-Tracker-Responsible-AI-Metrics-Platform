<div align="center">
  <div style="padding: 1.5rem; background: rgba(79, 70, 229, 0.1); border-radius: 20px; display: inline-block; margin-bottom: 2rem; border: 1px solid rgba(79, 70, 229, 0.2);">
    <h1 style="margin: 0; font-size: 3rem; color: #4F46E5; font-weight: 900; letter-spacing: -2px;">🛡️ RAIT Tracker</h1>
  </div>
  <p style="font-size: 1.2rem; color: #666; font-weight: 500;">Enterprise Responsible AI Metrics Governance & Analytical Pipeline</p>
  
  <div style="margin: 1.5rem 0;">
    <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind-v4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Architecture-Clean-indigo?style=for-the-badge" alt="Clean Architecture" />
  </div>
</div>

---

## 🏗️ Architectural Philosophy & Deep Technical Insight

The **Responsible AI Tracker (RAIT)** is a production-grade orchestration layer designed for the comprehensive governance of AI/ML metrics. Unlike traditional dashboards, RAIT is architectured as a **Topological Data Consumer**, capable of visualizing complex mathematical constraints across large-scale model fleets with near-zero latency.

### 🧩 Core System Design Patterns

#### 1. State Orchestration (`useMetrics` Hook)
The platform utilizes a **Centralized Metric Store** built on React's Context API. Rather than shallow prop-drilling, the application uses a `dispatch`-orientated pattern where all transformations (filtering, searching, status updates) are computed at the provider level. 
- **Memoized Computing**: Search and category filtering use high-performance `useMemo` hooks to prevent recursive tree renders during keystrokes.
- **Persistence Sync**: Implements a hydration-safe `localStorage` synchronization layer that ensures user configurations (Search, Mute states, Added Metrics) persist across browser sessions.

#### 2. The Topological UI (Viewport Isolation)
To achieve a "Native App" feel, the layout implements a **Viewport Locked Architecture**.
- **Independent Scroll Zones**: The `Sidebar` and `MainContent` are isolated scroll containers. This prevents "whole-page shifting" and allows the sticky headers to remain perfectly anchored without triggering browser layout recalculations.
- **Glassmorphic Sticky Headers**: Engineered using CSS `backdrop-blur` and dynamic negative margins (`-mx-4`/`-mx-8`). This allows the header to "bleed" to the screen edges while maintaining the `max-w-7xl` content constraint.

#### 3. Domain-Specific Mathematical Rendering
The `ThresholdIndicator` is not a simple progress bar; it's a **Dynamic Scale Engine**.
- **Adaptive Normalization**: It automatically scales the visual range based on the `target` and `min` values. If a metric improves significantly beyond the target, the scale expands to `1.4x` the target value to keep the performance visualization contextually relevant.
- **Clamped Indicators**: Min/Target markers utilize a clamping algorithm to ensure labels never overlap or clip outside the container boundaries on narrow viewports.

---

## 🔒 Security & Governance (XSS Defense Deep-Dive)

Built for enterprise compliance, RAIT implements a **Zero-Trust Input Layer**:
*   **Centralized Sanitization Engine**: Located in `lib/security.ts`, the `sanitizeInput` function uses a multi-pass regex strategy to strip `<script>`, `on[event]`, and `javascript:` patterns at the source.
*   **Presence & Format Enforcement**: The `Settings` and `MetricWizard` modules utilize a strict validation gate. This ensures all identity and configuration data is not only safe from scripting but matches required business schemas (e.g., valid organizational email structures).
*   **Auditability**: Every violation log is rendered through a sanitized pipeline, ensuring that mathematical audit exports (CSV/PDF) are clean of injection artifacts.

---

## 📁 System Blueprint (In-Depth)

```text
src/
├── app/
│   ├── (dashboard)/        # State-persistent layout boundaries
│   │   ├── metrics/        # RESTful dynamic routing; preserves state via provider hydration
│   │   ├── reports/        # Analytical aggregations with BLOB-based JSON-to-CSV logic
│   │   └── alerts/         # Escalation protocols using derived array-mapping and mute-filters
├── components/
│   ├── layout/             # Master structural modules (Isolated Scroll Bars, Glass Headers)
│   ├── metrics/            # Complex analytical widgets (Wizards with Controlled State, Indicators)
│   └── ui/                 # Atomic 디자인 primitives; customized for a premium interaction model
├── lib/
│   ├── security.ts         # High-fidelity Sanitization & Regex Validation Registry
│   ├── mockData.ts         # Distributed simulation layer for ModelOps data
│   └── utils.ts            # Mathematical range normalization & temporal formatting
└── hooks/
    ├── useMetrics.tsx      # Central Registry Context (The Intelligence Layer)
    └── useProfile.tsx      # Identity Management with Base64 Avatar Persistence
```

---

## 🚀 DevOps & Build Optimization
- **Tailwind v4 Optimized**: Leverages Next.js 15's built-in PostCSS pipeline for lean, production-minified styling.
- **Bundle Efficiency**: Strategic use of Lucide's dynamic imports to ensure the client-side binary remains lightweight.
- **Deployment Ready**: Optimized for Vercel, AWS Amplify, or self-hosted Docker environments with minimal configuration drift.

---

<div align="center">
  <p><i>Architected with discipline. Optimized for scale. Designed for the future of AI Governance.</i></p>
  <p><strong>Developed by Shivank Singh</strong></p>
</div>
