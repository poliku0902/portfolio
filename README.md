# Joshua — Portfolio (4th-year IT student, Philippines)

Personal portfolio: 4th-year Information Technology student at Don Honorio Ventura State University (Candaba Campus) seeking OJT/internship. Freelance front-end on the side.

## Live
- https://portfolio-delta-blond-95.vercel.app

## Files
- `index.html` — all markup, including the inline SVG QuickBite mockup
- `style.css` — design system (tokens, components, themes, responsive)
- `script.js` — nav, scroll-spy, progress bar, lightbox, theme toggle, copy email
- `images/` — see "Image assets" below
- `.make-og.py` — regenerates `images/og.jpg` (run with the managed venv's Python)

## Design system
- **Type:** Fraunces (display) · Inter (body) · JetBrains Mono (labels, chips, metrics)
- **Colour:** warm paper `#fbf8f3` + citrus accent `#ff7a00`, with a full dark theme
- **Layout:** 1120px max width; hero is a two-column collage of real screenshots
- **Themes:** follows system preference, remembers the user's choice in `localStorage`

## Page sections
Hero → stats → work (3 projects) → skills → process → about → contact → footer.

The theme toggle sits in the header on every breakpoint, next to the hamburger on
mobile, so it's always reachable without opening the menu.

## Verified
Rendered in a real browser (Chromium via Playwright) at 1440 / 900 / 390px in both
themes, plus overflow checks at 360–1440px. Confirmed: no horizontal overflow at any
width, no console or network errors, scroll-spy and progress bar track correctly,
lightbox opens/closes on Escape, mobile menu opens/closes on Escape, copy-email
works, and the theme toggle flips and persists.

### Accessibility
Audited with axe-core (WCAG 2.1 A/AA + best practice) at desktop and mobile in both
themes: **zero violations**. All 24 text/background token pairs meet WCAG AA (4.5:1).

Two changes were needed to get there:
- `--accent-ink` (accent used as small text) was `#c25a00` at only 3.85:1 on `--bg-alt`.
  Now `#a94f09` — 4.81:1 worst case.
- Filled accent buttons used white text on `#ff7a00` at **2.61:1**, well below AA. They
  now use a dark `--on-accent` (`#241a10`) at 6.53:1, which also reads as a stronger,
  more deliberate treatment than white-on-orange.

Heading order was also fixed (the process steps and quick-facts label were `h4` directly
after an `h2`; they are now `h3`). One `h1` per page, no images missing `alt`, and
`header` / `main` / `footer` landmarks all present.

## Projects shown
- **AgriSense** — capstone. Offline Android sweet-potato leaf disease detector (TensorFlow Lite, Room, WorkManager). App complete and verified on-device; CNN training underway as the dataset is built. Code private — local repo at `../Agrisense`. Screenshot: `images/agrisense-app.jpg`.
- **TeaSip QC** — live site https://teasip-qc.vercel.app. Screenshot: `images/teasip-hero.png`.
- **QuickBite** — Figma file https://www.figma.com/design/QeuTpMKkyHdWyr0pcTkxgf/quickbite. No screenshot existed, so the card uses a hand-built inline SVG mockup of the home, cart, and tracking screens in the real `#FF7A00` design system. Replace it with real exports whenever they're ready.

## Image assets
| File | Purpose | Notes |
| --- | --- | --- |
| `agrisense-app.jpg` | Hero collage + AgriSense card | 720×1612, 80 KB |
| `teasip-hero.png` | `<picture>` fallback | 1280×800, 521 KB — original, kept |
| `teasip-hero.webp` | Primary hero + TeaSip card | 1280×800, 45 KB |
| `teasip-hero-960.webp` | Smaller srcset candidate | 960×600, 31 KB |
| `og.jpg` | Social share preview | 1200×630, 81 KB |

The WebP variants cut the TeaSip hero from 521 KB to 45 KB (91% smaller). The original PNG is
untouched and still used as the fallback for browsers without WebP support.

## GitHub
Repos stay private until the portfolio is stronger. All GitHub links are currently removed from the site. When you go public, re-add `https://github.com/poliku0902` to: the TeaSip card (as "Code →"), the QuickBite card, and the contact links row.

## CV — action needed
The hero "Download CV" button links to `cv.pdf` in this folder, **which does not exist yet**.
Until you drop your résumé here with that exact filename, that button returns a 404.

## Run locally
```
python -m http.server 5173
```
then open http://127.0.0.1:5173. Opening `index.html` directly also works — the site has no
build step and no backend.

## Contact
ppoliku11@gmail.com · https://github.com/poliku0902
