export interface NavItem {
  id: 'work' | 'skills' | 'process' | 'about' | 'contact';
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ProjectHighlight {
  lead: string;
  body: string;
}

export interface ProjectMedia {
  kind: 'browser-picture' | 'phone' | 'video-gif' | 'quickbite-svg';
  src?: string;
  staticSrc?: string;
  webpSrcSet?: string;
  webpSizes?: string;
  fullSrc?: string;
  width?: number;
  height?: number;
  alt: string;
  caption?: string;
  browserUrl?: string;
  zoomable?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  role: string;
  domain: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly ProjectHighlight[];
  stack: readonly string[];
  primaryLink?: {
    label: string;
    href: string;
    external?: boolean;
  };
  note?: string;
  media: ProjectMedia;
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'foundations';
  title: string;
  description: string;
  items: readonly string[];
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface QuickFact {
  label: string;
  value: string;
  highlight?: boolean;
}

export const SITE = {
  name: 'Joshua',
  role: 'Web Developer',
  email: 'ppoliku11@gmail.com',
  location: 'Candaba, Pampanga, Philippines',
  timezone: 'GMT+8',
  availability: '4th-year IT student · Open for OJT',
  figmaUrl: 'https://www.figma.com/design/QeuTpMKkyHdWyr0pcTkxgf/quickbite',
  liveUrl: 'https://portfolio-delta-blond-95.vercel.app',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

export const HERO_STACK: readonly string[] = [
  'TypeScript',
  'React',
  'Tailwind CSS',
  'Three.js',
  'Java / Android',
  'PHP & MySQL',
  'Python',
  'Figma',
  'Git',
  'Vercel',
] as const;

export const STATS: readonly StatItem[] = [
  { value: '04', label: 'Projects shipped' },
  { value: '02', label: 'Live web builds' },
  { value: '05', label: 'Leaf diseases classified' },
  { value: '10', label: 'App screens designed' },
] as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'agrisense',
    index: '01',
    category: 'Capstone',
    role: 'Team of 5',
    domain: 'Android · ML',
    title: 'AgriSense',
    subtitle: 'Offline Leaf-Disease Detection',
    description:
      'Final-year capstone: an Android app that photographs a sweet potato leaf and classifies five diseases — including SPVD (camote kulot) — with an on-device TensorFlow Lite CNN for farmers in Candaba, Pampanga.',
    highlights: [
      {
        lead: 'Fully offline by design.',
        body: 'The TFLite model, disease reference guide, and scan history all ship inside the APK so field work never depends on signal.',
      },
      {
        lead: 'Queued field reporting.',
        body: 'Unrecognised leaves queue an email report to the Agriculture Office and dispatch automatically via WorkManager once back online.',
      },
      {
        lead: 'Verified on physical hardware.',
        body: 'App flow is built and tested on-device while the team continues expanding the dataset and refining CNN training.',
      },
    ],
    stack: ['Java', 'Android', 'TensorFlow Lite', 'Room', 'WorkManager'],
    primaryLink: {
      label: 'Ask me about it',
      href: 'mailto:ppoliku11@gmail.com?subject=AgriSense%20capstone',
      external: false,
    },
    note: 'Code private · demo on request',
    media: {
      kind: 'phone',
      src: '/images/agrisense-app.jpg',
      fullSrc: '/images/agrisense-app.jpg',
      width: 720,
      height: 1612,
      alt: "AgriSense Android app home screen showing a harvest hero, 'Scan a Leaf' card, and disease reference guide.",
      caption: 'AgriSense — Android home screen',
      zoomable: true,
    },
  },
  {
    id: 'aura-one',
    index: '02',
    category: 'Personal',
    role: 'Solo build',
    domain: 'WebGL · 3D',
    title: 'AURA One',
    subtitle: '3D Product Configurator',
    description:
      'An interactive 3D studio headphone configurator built with React 19, TypeScript, react-three-fiber, and Three.js. Pairs procedural PBR finishes and studio lighting rigs with a minimalist monochrome-first workspace — dark/light themes, shareable URL builds, and undo/redo.',
    highlights: [
      {
        lead: 'Zero re-renders on colour change.',
        body: 'Materials mutate directly on the GPU via a Zustand subscription, while a demand-driven frame loop keeps idle renders at zero.',
      },
      {
        lead: 'Focused studio workspace.',
        body: 'Content-hugging Materials & Lighting tabs with live per-zone palette dots, an interactive hemisphere key-light dial, bottom-centred camera presets, and an expandable price breakdown.',
      },
      {
        lead: 'Procedural assets & 30 automated WebGL checks.',
        body: 'Synthesised normal/roughness PBR maps, responsive mobile/tablet bottom dock, and Playwright WebGL verification across desktop and mobile.',
      },
    ],
    stack: [
      'React',
      'TypeScript',
      'Three.js',
      'react-three-fiber',
      'Zustand',
      'Tailwind CSS',
      'Vercel',
    ],
    primaryLink: {
      label: 'Try it live',
      href: 'https://product-configurator-joshuwa1.vercel.app',
      external: true,
    },
    note: 'Code private for now',
    media: {
      kind: 'video-gif',
      src: '/images/aura-one-demo.gif',
      staticSrc: '/images/aura-one-desktop.webp',
      fullSrc: '/images/aura-one-desktop.webp',
      width: 640,
      height: 360,
      alt: 'AURA One 3D studio headphone configurator showing the monochrome Materials and Lighting workspace, live colour swatches, surface finish cards, and bottom camera view dock.',
      caption: 'AURA One — Interactive 3D studio headphone configurator',
      browserUrl: 'product-configurator-joshuwa1.vercel.app',
      zoomable: true,
    },
  },
  {
    id: 'cloud-nine',
    index: '03',
    category: 'Personal',
    role: 'Front-End',
    domain: 'Live Site',
    title: 'Cloud Nine',
    subtitle: 'Milk Tea Landing Page',
    description:
      'A minimalist editorial landing page for a small-batch neighborhood tea bar in Portland — built purely on the front end around generous whitespace, warm paper and espresso tones, and zero backend or storefront clutter.',
    highlights: [
      {
        lead: 'Pure front-end showcase.',
        body: 'Four-pour signature gallery, filterable 20-drink menu with house bar notes, and walk-in hours — no server, API, or ordering flow.',
      },
      {
        lead: 'Bespoke interactive craft.',
        body: 'Includes an interactive SVG cup-layer anatomy diagram, an architectural neighborhood street map, and reduced-motion-aware scroll choreography.',
      },
      {
        lead: 'Typed, accessible & self-hosted.',
        body: 'Strict TypeScript data modules, self-hosted Cormorant Garamond and DM Sans typography, and WCAG AA+ keyboard navigation across all viewports.',
      },
    ],
    stack: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Motion', 'Vercel'],
    primaryLink: {
      label: 'Visit live site',
      href: 'https://cloud-nine-milk-tea.vercel.app',
      external: true,
    },
    media: {
      kind: 'browser-picture',
      src: '/images/cloud-nine-hero.png',
      webpSrcSet: '/images/cloud-nine-hero-960.webp 960w, /images/cloud-nine-hero.webp 1280w',
      webpSizes: '(max-width: 1024px) 92vw, 540px',
      fullSrc: '/images/cloud-nine-hero.webp',
      width: 1280,
      height: 800,
      alt: "Cloud Nine Milk Tea editorial landing page — 'Whole-leaf tea, steeped slow & shaken to order.' beside a framed matcha pour photograph.",
      caption: 'Cloud Nine Milk Tea — Minimalist front-end landing page',
      browserUrl: 'cloud-nine-milk-tea.vercel.app',
      zoomable: true,
    },
  },
  {
    id: 'quickbite',
    index: '04',
    category: 'Design',
    role: 'Personal',
    domain: 'Figma UI',
    title: 'QuickBite',
    subtitle: 'Food Delivery App UI',
    description:
      'A ten-screen mobile product design in Figma covering onboarding through live order tracking — anchored by a warm orange design system (#FF7A00), Inter typography, and reusable components.',
    highlights: [
      {
        lead: 'Ten screens, one system.',
        body: 'Login, register, home, menu, cart, orders, transactions, profile, and settings — all driven by shared colour, type, and spacing tokens.',
      },
      {
        lead: 'Built for engineering handoff.',
        body: 'Reusable card, tab, and button components let a single design update propagate cleanly across every flow.',
      },
      {
        lead: 'Ready to ship.',
        body: 'Structured with auto-layout and clear hierarchy so every screen translates directly into production front-end code.',
      },
    ],
    stack: ['Figma', 'Design Tokens', 'Component Library', 'Prototyping'],
    primaryLink: {
      label: 'Open Figma file',
      href: 'https://www.figma.com/design/QeuTpMKkyHdWyr0pcTkxgf/quickbite',
      external: true,
    },
    media: {
      kind: 'quickbite-svg',
      alt: 'QuickBite mobile app UI — home screen with categories and promo, cart checkout screen, and live order-tracking map.',
      caption: 'QuickBite — Three screens from the ten-screen Figma system',
      zoomable: false,
    },
  },
] as const;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Front-End',
    description:
      'Turning Figma layouts into crisp, responsive interfaces — proven on live sites, not just classroom exercises.',
    items: ['HTML5', 'CSS3', 'TypeScript', 'JavaScript', 'React', 'Tailwind CSS', 'Three.js', 'Vercel'],
  },
  {
    id: 'backend',
    title: 'Back-End & Data',
    description:
      'Server-side fundamentals and on-device persistence — including the offline storage and ML inference layer in my capstone.',
    items: ['PHP', 'MySQL', 'Python', 'Java', 'Android', 'Room / SQLite', 'TensorFlow Lite'],
  },
  {
    id: 'foundations',
    title: 'IT Foundations',
    description:
      'Core systems knowledge from the IT curriculum paired with the day-to-day tooling needed on a real team.',
    items: ['Git / GitHub', 'Figma', 'Networking', 'Hardware', 'Troubleshooting', 'Documentation'],
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    num: '01',
    title: 'Scope it',
    description:
      "We agree on what's in and what's out before writing a line of code. Clear deliverables, zero surprises.",
  },
  {
    num: '02',
    title: 'Build it',
    description:
      'Semantic markup, structured styles, and focused tooling that earns its place — fast, accessible, and easy to maintain.',
  },
  {
    num: '03',
    title: 'Show it early',
    description:
      'You get a live preview URL to click through while work is in progress rather than one big reveal at the end.',
  },
  {
    num: '04',
    title: 'Hand it over',
    description:
      'Clean repository, a deployment you control, and a concise walkthrough — code you own with no lock-in.',
  },
] as const;

export const QUICK_FACTS: readonly QuickFact[] = [
  { label: 'Status', value: 'Open to OJT / internship', highlight: true },
  {
    label: 'Education',
    value: 'BS Information Technology — Don Honorio Ventura State University (Candaba)',
  },
  { label: 'Year', value: '4th year · Graduating' },
  { label: 'Based in', value: 'Candaba, Pampanga, Philippines · GMT+8' },
  { label: 'Availability', value: '2–4 hrs/day alongside studies' },
  { label: 'Languages', value: 'English · Filipino' },
] as const;
