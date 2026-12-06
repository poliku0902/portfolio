import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE } from '../data/portfolio';
import { GitHubIcon } from './Icons';

export function Footer() {
  const year = new Date().getFullYear();
  const liveHost = SITE.liveUrl.replace(/^https?:\/\//, '');

  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="mx-auto flex max-w-[1080px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <p className="text-[13px] text-[var(--ink-muted)]">
          © {year} {SITE.name} ·{' '}
          <a
            href={SITE.liveUrl}
            className="text-[var(--ink-secondary)] no-underline transition-colors hover:text-[var(--ink)]"
          >
            {liveHost}
          </a>
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-[13px]">
          <a
            href="#work"
            className="text-[var(--ink-muted)] no-underline transition-colors hover:text-[var(--ink)]"
          >
            Work
          </a>
          <a
            href="#skills"
            className="text-[var(--ink-muted)] no-underline transition-colors hover:text-[var(--ink)]"
          >
            Skills
          </a>
          <a
            href="#about"
            className="text-[var(--ink-muted)] no-underline transition-colors hover:text-[var(--ink)]"
          >
            About
          </a>
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] no-underline transition-colors hover:text-[var(--ink)]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={SITE.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[var(--ink-muted)] no-underline transition-colors hover:text-[var(--ink)]"
          >
            <span>Source</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-[var(--ink)] no-underline transition-colors hover:text-[var(--accent-ink)]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className="fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-md transition-colors hover:border-[var(--ink)] sm:right-7 sm:bottom-7"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
