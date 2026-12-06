# Joshua Romero Silvestre — Portfolio

Personal developer portfolio built with **React 19, TypeScript (strict), Vite 8, and Tailwind CSS v4** — designed around generous whitespace, editorial serif + grotesque typography, and restrained single-accent colour in both light and dark themes.

**Live:** https://joshua-silvestre.vercel.app

![Joshua Romero Silvestre Portfolio Preview](public/images/og.jpg)

## Stack

- **Framework:** React 19 + TypeScript (`tsc --noEmit` strict mode with `noUncheckedIndexedAccess`)
- **Build:** Vite 8 + `@tailwindcss/vite` (Tailwind CSS v4)
- **Typography:** Instrument Serif, Geist Variable, Geist Mono Variable (self-hosted via `@fontsource`)
- **Motion & Icons:** `motion/react` (with `<MotionConfig reducedMotion="user">`) + `lucide-react`
- **Deployment & CI:** Vercel (`vercel.json` builds to `dist/`) + GitHub Actions CI (`typecheck` & `build`)

## Featured Projects

| Project | Summary | Live Demo | Source |
| --- | --- | --- | --- |
| **AURA One** | Interactive 3D studio headphone configurator built with React 19, TypeScript, react-three-fiber, Three.js, and Zustand (looping MP4/WebM preview with reduced-motion WebP fallback). | [Try it live](https://product-configurator-joshuwa1.vercel.app) | [GitHub](https://github.com/poliku0902/product-configurator) |
| **Cloud Nine Milk Tea** | Minimalist editorial front-end landing page for a neighborhood tea bar (TypeScript, React 19, Vite, Tailwind CSS v4, Motion). | [Visit live site](https://cloud-nine-milk-tea.vercel.app) | [GitHub](https://github.com/poliku0902/cloud-nine-milk-tea) |
| **AgriSense** | Offline Android sweet potato leaf-disease detection BSIT capstone (Java, Android, TensorFlow Lite, Room, WorkManager). Built the Android app end-to-end as sole Android dev on a 5-person team. | Demo on request | Private |
| **QuickBite** | Ten-screen mobile food delivery UI system designed in Figma with shared tokens and reusable components. | [Figma file](https://www.figma.com/design/QeuTpMKkyHdWyr0pcTkxgf/quickbite) | — |

## Structure

- `index.html` — SEO metadata, Open Graph / Twitter cards, `Person` JSON-LD schema, favicon, and pre-paint theme bootstrap script
- `src/data/portfolio.ts` — typed single source of truth for projects, skills, process steps, and profile facts
- `src/components/` — modular sections (`Header`, `Hero`, `WorkSection`, `SkillsSection`, `ProcessSection`, `AboutSection`, `ContactSection`, `Footer`, `Lightbox`, `QuickBitePreview`, `Reveal`, `Icons`)
- `src/hooks/` — `useTheme` (system preference + `localStorage` persistence) and `useScrollSpy`
- `public/images/` — optimised project assets (`aura-one-demo.webm`/`.mp4`, WebP screenshots) and generated Open Graph image (`og.jpg`)
- `public/robots.txt` — crawler instructions
- `scripts/make-og.mjs` — regenerates `public/images/og.jpg` (1200×630) via Playwright with self-hosted fonts
- `scripts/screenshots.mjs` — Playwright verification suite across `1440`, `900`, and `390`px in light and dark themes plus focus-trap and reduced-motion checks

## Local Development

```bash
npm install
npm run dev
```

## Build & Verification

```bash
# Typecheck + production bundle
npm run typecheck
npm run build

# Regenerate the Open Graph share image (1200x630)
npm run og

# Capture and verify desktop/tablet/mobile screenshots in both themes
SHOTS_DIR=./tmp-shots npm run shots
```

## License

[MIT](LICENSE) © 2026 Joshua Romero Silvestre

## Contact

- **Email:** ppoliku11@gmail.com
- **GitHub:** https://github.com/poliku0902
