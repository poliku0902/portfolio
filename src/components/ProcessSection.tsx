import { PROCESS_STEPS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function ProcessSection() {
  return (
    <section id="process" className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 pb-12 sm:flex-row sm:items-end sm:justify-between sm:pb-14">
            <div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--accent-ink)]">
                03 / How I work
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--ink)]">
                Small scope, clean handoff
              </h2>
            </div>
            <p className="max-w-[42ch] text-[15px] leading-[1.65] text-[var(--ink-muted)]">
              The same four steps whether it&apos;s a freelance build or a team project — you always
              know what you&apos;re getting and when.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 0.05}>
              <div className="border-t border-[var(--border-strong)] pt-5">
                <span className="font-mono text-[12px] tracking-[0.08em] text-[var(--accent-ink)]">
                  {step.num}
                </span>
                <h3 className="mt-3 font-serif text-[1.45rem] leading-tight font-normal text-[var(--ink)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[var(--ink-secondary)]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
