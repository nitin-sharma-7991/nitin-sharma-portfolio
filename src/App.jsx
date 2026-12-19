import { lazy, Suspense, useState } from 'react'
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

export default function App() {
  const reduced = usePrefersReducedMotion()
  const webgl = useWebGLSupport()
  const [active, setActive] = useState(0)
  const { theme, toggle } = useTheme()

  useScrollStory({ reduced, onStageChange: setActive })

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <Backdrop />

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        {webgl ? (
          <Suspense fallback={<CoreFallback still={reduced} />}>
            <Experience reduced={reduced} theme={theme} />
          </Suspense>
        ) : (
          <CoreFallback still />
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
