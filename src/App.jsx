import { lazy, Suspense, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { useScrollStory } from './hooks/useScrollStory'
import { useWebGLSupport } from './hooks/useWebGLSupport'
import { useTheme } from './hooks/useTheme'
import Backdrop from './components/ui/Backdrop'
import CoreFallback from './components/ui/CoreFallback'
import Header from './components/ui/Header'
import StageRail from './components/ui/StageRail'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Approach from './components/sections/Approach'
import Stack from './components/sections/Stack'
import Work from './components/sections/Work'
import Contact from './components/sections/Contact'

// The whole 3D bundle (three, R3F, drei) loads in its own chunk.
const Experience = lazy(() => import('./components/three/Experience'))

/**
 * Start the 3D scene once the visitor engages: on the first scroll/pointer/touch/key,
 * or a few seconds after load if they don't. The SVG core shows until then,
 * so text and layout paint first.
 */
function useDeferredStart() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let idleId
    let timer
    const go = () => setReady(true)
    const events = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart']
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }))
    // No interaction yet: start anyway once the page has been idle for a few seconds
    const schedule = () => {
      timer = setTimeout(() => {
        if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(go, { timeout: 2000 })
        else go()
      }, 3500)
    }
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })
    return () => {
      events.forEach((e) => window.removeEventListener(e, go))
      window.removeEventListener('load', schedule)
      if (idleId) window.cancelIdleCallback?.(idleId)
      clearTimeout(timer)
    }
  }, [])
  return ready
}

export default function App() {
  const reduced = usePrefersReducedMotion()
  const webgl = useWebGLSupport() === 'gpu'
  const [active, setActive] = useState(0)
  const { theme, toggle } = useTheme()
  const start3d = useDeferredStart()

  useScrollStory({ reduced, onStageChange: setActive })

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <Backdrop />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        {webgl && start3d ? (
          <Suspense fallback={<CoreFallback still={reduced} />}>
            <Experience reduced={reduced} theme={theme} />
          </Suspense>
        ) : (
          <CoreFallback still={!webgl || reduced} />
        )}
      </div>

      <Header theme={theme} onToggleTheme={toggle} />
      <StageRail active={active} />

      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Approach theme={theme} />
        <Stack />
        <Work />
        <Contact />
      </main>
    </MotionConfig>
  )
}
