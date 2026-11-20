# Portfolio

Personal portfolio rebuilt with **React 19, TypeScript (strict), Vite, and Tailwind CSS v4** — designed around generous whitespace, editorial serif + grotesque typography, and restrained single-accent colour in both light and dark themes.

**Live:** https://portfolio-delta-blond-95.vercel.app

## Stack

- **Framework:** React 19 + TypeScript (`tsc --noEmit` strict mode)
- **Build:** Vite 8 + `@tailwindcss/vite` (Tailwind CSS v4)
- **Typography:** Instrument Serif, Geist Variable, Geist Mono Variable (self-hosted via `@fontsource`)
- **Motion & Icons:** `motion/react` (with `<MotionConfig reducedMotion="user">`) + `lucide-react`
- **Deployment:** Vercel (`vercel.json` builds to `dist/`)

## Structure

- `index.html` — metadata, Open Graph / Twitter cards, favicon, and pre-paint theme bootstrap script
- `src/data/portfolio.ts` — single source of truth for projects, skills, process steps, and profile facts
- `src/components/` — modular sections (`Header`, `Hero`, `WorkSection`, `SkillsSection`, `ProcessSection`, `AboutSection`, `ContactSection`, `Footer`, `Lightbox`, `QuickBitePreview`, `Reveal`)
- `src/hooks/` — `useTheme` (system preference + `localStorage` persistence) and `useScrollSpy`
- `public/images/` — project screenshots, demo assets, and generated social share image (`og.jpg`)
- `scripts/make-og.mjs` — regenerates `public/images/og.jpg` (1200×630) via Playwright
- `scripts/screenshots.mjs` — Playwright verification suite across `1440`, `900`, and `390`px in both light and dark themes

## Featured Projects

- **AgriSense** — Offline Android sweet potato leaf-disease detection capstone using on-device TensorFlow Lite CNN, Room, and WorkManager.
- **AURA One** — Interactive 3D studio headphone configurator built with React 19, TypeScript, react-three-fiber, Three.js, Zustand, and Tailwind CSS v4 (animated `demo.gif` with static `aura-one-desktop.webp` fallback for reduced motion and lightbox zoom). Live at https://product-configurator-joshuwa1.vercel.app.
- **Cloud Nine Milk Tea** — Minimalist editorial front-end landing page for a neighborhood tea bar (TypeScript + React 19 + Vite + Tailwind CSS v4 + Motion, no backend). Live at https://cloud-nine-milk-tea.vercel.app.
- **QuickBite** — Ten-screen food delivery app UI system designed in Figma.

## Local Development

```bash
npm install
npm run dev
```

## Build & Verification

```bash
# Typecheck + production bundle
npm run build

# Regenerate the Open Graph share image
npm run og

# Capture and verify desktop/tablet/mobile screenshots in both themes
SHOTS_DIR=./tmp-shots npm run shots
```

## Contact

ppoliku11@gmail.com
