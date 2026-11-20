import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SITE } from '../data/portfolio';
import { Reveal } from './Reveal';

function fallbackCopy(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    let success = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(SITE.email);
        success = true;
      } catch {
        success = fallbackCopy(SITE.email);
      }
    } else {
      success = fallbackCopy(SITE.email);
    }

    if (success) {
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 sm:px-12 sm:py-16">
            <div className="max-w-[600px]">
              <div className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--accent-ink)]">
                <span
                  aria-hidden="true"
                  className="status-dot h-2 w-2 rounded-full bg-[var(--status)]"
                />
                <span>05 / Available now</span>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.5vw,3.35rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--ink)]">
                Need an OJT who already ships?
              </h2>

              <p className="mt-5 text-[16px] leading-[1.7] text-[var(--ink-secondary)]">
                I&apos;m looking for an internship where I can contribute real work from day one,
                and I take on a small number of freelance front-end builds. Fastest reply is by
                email.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE.email}?subject=OJT%20or%20website%20project`}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-6 text-[14px] font-medium text-[var(--btn-primary-fg)] no-underline transition-colors hover:bg-[var(--btn-primary-bg-hover)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent px-5 text-[14px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--bg-subtle)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[var(--status)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <p
                role="status"
                aria-live="polite"
                className="mt-3 min-h-[1.25rem] font-mono text-[12px] text-[var(--status)]"
              >
                {copied ? 'Email copied to clipboard.' : ''}
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-6 font-mono text-[12px] text-[var(--ink-muted)]">
              <li>Response within 24 hours</li>
              <li>Open to remote or on-site</li>
              <li>
                <a
                  href={SITE.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:decoration-[var(--ink)]"
                >
                  <span>Figma</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                Candaba, Pampanga · {SITE.timezone}
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
