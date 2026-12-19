import { motion } from 'motion/react'
import { profile } from '../../data/content'
import { ArrowDown } from '../ui/Icons'
import { EASE } from '../ui/Reveal'
import { container, mobilePanel } from '../ui/layout'

const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
})

export default function Hero() {
  return (
    <section id="hero" data-stage="0" aria-label="Introduction" className="relative flex min-h-svh items-end lg:items-center">
      <div className={`${container} pb-20 pt-[56svh] lg:py-32`}>
        <div className={`max-w-xl ${mobilePanel}`}>
          <motion.p {...rise(0.1)} className="font-display flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {profile.role}
          </motion.p>
          <motion.h1
            {...rise(0.2)}
            className="font-display mt-5 text-[clamp(2.6rem,7.5vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.035em] text-ink"
          >
            {profile.name}
          </motion.h1>
          <motion.p {...rise(0.32)} className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            {profile.bio}
          </motion.p>
          <motion.dl {...rise(0.44)} className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <div>
              <dt className="sr-only">Location</dt>
              <dd className="text-muted">{profile.location}</dd>
              <dd className="mt-1 text-xs text-muted/80">{profile.timezone}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">Availability</dt>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
              <dd className="text-ink">{profile.availability}</dd>
            </div>
          </motion.dl>
        </div>
      </div>
      <motion.a
        href="#approach"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink lg:flex"
      >
        Scroll <ArrowDown width={14} height={14} />
      </motion.a>
    </section>
  )
}
