import { approach } from '../../data/content'
import PantherMark from '../ui/PantherMark'
import Reveal from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import { container, h2, mobilePanel } from '../ui/layout'

export default function Approach({ theme }) {
  return (
    <section id="approach" data-stage="1" aria-labelledby="approach-title" className="relative flex min-h-svh items-center">
      <div className={`${container} pb-24 pt-[48svh] lg:py-32`}>
        <div className={`lg:ml-auto lg:max-w-[48%] ${mobilePanel}`}>
          <Reveal><SectionLabel index="02">Approach</SectionLabel></Reveal>
          <Reveal delay={0.08}>
            <h2 id="approach-title" className={`${h2} mt-5`}>{approach.title}</h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-base leading-relaxed text-muted">{approach.body}</p>
          </Reveal>
          <Reveal delay={0.22}>
            <figure className="relative mt-8 overflow-hidden rounded-2xl border border-line bg-surface/80 p-5 backdrop-blur-sm sm:p-6">
              <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-accent" />
              <figcaption className="font-display flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-muted">
                {/* bridge mark */}
                <svg viewBox="0 0 32 16" width="26" height="13" fill="none" aria-hidden="true" className="stroke-accent" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M2 14h28M4 14C8 4 24 4 28 14M10 14V8.5M16 14V6.8M22 14V8.5" />
                </svg>
                {approach.philosophy.label}
              </figcaption>
              <blockquote className="mt-4">
                <p className="text-[0.95rem] leading-relaxed text-muted">{approach.philosophy.body}</p>
                <div className="mt-4 flex items-center gap-4">
                  <PantherMark theme={theme} className="h-16 w-16 sm:h-[72px] sm:w-[72px]" />
                  <div>
                    <p className="font-display text-[clamp(1.1rem,2vw,1.35rem)] font-medium leading-snug tracking-[-0.01em] text-ink">
                      “{approach.philosophy.quote.lead}
                      <span className="text-accent">{approach.philosophy.quote.accent}</span>
                      {approach.philosophy.quote.tail}”
                    </p>
                    <p className="mt-1.5 text-xs text-muted">— {approach.philosophy.source}</p>
                  </div>
                </div>
              </blockquote>
            </figure>
          </Reveal>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {approach.focus.map((f, i) => (
              <Reveal as="li" key={f.k} delay={0.1 + i * 0.06} className="bg-surface/90 p-5">
                <p className="font-display text-xs text-accent">{f.k}</p>
                <h3 className="font-display mt-2 text-base font-medium text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
