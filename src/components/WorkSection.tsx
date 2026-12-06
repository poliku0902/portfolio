import { ArrowUpRight, Expand } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import type { LightboxImage } from './Hero';
import { GitHubIcon } from './Icons';
import { QuickBitePreview } from './QuickBitePreview';
import { Reveal } from './Reveal';

interface WorkSectionProps {
  onOpenImage: (image: LightboxImage) => void;
}

function ProjectVisual({
  project,
  onOpenImage,
}: {
  project: ProjectItem;
  onOpenImage: (image: LightboxImage) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { media } = project;

  const triggerZoom = () => {
    const zoomSrc = media.fullSrc ?? media.src ?? media.staticSrc;
    if (!media.zoomable || !zoomSrc) return;
    onOpenImage({
      src: zoomSrc,
      alt: media.alt,
      caption: media.caption,
    });
  };

  if (media.kind === 'quickbite-svg') {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--stage-bg)] p-4 sm:p-6">
        <QuickBitePreview />
      </div>
    );
  }

  if (media.kind === 'phone') {
    return (
      <button
        type="button"
        onClick={triggerZoom}
        aria-label={`Enlarge ${project.title} screenshot`}
        className="group relative flex aspect-[16/10] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--stage-bg)] p-5 text-left transition-colors hover:border-[var(--border-strong)]"
      >
        <div className="h-full max-h-[300px] overflow-hidden rounded-[22px] border-[5px] border-[#1c1a17] bg-[#1c1a17] shadow-[var(--shadow-float)] transition-transform duration-300 group-hover:scale-[1.02]">
          <img
            src={media.src}
            width={media.width}
            height={media.height}
            loading="lazy"
            alt={media.alt}
            className="h-full w-auto rounded-[16px] object-cover object-top"
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
      </button>
    );
  }

  if (media.kind === 'video') {
    const useStatic = Boolean(prefersReducedMotion && media.staticSrc);
    return (
      <button
        type="button"
        onClick={triggerZoom}
        aria-label={`Enlarge ${project.title} preview`}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0b0b0a] text-left transition-colors hover:border-[var(--border-strong)]"
      >
        {media.browserUrl && (
          <div className="flex items-center justify-between gap-2.5 border-b border-white/10 bg-[#141312] px-3.5 py-2">
            <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </span>
            <span className="truncate font-mono text-[11px] text-white/60">{media.browserUrl}</span>
            <span className="w-6" aria-hidden="true" />
          </div>
        )}
        <div className={`${useStatic ? 'aspect-[16/10]' : 'aspect-video'} w-full overflow-hidden`}>
          {useStatic ? (
            <img
              src={media.staticSrc}
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
              alt={media.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster={media.posterSrc}
              width={media.width}
              height={media.height}
              aria-label={media.alt}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            >
              {media.webmSrc && <source src={media.webmSrc} type="video/webm" />}
              {media.mp4Src && <source src={media.mp4Src} type="video/mp4" />}
            </video>
          )}
        </div>
        <span
          aria-hidden="true"
          className="absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={triggerZoom}
      aria-label={`Enlarge ${project.title} preview`}
      className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-left transition-colors hover:border-[var(--border-strong)]"
    >
      {media.browserUrl && (
        <div className="flex items-center justify-between gap-2.5 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2">
          <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          </span>
          <span className="truncate font-mono text-[11px] text-[var(--ink-muted)]">
            {media.browserUrl}
          </span>
          <span className="w-6" aria-hidden="true" />
        </div>
      )}
      <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--stage-bg)]">
        <picture>
          {media.webpSrcSet && (
            <source type="image/webp" srcSet={media.webpSrcSet} sizes={media.webpSizes} />
          )}
          <img
            src={media.src}
            width={media.width}
            height={media.height}
            loading="lazy"
            alt={media.alt}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </picture>
      </div>
      <span
        aria-hidden="true"
        className="absolute right-3.5 bottom-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <Expand className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

export function WorkSection({ onOpenImage }: WorkSectionProps) {
  return (
    <section id="work" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 pb-12 sm:flex-row sm:items-end sm:justify-between sm:pb-16">
            <div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--accent-ink)]">
                01 / Selected work
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--ink)]">
                Things I&apos;ve built
              </h2>
            </div>
            <p className="max-w-[44ch] text-[15px] leading-[1.65] text-[var(--ink-muted)]">
              Four projects across four domains — a real-time 3D configurator, a pure front-end
              brand landing page, an offline Android ML capstone, and a ten-screen mobile UI system.
            </p>
          </div>
        </Reveal>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {PROJECTS.map((project) => (
            <Reveal key={project.id}>
              <article className="grid grid-cols-1 items-start gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
                <div className="lg:sticky lg:top-24 lg:col-span-6">
                  <ProjectVisual project={project} onOpenImage={onOpenImage} />
                </div>

                <div className="flex flex-col lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                    <span className="text-[var(--accent-ink)]">{project.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.domain}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-[1.85rem] leading-[1.12] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[2.1rem]">
                    {project.title}{' '}
                    <span className="text-[var(--ink-muted)]">— {project.subtitle}</span>
                  </h3>

                  <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--ink-secondary)]">
                    {project.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-l border-[var(--border-strong)] pl-4">
                    {project.highlights.map((item) => (
                      <li
                        key={item.lead}
                        className="text-[14px] leading-[1.6] text-[var(--ink-muted)]"
                      >
                        <strong className="font-medium text-[var(--ink)]">{item.lead}</strong>{' '}
                        {item.body}
                      </li>
                    ))}
                  </ul>

                  <ul
                    aria-label={`${project.title} technologies`}
                    className="mt-6 flex flex-wrap gap-1.5"
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    {project.primaryLink && (
                      <a
                        href={project.primaryLink.href}
                        target={project.primaryLink.external ? '_blank' : undefined}
                        rel={project.primaryLink.external ? 'noopener noreferrer' : undefined}
                        className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--btn-primary-bg)] px-5 text-[13.5px] font-medium text-[var(--btn-primary-fg)] no-underline transition-colors hover:bg-[var(--btn-primary-bg-hover)]"
                      >
                        <span>{project.primaryLink.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                    {project.sourceLink && (
                      <a
                        href={project.sourceLink.href}
                        target={project.sourceLink.external ? '_blank' : undefined}
                        rel={project.sourceLink.external ? 'noopener noreferrer' : undefined}
                        className="group inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4.5 text-[13.5px] font-medium text-[var(--ink)] no-underline transition-colors hover:border-[var(--ink)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
                        <span>{project.sourceLink.label}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                    {project.note && (
                      <span className="font-mono text-[11.5px] text-[var(--ink-muted)]">
                        {project.note}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
