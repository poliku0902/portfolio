import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_STACK, SITE, STATS } from '../data/portfolio';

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

            <h1 className="mt-5 font-serif text-[clamp(2.65rem,5.4vw,4.25rem)] leading-[1.03] font-normal tracking-[-0.025em] text-[var(--ink)]">
              I build fast websites and apps that work{' '}
              <em className="font-serif italic text-[var(--accent-ink)]">offline</em>.
            </h1>

            <p className="mt-5 max-w-[50ch] text-[15.5px] leading-[1.68] text-[var(--ink-secondary)] sm:text-[16.5px]">
              I&apos;m Joshua — a 4th-year Information Technology student at Don Honorio Ventura
              State University looking for my OJT/practicum. I ship responsive front-ends like Cloud
              Nine, interactive 3D interfaces, and an offline Android leaf-disease detector for my
              capstone.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 text-[14px] font-medium text-[var(--btn-primary-fg)] no-underline transition-colors hover:bg-[var(--btn-primary-bg-hover)]"
              >
                <span>See selected work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${SITE.email}?subject=OJT%20%2F%20CV%20Request`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-[14px] font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--ink)]"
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

          {/* Right column — crisp architectural preview collage */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[560px] pb-10 pl-8 sm:pb-12 sm:pl-14">
              {/* Browser frame — Cloud Nine */}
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
                className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] text-left shadow-[var(--shadow-frame)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
                  <span className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                  </span>
                  <span className="truncate font-mono text-[11px] text-[var(--ink-muted)]">
                    cloud-nine-milk-tea.vercel.app
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[var(--ink-muted)] opacity-60 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--stage-bg)]">
                  <picture>
                    <source
                      type="image/webp"
                      srcSet="/images/cloud-nine-hero-960.webp 960w, /images/cloud-nine-hero.webp 1280w"
                      sizes="(max-width: 1024px) 90vw, 520px"
                    />
                    <img
                      src="/images/cloud-nine-hero.png"
                      width={1280}
                      height={800}
                      fetchPriority="high"
                      alt="Cloud Nine Milk Tea editorial landing page — 'Whole-leaf tea, steeped slow & shaken to order.' beside a framed matcha pour photograph."
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </picture>
                </div>
              </button>

              {/* Inset phone frame — AgriSense */}
              <button
                type="button"
                onClick={() =>
                  onOpenImage({
                    src: '/images/agrisense-app.jpg',
                    alt: "AgriSense Android app home screen showing a harvest hero, 'Scan a Leaf' card, and disease reference guide.",
                    caption: 'AgriSense — Offline Android ML capstone',
                  })
                }
                aria-label="Enlarge AgriSense Android app screenshot"
                className="group absolute bottom-0 left-0 w-[98px] cursor-zoom-in overflow-hidden rounded-[20px] border-[4px] border-[#1c1a17] bg-[#1c1a17] shadow-[var(--shadow-float)] transition-transform duration-300 hover:-translate-y-1 sm:w-[116px] sm:rounded-[24px] sm:border-[5px]"
              >
                <img
                  src="/images/agrisense-app.jpg"
                  width={720}
                  height={1612}
                  alt="AgriSense Android app home screen showing the Scan a Leaf card and disease guide."
                  className="block aspect-[9/19.5] w-full rounded-[15px] object-cover object-top sm:rounded-[18px]"
                />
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
