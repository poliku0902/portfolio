import { Code2, Database, Terminal } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolio';
import { Reveal } from './Reveal';

const ICONS: Record<SkillGroup['id'], typeof Code2> = {
  frontend: Code2,
  backend: Database,
  foundations: Terminal,
};

export function SkillsSection() {
  return (
    <section id="skills" className="bg-[var(--bg-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-[1080px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 pb-12 sm:flex-row sm:items-end sm:justify-between sm:pb-14">
            <div>
              <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--accent-ink)]">
                02 / Skills
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,4.2vw,3.15rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[var(--ink)]">
                What I work with
              </h2>
            </div>
            <p className="max-w-[40ch] text-[15px] leading-[1.65] text-[var(--ink-muted)]">
              Everything listed here is something I&apos;ve actually shipped with on a project — not
              a resume checklist.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICONS[group.id];
            return (
              <Reveal key={group.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--ink)]">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-[1.5rem] leading-tight font-normal text-[var(--ink)]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-[var(--ink-secondary)]">
                    {group.description}
                  </p>
                  <ul
                    aria-label={`${group.title} skills`}
                    className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4"
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
