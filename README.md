# RAIT Tracker: Responsible AI Monitoring Platform
> A production-grade dashboard for governing AI model metrics, ethics, and compliance.

🛡️ **RAIT Tracker** is a production-grade dashboard for governing AI model metrics, ethics, and compliance.

**[🌐 Live Production Demo](https://rai-tracker.vercel.app/)**

<div style="margin: 1.5rem 0;">
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?style=for-the-badge&logo=vercel" alt="Deployed on Vercel" />
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" alt="Next.js 15" />
</div>

🛡️ **What is RAIT Tracker?**
RAIT Tracker is a professional monitoring platform built for AI teams to track model performance, safety thresholds, and ethical compliance. It transforms complex data into actionable insights through an intuitive, high-performance interface.

🎯 **The Problem it Solves**
In modern AI development, tracking ethical metrics (like bias, fairness, and safety) is often scattered across spreadsheets and logs. RAIT Tracker centralizes these critical metrics into a **single source of truth**, allowing engineering and compliance teams to set thresholds, receive alerts, and generate audit-ready reports instantly.

---

### ✨ Key Features
*   **Metric Orchestration**: A streamlined 4-step wizard to configure model categories, data sources, and alerting thresholds.
*   **Analytical Deep-Dives**: Comprehensive health reports with 14-day trend analysis and automated compliance tagging.
*   **Incident mission control**: A centralized alert logging system with "Smart-Mute" protocols and severity escalation.
*   **Export Pipeline**: Zero-dependency PDF and CSV generation for regulatory auditing and executive stakeholder reviews.

### ⚙️ Tech Stack
*   **Frontend**: Next.js 15 (App Router), React 19, TypeScript
*   **Styling**: Tailwind CSS v4 (Modern Design System)
*   **Animation**: Framer Motion (Micro-interactions & Page Transitions)
*   **State Management**: React Context API + Custom Hooks
*   **Security**: Centralized XSS Sanitization & Input Validation

---

### 🧠 Engineering Highlights

#### 1. Performance-First State Architecture
To handle high-frequency data filtering without UI lag, I implemented a **Memoized State Registry**. By using `useMemo` and `useCallback` at the Context level, the application ensures that complex filtering of the model library only triggers re-renders for affected components, significantly reducing overhead during global searches.

#### 2. Layout Isolation & Viewport Locking
I engineered a "Native App" feel by implementing **Independent Scroll Zones**. The Sidebar and Header are locked to the viewport, while the main content area scrolls independently. This preventing "whole-page shifting" and ensures that sticky headers with `backdrop-blur` effects remain perfectly anchored during intense data inspection.

#### 3. Zero-Trust Security Model
Built with enterprise compliance in mind, I developed a **Centralized Security Utility (`lib/security.ts`)**. This engine uses a multi-pass regex strategy to sanitize all user inputs (such as metric names and job titles) before they reach the application state, effectively neutralizing XSS (Cross-Site Scripting) risks at the source.

#### 4. Scalable Utility Design
The `ThresholdIndicator` isn't just a UI element; it's a **Dynamic Scale Engine**. It calculates visual ranges using an adaptive normalization algorithm, ensuring that performance bars remain contextually accurate whether a metric is at 0.1% or 99.9%.

---

### 📸 Screenshots
*(Add your project screenshots here to show off the UI)*
| Dashboard Overview | Metric Configuration | Active Alerts |
| :---: | :---: | :---: |
| ![Dashboard Placeholder](https://via.placeholder.com/400x250?text=Metrics+Library) | ![Wizard Placeholder](https://via.placeholder.com/400x250?text=Metric+Wizard) | ![Alerts Placeholder](https://via.placeholder.com/400x250?text=Alerts+System) |

---

### 🏗️ Architecture Overview

The codebase follows a **Clean Architecture** pattern, segregating UI components from business logic:

```text
src/
├── app/ (dashboard)/       # State-persistent views & dynamic routing
├── components/
│   ├── layout/             # Master structural modules (Sticky Headers, Sidebar)
│   ├── metrics/            # Analytical wizards and threshold indicators
│   ├── reports/            # Compliance analysis and health banners
│   ├── alerts/             # Incident logs and escalation stats
│   ├── settings/           # Profile and system configuration panels
│   └── ui/                 # Atomic design primitives (Buttons, Badges)
├── hooks/                  # Central Intelligence (useMetrics, useProfile, useLocalStorage)
├── lib/                    # Security utilities, math formatting, and mock data
└── types/                  # Strict TypeScript Interface Definitions
```

---

### 🚀 Getting Started

**Prerequisites:** Node.js v20.x or higher.

1.  **Clone & Install**:
    ```bash
    git clone https://github.com/yourusername/RAI-Tracker.git
    cd RAI-Tracker
    npm install
    ```

2.  **Verify & Lint**:
    ```bash
    npm run lint
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) to view the platform.

---

### 📈 Future Improvements
- [ ] **Data Persistence**: Transitioning from LocalStorage to a PostgreSQL/Prisma backend.
- [ ] **Authentication**: Implementing NextAuth.js for secure organizational SSO.
- [ ] **Real-time Engine**: Adding WebSocket support for live safety violation alerts.

---

<p align="center">
  <i>Designed with focus. Built for scale. Optimized for Responsible AI.</i><br>
  <strong>Developed by Shivank Singh</strong>
</p>
