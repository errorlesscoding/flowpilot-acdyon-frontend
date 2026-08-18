# FlowPilot

**Turn scattered work into a clear path forward.**

FlowPilot is a premium landing page for an AI-assisted team workflow platform. It showcases a believable SaaS product with a realistic dashboard UI, interactive demo section, and honest product positioning — built as part of the Acdyon Technologies Frontend Challenge (Part 2).

## Overview

FlowPilot helps small teams organize projects, prioritize work, monitor progress, and turn scattered tasks into actionable plans. This project is a single-page marketing site that demonstrates production-quality frontend engineering: responsive design, accessibility, subtle motion, and clean component architecture.

## Features

- Sticky navbar with backdrop blur and mobile menu
- Hero section with realistic product dashboard (sidebar, tasks, AI panel, progress)
- Interactive task demo with live detail panel updates
- Feature showcase with distinct card visuals
- 3-step workflow section
- Scroll reveal animations with `prefers-reduced-motion` support
- Dashboard card micro-interaction in the hero
- Keyboard easter egg (Shift + Alt + F, or double-click logo)
- Fully responsive (390px – 1440px+)
- Semantic HTML and accessible focus states

## Tech Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Lucide React](https://lucide.dev/) (icons)
- [Framer Motion](https://www.framer.com/motion/) (scroll reveal & panel transitions)

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

The production build outputs to the `dist/` directory.

## Deployment

### Vercel

1. Push the project to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Vite — no extra config needed.
4. Deploy.

### Netlify

1. Push the project to GitHub.
2. Connect the repo at [app.netlify.com](https://app.netlify.com).
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy.

## AI Usage

AI assistance (Cursor / Claude) was used for:

- Initial project scaffolding and component structure
- Copy brainstorming and layout iteration
- Tailwind class composition and responsive breakpoint tuning
- Accessibility pattern suggestions (ARIA roles, reduced motion)

All code was manually reviewed, tested at multiple viewport sizes, and adjusted for visual polish, honest copy, and explainability before submission.

## Project Structure

```
src/
├── components/
│   ├── sections/     # Page sections (Navbar, Hero, etc.)
│   ├── ui/           # Reusable UI primitives
│   └── ScrollReveal.tsx
├── data/             # Static demo data
├── hooks/            # Custom hooks
├── lib/              # Utilities
├── pages/            # Page compositions
├── App.tsx
└── main.tsx
```

## Easter Egg

Press **Shift + Alt + F** anywhere on the page, or **double-click** the FlowPilot logo, to reveal a subtle message.
