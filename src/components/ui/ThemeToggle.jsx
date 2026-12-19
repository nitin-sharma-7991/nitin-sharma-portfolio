import { AnimatePresence, motion } from 'motion/react'

const Sun = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
  </svg>
)
const Moon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
  </svg>
)

/** Pill switch: Night (studio dark) / Day (colourful light). */
export default function ThemeToggle({ theme, onToggle }) {
  const isDay = theme === 'day'
  return (
    <button
      type="button"
      onClick={onToggle}
      role="switch"
      aria-checked={isDay}
      aria-label={isDay ? 'Day theme on. Switch to night theme' : 'Night theme on. Switch to day theme'}
      title={isDay ? 'Switch to night' : 'Switch to day'}
      className="relative flex h-9 w-[68px] shrink-0 items-center rounded-full border border-line bg-surface/70 p-1 transition-colors hover:border-accent/50"
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 34 }}
        className={`grid h-7 w-7 place-items-center rounded-full text-surface shadow-sm ${isDay ? 'ml-auto' : ''}`}
        style={{ background: isDay ? 'linear-gradient(135deg,#FFB347,#F2575E)' : 'var(--color-accent)' }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25 }}
            className="grid place-items-center"
          >
            {isDay ? <Sun /> : <Moon />}
          </motion.span>
        </AnimatePresence>
      </motion.span>
      <span className={`pointer-events-none absolute text-muted ${isDay ? 'left-2.5' : 'right-2.5'}`} aria-hidden="true">
        {isDay ? <Moon /> : <Sun />}
      </span>
    </button>
  )
}
