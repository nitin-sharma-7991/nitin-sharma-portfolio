import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'

const SPRING = { stiffness: 140, damping: 18, mass: 0.6 }

/**
 * Hardware-style ID plate for the profile photo.
 * Tilts in 3D toward the cursor, with the cut-out portrait moving on its own
 * parallax layer in front of the studio backdrop. Static with reduced motion.
 */
export default function PortraitCard({ src, name, role, status }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, SPRING)
  const sy = useSpring(py, SPRING)

  const rotateY = useTransform(sx, (v) => v * 14)
  const rotateX = useTransform(sy, (v) => v * -12)
  const subjectX = useTransform(sx, (v) => v * 14)
  const subjectY = useTransform(sy, (v) => v * 8)
  const ringX = useTransform(sx, (v) => v * -10)
  const ringY = useTransform(sy, (v) => v * -6)
  const glareX = useTransform(sx, (v) => `${50 + v * 80}%`)
  const glareY = useTransform(sy, (v) => `${40 + v * 80}%`)
  const glare = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgb(255 255 255 / 0.09), transparent 55%)`,
  )

  const onMove = (e) => {
    if (reduced) return
    const r = ref.current.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    px.set(0)
    py.set(0)
  }

  return (
    <div className="relative mx-auto w-full max-w-[340px]" style={{ perspective: 1100 }}>
      {/* soft accent halo behind the card */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[36px] bg-[radial-gradient(closest-side,var(--glow-strong),transparent)] blur-2xl"
      />
      <motion.figure
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduced ? undefined : { rotateX, rotateY }}
        className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-line bg-surface shadow-[var(--card-shadow)]"
      >
        {/* studio backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-[background] duration-700"
          style={{ background: 'var(--portrait-bg)' }}
        />
        <div aria-hidden="true" className="grid-backdrop absolute inset-0 opacity-70" />

        {/* gimbal ring echoing the 3D core */}
        <motion.div aria-hidden="true" className="absolute inset-0" style={reduced ? undefined : { x: ringX, y: ringY }}>
          <motion.svg
            viewBox="0 0 400 500"
            className="absolute inset-0 h-full w-full"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
          >
            <ellipse cx="200" cy="200" rx="150" ry="150" fill="none" className="stroke-accent" strokeOpacity="0.4" strokeWidth="1.2" />
            <ellipse cx="200" cy="200" rx="172" ry="58" fill="none" className="stroke-accent" strokeOpacity="0.25" strokeWidth="1" transform="rotate(-18 200 200)" />
            <circle cx="350" cy="200" r="3" className="fill-accent" />
          </motion.svg>
        </motion.div>

        {/* portrait on its own parallax layer */}
        <motion.img
          src={src}
          alt={`Portrait of ${name}`}
          width="800"
          height="1000"
          decoding="async"
          style={reduced ? undefined : { x: subjectX, y: subjectY }}
          className="absolute inset-x-0 bottom-0 h-full w-full scale-[1.06] object-cover object-top [filter:var(--photo-shadow)]"
        />

        {/* slow scan line */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
            initial={{ top: '0%', opacity: 0 }}
            animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 5.5, ease: 'easeInOut', repeat: Infinity, repeatDelay: 2.5 }}
          />
        )}

        {/* glare */}
        {!reduced && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glare }} />}

        {/* corner brackets */}
        {['left-3 top-3 border-l border-t', 'right-3 top-3 border-r border-t', 'left-3 bottom-3 border-l border-b', 'right-3 bottom-3 border-r border-b'].map(
          (pos) => (
            <span key={pos} aria-hidden="true" className={`absolute h-4 w-4 border-accent/70 ${pos}`} />
          ),
        )}

        {/* ID plate */}
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-base via-base/85 to-transparent px-5 pb-5 pt-16">
          <p className="font-display text-lg font-medium tracking-[-0.01em] text-ink">{name}</p>
          <p className="mt-0.5 text-xs text-muted">{role}</p>
          <p className="mt-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted">
            <span className="relative flex h-1.5 w-1.5">
              {!reduced && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />}
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            {status}
          </p>
        </figcaption>
      </motion.figure>
    </div>
  )
}
