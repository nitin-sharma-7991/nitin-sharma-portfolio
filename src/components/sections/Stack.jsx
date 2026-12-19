import { stack } from '../../data/content'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import { container, h2, mobilePanel } from '../ui/layout'

export default function Stack() {
  return (
    <section id="stack" data-stage="2" aria-labelledby="stack-title" className="relative flex min-h-svh items-center">
      <div className={`${container} pb-24 pt-[48svh] lg:py-32`}>
        <div className={`lg:max-w-[50%] ${mobilePanel}`}>
          <Reveal><SectionLabel index="03">Stack &amp; Craft</SectionLabel></Reveal>
          <Reveal delay={0.08}>
            <h2 id="stack-title" className={`${h2} mt-5`}>
              Four layers. <span className="text-accent">One core.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
              Like the system beside it, my work is modular: each plate is a layer I own end to end, held together by a
              core of fundamentals that does not change with the framework of the year.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {stack.map((s, i) => (
              <Reveal key={s.group} delay={0.1 + i * 0.07} className="rounded-2xl border border-line bg-surface/80 p-5 backdrop-blur-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-base font-medium text-ink">{s.group}</h3>
                  <span className="font-display text-[10px] uppercase tracking-[0.2em] text-accent/80">{s.layer}</span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <li key={it} className="rounded-md bg-ink/[0.04] px-2 py-1 text-xs text-muted">
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
