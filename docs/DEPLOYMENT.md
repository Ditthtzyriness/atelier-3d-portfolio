# Deployment Guide

Atelier is a pure static Vite + React + TypeScript application. **No `.env` variables, database, or server secrets are required.**

## Option 1: One-Click Deploy to Vercel (Recommended)

Click the button in `README.md`, or visit:

```text
https://vercel.com/new/clone?repository-url=https://github.com/Ditthtzyriness/atelier-3d-portfolio
```

Vercel will automatically:
1. Fork/clone the repository to your GitHub account.
2. Detect the `vite` framework from `vercel.json`.
3. Run `npm run build` and publish `dist/`.
4. Enable SPA client-side routing rewrites so reloading `/work`, `/about`, `/journal`, or `/work/:slug` never returns a 404.

## Option 2: Connect Existing GitHub Repo in Vercel

1. Go to [vercel.com/new](https://vercel.com/new).
2. Import your fork of `atelier-3d-portfolio`.
3. Leave **Environment Variables** completely empty.
4. Keep defaults:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**.

Every subsequent push to `main` triggers an automatic production deploy, and pull requests receive preview URLs automatically.

## Option 3: Vercel CLI

```bash
npm install -g vercel
vercel
# For production:
vercel --prod
```

## Option 4: Netlify

- Build Command: `npm run build`
- Publish Directory: `dist`
- Add a `_redirects` file in `public/`:

```text
/* /index.html 200
```

## Option 5: Cloudflare Pages

- Framework Preset: `Vite`
- Build Command: `npm run build`
- Build Output Directory: `dist`

Cloudflare Pages handles SPA fallback routing automatically when no `404.html` is present.

## Included `vercel.json` Headers

- Immutable long-term caching for `/images/*` and `/assets/*`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- SPA catch-all rewrite to `/index.html`
