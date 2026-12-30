# Customization Guide

Atelier is designed so you can personalize **100% of the portfolio** without touching complex layout logic or configuring environment variables.

## 1. Personal Details & Content

All copy, links, and case studies live inside:

```text
src/data/portfolio.ts
```

Update:
- `PORTFOLIO.brand` — Studio name, monogram (`AT`), full name, role, location, IANA timezone (used by the live navbar clock), availability badge, and email.
- `PORTFOLIO.socials` — GitHub, LinkedIn, X/Twitter, Are.na, or any external links.
- `PORTFOLIO.metrics` — The 4-column editorial highlight strip beneath the hero.
- `PORTFOLIO.projects` — Add, reorder, or edit case studies. Every entry automatically generates:
  - A showcase card on Home (when `featured: true`)
  - Filterable card & index row on `/work`
  - A dedicated full case study page at `/work/<slug>`
- `PORTFOLIO.capabilities`, `process`, `testimonials`, `experience`, `awards`, `toolkit`, `journal`, and `faqs`.

## 2. Replacing Images

Drop your own optimized `.jpg`, `.png`, or `.webp` images into:

```text
public/images/
```

Then reference them in `src/data/portfolio.ts` using root-relative paths:

```ts
coverImage: '/images/my-project.jpg'
```

**Recommended aspect ratios:**
- Project covers: `16:9` or `16:10` (e.g., `1600×900` px)
- Studio workspace / portrait on About page: `4:3` (e.g., `1200×900` px)

## 3. Colors & Accent Palette

Open `src/styles/tokens.css` to adjust the visual palette:

```css
:root {
  /* Signature Editorial Accent */
  --accent: #E04F26;
  --accent-hover: #F05E34;
  --accent-soft: rgba(224, 79, 38, 0.14);
}
```

Both themes are defined cleanly via semantic tokens:
- `[data-theme='dark']` — Architectural Obsidian (`#0C0C0E` canvas, `#F2EFE9` warm bone ink)
- `[data-theme='light']` — Studio Paper (`#F5F2EC` canvas, `#141413` ink)

## 4. Typography

Fonts are loaded from Google Fonts in `index.html`:
- Display serif: `Instrument Serif`
- Sans UI & body: `Plus Jakarta Sans`
- Monospace metadata: `JetBrains Mono`

Update the `<link>` tag in `index.html` and the corresponding `--font-*` variables in `src/styles/tokens.css`.

## 5. Customizing the 3D Sculpture

Open `src/components/HeroSculpture3D.tsx`.

You can easily adjust:
- **Geometry**: Swap `new THREE.TorusKnotGeometry(1.32, 0.36, 200, 32, 2, 3)` with `IcosahedronGeometry`, `OctahedronGeometry`, or custom GLTF models.
- **Ring Accent Color**: Change `color: 0xe04f26` on `outerRingMaterial` and `satelliteMaterial` to match your brand accent.
- **Rotation Speed**: Tune the multipliers inside the `animate` loop (`elapsed * 0.18`, `elapsed * 0.24`).
- **Lighting Mood**: Adjust `keyLight`, `rimLight`, and `fillLight` intensities inside `applyThemePalette`.

## 6. Wiring the Contact Form (Optional)

The included contact form works completely client-side with zero secrets. If you'd like real email delivery later, replace `handleSubmit` inside `src/pages/ContactPage.tsx` with a `fetch()` call to your preferred endpoint (e.g., Formspree, Resend, or a Vercel Serverless Function).

## 7. SEO & Metadata

Update `<title>`, `<meta name="description">`, and Open Graph tags inside `index.html`.
