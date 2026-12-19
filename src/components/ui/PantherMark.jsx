import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { OUTLINE, P } from '../three/pantherShape'

const PantherEmblem = lazy(() => import('../three/PantherEmblem'))

const toSvg = ([x, y]) => `${(50 + x * 34).toFixed(1)},${(50 - y * 34).toFixed(1)}`
const outline = [...OUTLINE.map((k) => P[k]), ...[...OUTLINE].reverse().slice(1, -1).map((k) => [-P[k][0], P[k][1]])]

/** Static geometric fallback: same silhouette as the 3D emblem. */
function PantherSvg() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <polygon points={outline.map(toSvg).join(' ')} className="fill-ink/85 stroke-accent" strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points={[[0.21, 0.045], [0.52, 0.085], [0.35, -0.025]].map(toSvg).join(' ')} className="fill-accent" />
      <polygon points={[[-0.21, 0.045], [-0.52, 0.085], [-0.35, -0.025]].map(toSvg).join(' ')} className="fill-accent" />
    </svg>
  )
}

const hasWebGL = () => {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

/**
 * Small original low-poly panther emblem (not the Marvel logo or mask).
 * WebGL with a slow turn and pulsing accent edges; SVG fallback otherwise.
 */
export default function PantherMark({ theme, className = '' }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [webgl] = useState(hasWebGL)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '120px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`relative shrink-0 ${className}`} aria-hidden="true">
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,var(--glow-strong),transparent)] blur-md" />
      {webgl && visible ? (
        <Suspense fallback={<PantherSvg />}>
          <PantherEmblem reduced={!!reduced} theme={theme} active={visible} />
        </Suspense>
      ) : (
        <PantherSvg />
      )}
    </div>
  )
}
