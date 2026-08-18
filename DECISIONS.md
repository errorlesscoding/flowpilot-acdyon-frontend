# FlowPilot — Design & Engineering Decisions

### 1. Why this design/product approach over the obvious alternative you rejected?

The obvious alternative was a generic SaaS landing page: gradient hero, three icon cards in a row, fake “trusted by” logos, and a stock illustration instead of product UI. I rejected that because the assessment explicitly values honesty and product credibility.

Instead, FlowPilot leads with a **realistic in-browser dashboard** as the hero visual. The product IS the marketing — visitors see sidebar navigation, task statuses, priority labels, and an AI suggestion panel with clearly labeled demo data. This communicates “shipped software” faster than abstract illustrations.

Visually, I chose a restrained indigo-on-warm-white palette with generous whitespace and soft borders — inspired by the *quality bar* of Linear and Vercel, but with an original layout, typography rhythm, and card treatments (each feature card has a different micro-visual rather than four identical blocks).

Copy stays product-focused (“Designed for teams that want less coordination overhead”) with zero fabricated social proof.

### 2. One trade-off made under the time limit, and what would be done with a real week?

**Trade-off:** The interactive demo and hero dashboard share similar UI patterns but are separate components with duplicated badge/status logic, rather than a shared `<TaskCard>` abstraction used in both places.

With a real week, I would extract a small design-system layer (`TaskRow`, `StatusBadge`, shared dashboard shell), add route-based pages for footer links (About, Docs, Pricing), implement real keyboard trap focus management in the mobile menu, and run Lighthouse + axe audits to tighten performance and a11y scores further. I’d also add viewport-specific polish passes with design snapshots at 390, 768, and 1440px.

### 3. Where were AI tools used, and what was personally verified or changed afterward?

| Area | AI role | Manual verification |
|------|---------|---------------------|
| Component scaffolding | Generated initial file structure and section shells | Renamed components, adjusted imports, removed unused boilerplate |
| Copy | Drafted feature descriptions and hero text | Edited for honesty — removed any stats/testimonial language |
| Tailwind styling | Suggested utility class groupings | Tuned spacing, breakpoints, and contrast at 390px and 1440px |
| Framer Motion | Suggested scroll-reveal pattern | Wrapped with `useReducedMotion` hook; limited animation to 2–3 meaningful moments |
| Accessibility | Suggested ARIA tab roles for demo | Verified heading hierarchy, focus states, and sr-only labels on badges |

Personally verified: production build (`npm run build`), mobile menu open/close, nav scroll-to-section, task selection in both hero dashboard and interactive demo, no horizontal overflow, and easter egg keyboard shortcut.
