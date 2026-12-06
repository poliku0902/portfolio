import { ArrowRight, ArrowUpRight, Expand, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_STACK, SITE, STATS } from '../data/portfolio';
import { GitHubIcon } from './Icons';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface HeroProps {
  onOpenImage: (image: LightboxImage) => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero({ onOpenImage }: HeroProps) {
  return (
    <section className="relative pt-8 pb-12 sm:pt-12 sm:pb-18">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column — editorial copy */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
              <span
                aria-hidden="true"
                className="status-dot h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status)]"
              />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.07em] text-[var(--ink-secondary)] sm:text-[11px]">
                {SITE.availability}
              </span>
            </div>

            <h1 className="mt-5 font-serif text-[clamp(2.65rem,5.2vw,4.15rem)] leading-[1.03] font-normal tracking-[-0.025em] text-[var(--ink)]">
              I build fast,{' '}
              <em className="font-serif italic text-[var(--accent-ink)]">interactive</em> web apps
              &amp; interfaces.
            </h1>

            <p className="mt-5 max-w-[52ch] text-[15.5px] leading-[1.68] text-[var(--ink-secondary)] sm:text-[16.5px]">
              I&apos;m {SITE.name} — a 4th-year BSIT student at Don Honorio Ventura State University
              seeking a full-time 600-hour Frontend / Web Developer OJT. I ship interactive 3D
              interfaces like AURA One, responsive front-ends like Cloud Nine, and an offline
              Android ML capstone.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <a
                href="#work"
                className="group inline-flex h-10.5 items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 text-[13.5px] font-medium text-[var(--btn-primary-fg)] no-underline transition-colors hover:bg-[var(--btn-primary-bg-hover)]"
              >
                <span>See selected work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-10.5 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-[13.5px] font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--ink)]"
              >
                <GitHubIcon className="h-4 w-4 text-[var(--ink-secondary)]" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${SITE.email}?subject=OJT%20%2F%20CV%20Request`}
                className="inline-flex h-10.5 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-[13.5px] font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--ink)]"
              >
                <Mail className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                <span>Request CV / Email</span>
              </a>
            </div>

            <ul
              aria-label="Core technologies"
              className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[var(--border)] pt-5"
            >
              {HERO_STACK.map((item) => (
                <li
                  key={item}
                  className="font-mono text-[11.5px] tracking-[0.02em] text-[var(--ink-muted)] after:ml-2.5 after:text-[var(--border-strong)] after:content-['·'] last:after:content-none"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right column — live web apps showcase (AURA One + Cloud Nine) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[560px] pb-14 pl-5 sm:pb-20 sm:pl-10">
              {/* Primary browser frame — AURA One */}
              <button
                type="button"
                onClick={() =>
                  onOpenImage({
                    src: '/images/aura-one-desktop.webp',
                    alt: 'AURA One 3D studio headphone configurator showing monochrome Materials and Lighting controls beside rendered headphones.',
                    caption: 'AURA One — Interactive 3D studio headphone configurator',
                  })
                }
                aria-label="Enlarge AURA One 3D configurator preview"
                className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0b0b0a] text-left shadow-[var(--shadow-frame)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-2.5 border-b border-white/10 bg-[#141312] px-3.5 py-2.5">
                  <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  </span>
                  <span className="truncate font-mono text-[11px] text-white/65">
                    product-configurator-joshuwa1.vercel.app
                  </span>
                  <Expand
                    className="h-3.5 w-3.5 text-white/55 opacity-70 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0b0b0a]">
                  <img
                    src="/images/aura-one-desktop.webp"
                    width={1280}
                    height={800}
                    fetchPriority="high"
                    alt="AURA One 3D studio headphone configurator showing monochrome Materials and Lighting controls beside rendered headphones."
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </button>

              {/* Overlapping secondary browser card — Cloud Nine */}
              <button
                type="button"
                onClick={() =>
                  onOpenImage({
                    src: '/images/cloud-nine-hero.webp',
                    alt: "Cloud Nine Milk Tea editorial landing page — 'Whole-leaf tea, steeped slow & shaken to order.' beside a framed matcha pour photograph.",
                    caption: 'Cloud Nine Milk Tea — Minimalist front-end landing page',
                  })
                }
                aria-label="Enlarge Cloud Nine Milk Tea preview"
                className="group absolute bottom-0 left-0 w-[56%] max-w-[300px] cursor-zoom-in overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-left shadow-[var(--shadow-float)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-2xl"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 sm:px-3 sm:py-2">
                  <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]" />
                  </span>
                  <span className="truncate font-mono text-[9.5px] text-[var(--ink-muted)] sm:text-[10px]">
                    cloud-nine-milk-tea.vercel.app
                  </span>
                  <Expand
                    className="h-3 w-3 shrink-0 text-[var(--ink-muted)] opacity-60 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--stage-bg)]">
                  <picture>
                    <source
                      type="image/webp"
                      srcSet="/images/cloud-nine-hero-960.webp 960w, /images/cloud-nine-hero.webp 1280w"
                      sizes="(max-width: 640px) 54vw, 300px"
                    />
                    <img
                      src="/images/cloud-nine-hero.png"
                      width={1280}
                      height={800}
                      alt="Cloud Nine Milk Tea editorial landing page — 'Whole-leaf tea, steeped slow & shaken to order.' beside a framed matcha pour photograph."
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </picture>
                </div>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Hairline metric strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
          className="mt-12 grid grid-cols-2 gap-y-6 border-y border-[var(--border)] py-7 sm:mt-14 sm:grid-cols-4 sm:gap-x-8"
          aria-label="At a glance"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-serif text-[2rem] leading-none tracking-[-0.02em] text-[var(--ink)] sm:text-[2.35rem]">
                {stat.value}
              </span>
              <span className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
