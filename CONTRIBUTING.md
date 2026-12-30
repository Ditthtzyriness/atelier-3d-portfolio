# Contributing

Thank you for helping make **Atelier** a cleaner, faster, and more inspiring open-source portfolio template.

## Local Development

```bash
git clone https://github.com/<your-username>/atelier-3d-portfolio.git
cd atelier-3d-portfolio
npm install
npm run dev
```

## Guidelines

1. Keep the project **zero-config** — please do not introduce mandatory `.env` files, API keys, or paid SaaS dependencies.
2. Respect the existing editorial aesthetic and semantic CSS tokens in `src/styles/tokens.css`.
3. Ensure `npm run build` succeeds cleanly with zero TypeScript errors before opening a pull request.
4. Test both **Obsidian Dark** and **Studio Paper Light** themes, plus mobile viewport widths.
5. Dispose any Three.js geometries, materials, or listeners created in new components.

## Submitting Changes

1. Create a feature branch: `git checkout -b feat/your-improvement`
2. Commit clearly with descriptive messages.
3. Push to your fork and open a Pull Request describing what changed and why.
