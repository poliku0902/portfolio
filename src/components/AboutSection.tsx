import { QUICK_FACTS, SITE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="bg-[var(--bg-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--accent-ink)]">
              04 / About
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--ink)]">
              Hi, I&apos;m {SITE.name}.
            </h2>

            <div className="mt-6 space-y-5 text-[16px] leading-[1.75] text-[var(--ink-secondary)]">
              <p>
                I&apos;m a graduating 4th-year BS Information Technology student at Don Honorio
                Ventura State University — Candaba Campus — focused on frontend and web
                development. I care about turning clear designs into fast, accessible interfaces
                built with React, TypeScript, and Tailwind CSS.
              </p>
              <p>
                I&apos;m actively seeking a full-time 600-hour OJT / internship slot — remote,
                hybrid, or on-site — where I can contribute real work alongside an engineering team.
                On our five-person capstone team, I built the AgriSense Android app end-to-end, and
                on the web I&apos;ve shipped AURA One and Cloud Nine on Vercel. Hand me a codebase
                and I&apos;ll get up to speed fast.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <aside
              aria-label="Quick facts"
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7"
            >
              <h3 className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                Quick facts
              </h3>
              <dl className="mt-5 divide-y divide-[var(--border)]">
                {QUICK_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-1 gap-1 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-[110px_1fr] sm:gap-3"
                  >
                    <dt className="font-mono text-[11.5px] uppercase tracking-[0.05em] text-[var(--ink-muted)]">
                      {fact.label}
                    </dt>
                    <dd className="m-0 text-[14px] leading-[1.55] text-[var(--ink)]">
                      {fact.highlight ? (
                        <span className="inline-flex items-center gap-2 font-medium text-[var(--ink)]">
                          <span
                            aria-hidden="true"
                            className="status-dot h-2 w-2 rounded-full bg-[var(--status)]"
                          />
                          {fact.value}
                        </span>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
