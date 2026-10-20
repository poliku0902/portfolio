# Portfolio

My portfolio site. Static HTML, CSS and JavaScript with no build step and no backend.

**Live:** https://portfolio-delta-blond-95.vercel.app

## Files

- `index.html` - all the markup, including the inline SVG QuickBite mockup
- `style.css` - design tokens, components, themes, responsive rules
- `script.js` - nav, scroll-spy, progress bar, lightbox, theme toggle, copy email
- `images/` - screenshots and the social preview image
- `.make-og.py` - regenerates `images/og.jpg` (run it with the managed venv's Python)

## Design

Fraunces for headings, Inter for body text, JetBrains Mono for labels, chips and the stats
numbers. Warm paper background (`#fbf8f3`) with a citrus accent (`#ff7a00`), and a full dark
theme alongside it. Max width is 1120px. The hero is a two-column collage of real screenshots
rather than a mockup.

The theme follows the system preference by default and remembers whatever you pick in
`localStorage`. The toggle sits in the header at every breakpoint, next to the hamburger on
mobile, so you never have to open the menu to reach it.

Sections in order: hero, stats, work (four projects), skills, process, about, contact, footer.

## Testing

I rendered it in Chromium through Playwright at 1440, 900 and 390px in both themes, plus
overflow checks from 360 to 1440px. Confirmed: no horizontal overflow at any width, no console
or network errors, scroll-spy and the progress bar track correctly, the lightbox and the mobile
menu both open and close on Escape, copy-email works, and the theme toggle flips and persists.

### Accessibility

Audited with axe-core (WCAG 2.1 A/AA plus best practice) at desktop and mobile in both themes:
zero violations. All 24 text/background token pairs clear WCAG AA at 4.5:1.

Two things needed fixing to get there:

- `--accent-ink` (the accent used as small text) was `#c25a00`, only 3.85:1 on `--bg-alt`. Now
  `#a94f09`, which is 4.81:1 in the worst case.
- Filled accent buttons used white text on `#ff7a00`, which is 2.61:1 and well below AA. They
  now use a dark `--on-accent` (`#241a10`) at 6.53:1. It also reads as a stronger treatment than
  white on orange.

Heading order was wrong in a couple of places (the process steps and the quick-facts label were
`h4` straight after an `h2`; they're `h3` now). One `h1` per page, no images missing `alt`, and
`header` / `main` / `footer` landmarks all present.

## The projects on it

**AgriSense** - my capstone. An offline Android app that detects five sweet potato leaf diseases
with an on-device TensorFlow Lite model, built for farmers in Candaba. Java, Room, WorkManager.
The app is finished and verified on-device; CNN training is still going as the dataset gets
built. Code is private, local repo at `../Agrisense`. Screenshot: `images/agrisense-app.jpg`.

**Cloud Nine Milk Tea** - live at https://cloud-nine-milk-tea.vercel.app. A React + Vite +
Tailwind storefront for a boba shop: twenty drinks, live size/sugar/ice/topping pricing, a working
cart and a friendly order confirmation, all without a backend. Screenshot:
`images/cloud-nine-hero.png`.

**AURA One** - live at https://product-configurator-joshuwa1.vercel.app, source at
https://github.com/poliku0902/product-configurator (private for now). An interactive 3D
configurator built with React and react-three-fiber. The card uses `images/aura-one-demo.gif`,
a ten-second screen recording of the real thing rather than a static screenshot. It's 1.6 MB,
which is the heaviest asset on the page by some margin — it's lazy-loaded, but if that bothers
you, swap in a still from the GIF and keep the animation on the live demo only.

**QuickBite** - https://www.figma.com/design/QeuTpMKkyHdWyr0pcTkxgf/quickbite. There was no
screenshot for this one, so the card uses a hand-built inline SVG mockup of the home, cart and
tracking screens in the real `#FF7A00` design system. Swap it for real exports when they exist.

## Images

| File | Used for | Notes |
| --- | --- | --- |
| `agrisense-app.jpg` | hero collage + AgriSense card | 720x1612, 80 KB |
| `cloud-nine-hero.png` | `<picture>` fallback | 1280x800, 307 KB, kept as the original |
| `cloud-nine-hero.webp` | hero + Cloud Nine card | 1280x800, 44 KB |
| `cloud-nine-hero-960.webp` | smaller srcset candidate | 960x600, 28 KB |
| `aura-one-demo.gif` | AURA One card | 480x270, 1.6 MB, lazy-loaded |
| `og.jpg` | social share preview | 1200x630, 81 KB |

The WebP versions cut the Cloud Nine hero from 307 KB to 44 KB, about 86% smaller. The original
PNG is untouched and still serves as the fallback for browsers without WebP.

`aura-one-demo.gif` is the exception to everything above: a GIF can't be compressed the way a
still can, and it's larger than every other asset combined. It's regenerated from the live site
with `npm run gif` in the `product-configurator` repo, where the script lives.

## Things to do

**GitHub links.** The repos stay private until the portfolio is stronger, so all the GitHub
links are currently removed from the site. When they go public, add
https://github.com/poliku0902 back to the Cloud Nine card (as "Code"), the QuickBite card, and the
contact links row. The AURA One card has a "Code private for now" note in the same slot, which
should become a link to https://github.com/poliku0902/product-configurator.

**The CV.** The hero's "Download CV" button points at `cv.pdf` in this folder, which doesn't
exist yet. Until the file is there with that exact name, the button 404s.

## Running it locally

```
python -m http.server 5173
```

Then open http://127.0.0.1:5173. Opening `index.html` directly works too, since there's no build
step and no backend.

## Contact

ppoliku11@gmail.com · https://github.com/poliku0902
