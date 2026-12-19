import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { STAGES, pickStage, sceneState } from '../lib/sceneState'

gsap.registerPlugin(ScrollTrigger)

/**
 * 5-stage scroll story. Each [data-stage] section drives the model from the previous
 * stage to its own as it scrolls into view (0% hero, 25% approach, 50% exploded stack,
 * 75% reassembled work, 100% contact).
 * With reduced motion, stages switch directly with no scrubbed in-between motion.
 */
export function useScrollStory({ reduced, onStageChange }) {
  useEffect(() => {
    let ctx
    // Set up after the first paint so measuring the sections doesn't block rendering
    const raf = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('[data-stage]')

      sections.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (!self.isActive) return
            onStageChange?.(i)
            if (reduced) Object.assign(sceneState, pickStage(STAGES[i]))
          },
        })

        if (i === 0 || reduced) return

        gsap.fromTo(sceneState, pickStage(STAGES[i - 1]), {
          ...pickStage(STAGES[i]),
          ease: 'power2.inOut',
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'top 30%',
            scrub: 1.2,
          },
        })
      })
    })

      document.fonts?.ready.then(() => ScrollTrigger.refresh())
    })
    return () => {
      cancelAnimationFrame(raf)
      ctx?.revert()
    }
  }, [reduced, onStageChange])
}
