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
  kind: 'browser-picture' | 'phone' | 'video' | 'quickbite-svg';
  src?: string;
  mp4Src?: string;
  webmSrc?: string;
  posterSrc?: string;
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

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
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
  primaryLink?: ProjectLink;
  sourceLink?: ProjectLink;
  note?: string;
  media: ProjectMedia;
}

export interface SkillGroup {
  id: 'shipped' | 'foundation';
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
  name: 'Joshua Romero Silvestre',
  shortName: 'Joshua Silvestre',
  role: 'Frontend & Web Developer',
  email: 'ppoliku11@gmail.com',
  githubUrl: 'https://github.com/poliku0902',
  repoUrl: 'https://github.com/poliku0902/portfolio',
  location: 'Candaba, Pampanga, Philippines',
  timezone: 'GMT+8',
  availability: '4th-year BSIT · Open for 600-hour OJT',
  figmaUrl: 'https://www.figma.com/design/QeuTpMKkyHdWyr0pcTkxgf/quickbite',
  liveUrl: 'https://joshua-silvestre.vercel.app',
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
  'Vite',
  'Tailwind CSS',
  'Three.js',
  'Zustand',
  'Java / Android',
  'Figma',
  'Git & GitHub',
  'Vercel',
] as const;

export const STATS: readonly StatItem[] = [
  { value: '04', label: 'Featured projects' },
  { value: '02', label: 'Live web builds' },
  { value: '600h', label: 'Full-time OJT ready' },
  { value: '10', label: 'App screens designed' },
] as const;

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'aura-one',
    index: '01',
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
    sourceLink: {
      label: 'Source code',
      href: 'https://github.com/poliku0902/product-configurator',
      external: true,
    },
    media: {
      kind: 'video',
      webmSrc: '/images/aura-one-demo.webm',
      mp4Src: '/images/aura-one-demo.mp4',
      posterSrc: '/images/aura-one-desktop.webp',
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
    index: '02',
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
    sourceLink: {
      label: 'Source code',
      href: 'https://github.com/poliku0902/cloud-nine-milk-tea',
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
    id: 'agrisense',
    index: '03',
    category: 'Capstone',
    role: 'Sole Android Dev · Team of 5',
    domain: 'Android · ML',
    title: 'AgriSense',
    subtitle: 'Offline Leaf-Disease Detection',
    description:
      'Final-year BSIT capstone for farmers in Candaba, Pampanga: an offline Android app that photographs a sweet potato leaf and classifies five diseases — including SPVD (camote kulot) — with an on-device TensorFlow Lite CNN. As the sole Android developer on a five-person team, I built the mobile app end-to-end.',
    highlights: [
      {
        lead: 'Sole Android developer — built the app end-to-end.',
        body: 'Implemented the complete Java/Android codebase including UI screens, camera/gallery scan flow, on-device TensorFlow Lite integration, Room database, and WorkManager sync.',
      },
      {
        lead: 'Fully offline by design.',
        body: 'The TFLite model pipeline, disease reference guide, and scan history all ship inside the APK so field work never depends on signal.',
      },
      {
        lead: 'Queued field reporting via WorkManager.',
        body: 'Unrecognised leaves queue an email report to the Agriculture Office and dispatch automatically once back online, verified on physical Android hardware.',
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
      height: 1244,
      alt: "AgriSense Android app home screen showing a sweet potato harvest hero and the offline 'Scan a Leaf' card.",
      caption: 'AgriSense — Offline Android home screen',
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
        body: 'Onboarding, login, register, home, menu, cart, orders, transactions, profile, and settings — all driven by shared colour, type, and spacing tokens.',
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
    id: 'shipped',
    title: 'Shipped in Live & Public Repos',
    description:
      'The core frontend stack powering my live Vercel deployments and public GitHub repositories — strictly typed, accessible, and built with modern tooling.',
    items: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Three.js',
      'Zustand',
      'Motion',
      'Git / GitHub',
      'Vercel',
      'Figma',
    ],
  },
  {
    id: 'foundation',
    title: 'Capstone & Academic Foundation',
    description:
      'On-device Android & ML engineering from my BSIT capstone paired with back-end and IT fundamentals from university coursework.',
    items: [
      'Java',
      'Android',
      'TensorFlow Lite',
      'Room / SQLite',
      'PHP',
      'MySQL',
      'Python',
      'Networking & Troubleshooting',
    ],
  },
] as const;

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    num: '01',
    title: 'Clarify the goal',
    description:
      'Align on user flows, edge cases, and acceptance criteria before writing code so tasks stay clear and predictable.',
  },
  {
    num: '02',
    title: 'Build typed & accessible',
    description:
      'Semantic HTML, strict TypeScript, responsive styles, and keyboard-first accessibility — maintainable code teammates can read easily.',
  },
  {
    num: '03',
    title: 'Verify early & often',
    description:
      'Share live preview builds and test desktop/mobile layouts, dark/light contrast, and core interactions before requesting review.',
  },
  {
    num: '04',
    title: 'Document & ship cleanly',
    description:
      'Focused commits, concise READMEs, and clean pull requests so reviewers and teammates can pick up the work without friction.',
  },
] as const;

export const QUICK_FACTS: readonly QuickFact[] = [
  { label: 'Status', value: 'Open for 600-hour OJT / internship', highlight: true },
  { label: 'Target role', value: 'Frontend / Web Developer OJT' },
  {
    label: 'Education',
    value: 'BS Information Technology — Don Honorio Ventura State University (Candaba)',
  },
  { label: 'Year', value: '4th year · Graduating' },
  { label: 'Based in', value: 'Candaba, Pampanga, Philippines · GMT+8' },
  { label: 'Availability', value: 'Full-time (600 hrs) · Remote, hybrid, or on-site' },
  { label: 'Languages', value: 'English · Filipino' },
] as const;
