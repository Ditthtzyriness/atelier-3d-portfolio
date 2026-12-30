# Architecture Overview

Atelier balances editorial craft with lean engineering. Every dependency earns its place.

## Technology Stack

| Layer | Choice | Rationale |
| --- | --- | --- |
| Framework | React + TypeScript + Vite | Fast HMR, strict typing, zero-config Vercel builds |
| Styling | Vanilla CSS + Custom Properties | Zero runtime overhead, crystal-clear theme tokens |
| 3D Engine | Three.js (Direct WebGLRenderer) | Full control over disposal, DPR clamping, and React compatibility |
| Motion | Framer Motion | Layout-aware tab transitions, spring tilt, scroll reveals |
| Routing | React Router DOM | Clean multi-page URLs with `vercel.json` SPA rewrites |
| Icons | Lucide React | Minimal uniform stroke icons |

## Design System Strategy

- **No Utility Bloat**: Global tokens in `src/styles/tokens.css` drive spacing, fluid `clamp()` typography, surface elevation, and both color themes.
- **Tactile Surface Depth**: A lightweight inline SVG fractal noise overlay (`body::before`) adds subtle print-like grain without extra network requests.
- **Dual Theme Fidelity**: The initial theme is applied synchronously inside `index.html` before React mounts, eliminating any flash of unstyled or inverted theme.

## 3D Performance & Lifecycle

`HeroSculpture3D.tsx` follows strict production WebGL hygiene:

1. **Pixel Ratio Capping**: `Math.min(window.devicePixelRatio, 2)` keeps Retina displays crisp without burning mobile GPUs.
2. **Tab Visibility Awareness**: Skips frame updates when `document.hidden` is true.
3. **Reduced Motion Respect**: Honors `prefers-reduced-motion: reduce` by freezing continuous rotation while keeping interactive framing clean.
4. **Dynamic Theme Sync**: Updates physical material properties and three-point studio lights live when toggling between Obsidian Dark and Studio Paper Light.
5. **Complete Disposal**: Explicitly disposes all geometries, materials, `ResizeObserver`, event listeners, and the `WebGLRenderer` on unmount.

## Motion Language

All transitions share a single editorial bezier curve exported from `src/components/MotionPrimitives.tsx`:

```ts
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
```

Key primitives:
- `Reveal` — Viewport-triggered subtle rise + opacity fade (`once: true`)
- `HairlineProgress` — Scroll-linked 2px vermilion progress rule pinned to top of viewport
- `TiltFrame` — Spring-damped 3D perspective tilt responding to cursor coordinates
- `PageTransition` — Soft enter/exit choreography between routes
