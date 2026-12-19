import { motion } from 'motion/react'
import { STAGES } from '../../lib/sceneState'

export default function StageRail({ active }) {
  return (
    <nav aria-label="Story progress" className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <ol className="flex flex-col gap-4">
        {STAGES.map((s, i) => {
          const on = i === active
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? 'step' : undefined}
                className="group flex items-center justify-end gap-3"
              >
                <span
                  className={`font-display text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    on ? 'text-ink' : 'text-transparent group-hover:text-muted group-focus-visible:text-muted'
                  }`}
                >
                  {s.label}
                </span>
                <span className="font-display w-5 text-right text-[11px] text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className="relative h-px w-6 bg-line">
                  {on && (
                    <motion.span
                      layoutId="rail-active"
                      className="absolute inset-0 bg-accent"
                      transition={{ type: 'spring', stiffness: 300, damping: 34 }}
                    />
                  )}
                </span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
