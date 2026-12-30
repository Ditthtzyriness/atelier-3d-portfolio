# Atelier — Editorial 3D Portfolio Template

An editorial, multi-page **3D creative developer & designer portfolio** crafted with Swiss typographic discipline, tactile motion, and a real-time interactive **Three.js** sculpture.

**Zero environment variables. Zero API keys. Zero backend setup. Deploy straight to Vercel in under 60 seconds.**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Ditthtzyriness/atelier-3d-portfolio)

![License: MIT](https://img.shields.io/badge/License-MIT-E04F26.svg)
![React](https://img.shields.io/badge/React-18%2F19-141413.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-141413.svg)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-141413.svg)
![Framer Motion](https://img.shields.io/badge/Motion-Framer%20Motion-141413.svg)
![Zero Env](https://img.shields.io/badge/.env-Not%20Required-2E7D32.svg)

---

## Highlights

- **Interactive 3D Hero Sculpture** — Real-time procedural Three.js torus-knot centerpiece with orbiting brushed-metal rings, pointer parallax, scroll depth rotation, and automatic light/dark material adaptation.
- **Architectural Dual Theme** — Switch effortlessly between **Architectural Obsidian** (dark) and **Studio Paper** (light) with zero flash of wrong theme.
- **Editorial Typography** — Expressive pairing of `Instrument Serif` (italic display accents), `Plus Jakarta Sans` (clean UI & body), and `JetBrains Mono` (indices, timestamps, metadata).
- **Rich Multi-Page Architecture** — 6 complete views powered by React Router & `vercel.json` SPA rewrites:
  - `/` **Home** — Hero + 3D canvas, metrics strip, asymmetric selected works with 3D hover tilt, expandable capabilities ledger, 4-phase process timeline, testimonials carousel, closing CTA.
  - `/work` **Selected Work** — Filterable archive with animated `layoutId` underline tabs and a **Gallery / Index Table** layout toggle.
  - `/work/:slug` **Case Studies** — Deep narrative chapters (Challenge, Approach, Craft, Outcome), metadata ledger, key metrics, and next-project navigation.
  - `/about` **About Studio** — Workspace imagery, studio ethos, career experience timeline, toolkit groups, and recognition ledger.
  - `/journal` **Journal & Notes** — Expandable long-form editorial essays.
  - `/contact` **Contact** — Client-side validated inquiry form, one-click email copy button, availability status, and template FAQ accordion.
- **Single-File Customization** — Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to personalize every name, project, metric, experience item, testimonial, FAQ, and social link in one place.
- **Accessibility & Performance** — Respects `prefers-reduced-motion`, clamps WebGL pixel ratio (`<= 2`), pauses 3D rendering when tabs are hidden, includes skip-links, semantic landmarks, and zero layout shift.

---

## Quick Start

```bash
git clone https://github.com/Ditthtzyriness/atelier-3d-portfolio.git
cd atelier-3d-portfolio
npm install
npm run dev
```

Build and preview production bundle locally:

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
atelier-3d-portfolio/
├── docs/
│   ├── ARCHITECTURE.md      # Design tokens, 3D engine & motion system
│   ├── CUSTOMIZATION.md     # Step-by-step personalization guide
│   └── DEPLOYMENT.md        # Vercel, Netlify & static deployment guide
├── public/
│   └── images/              # High-craft bespoke portfolio photography
├── src/
│   ├── components/
│   │   ├── Footer.tsx       # Multi-column editorial footer
│   │   ├── HeroSculpture3D.tsx  # Real-time Three.js WebGL sculpture
│   │   ├── MotionPrimitives.tsx # Reveal, TiltFrame, HairlineProgress
│   │   └── Navbar.tsx       # Floating header, live clock & mobile drawer
│   ├── context/
│   │   └── ThemeContext.tsx # Persistent dark / light theme state
│   ├── data/
│   │   └── portfolio.ts     # Single source of truth for all content
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── JournalPage.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   └── WorkPage.tsx
│   ├── styles/
│   │   ├── global.css       # Editorial layout, grain overlay, buttons
│   │   └── tokens.css       # Semantic CSS custom properties
│   ├── App.tsx              # Router & AnimatePresence transitions
│   └── main.tsx             # Entry point
├── vercel.json              # SPA rewrites, security & cache headers
├── CONTRIBUTING.md
└── LICENSE                  # MIT
```

---

## One-File Customization

Open `src/data/portfolio.ts` and replace the fields inside `PORTFOLIO`:

```ts
export const PORTFOLIO = {
  brand: {
    name: 'Your Studio',
    monogram: 'YS',
    fullName: 'Your Name',
    role: 'Creative Director & Engineer',
    location: 'Your City',
    timezone: 'Asia/Jakarta',
    availability: 'Available for new commissions',
    email: 'you@domain.com',
  },
  // projects, capabilities, process, testimonials, experience, awards, journal, faqs...
};
```

No `.env` file or CMS account is required.

---

## Documentation

- [Customization Guide](docs/CUSTOMIZATION.md) — Themes, accent color, fonts, 3D sculpture tweaks, and adding new projects.
- [Deployment Guide](docs/DEPLOYMENT.md) — One-click Vercel deploy, custom domains, Netlify, and Cloudflare Pages.
- [Architecture Overview](docs/ARCHITECTURE.md) — System design, WebGL lifecycle, and motion choreography.
- [Contributing](CONTRIBUTING.md) — How to report issues or propose improvements.

---

## License

Released under the [MIT License](LICENSE). Fork it, personalize it, and ship something memorable.
