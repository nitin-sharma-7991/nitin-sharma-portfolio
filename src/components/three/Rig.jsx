import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { pointer, sceneState } from '../../lib/sceneState'

const { damp } = THREE.MathUtils
const TAU = Math.PI * 2

/**
 * Three nested groups:
 *  stage -> scroll-driven position / scale (+ idle float)
 *  lean  -> cursor-tracking tilt (damped lerp)
 *  spin  -> scroll-driven rotation (+ slow idle rotation)
 */
export default function Rig({ children, reduced = false, calm = false }) {
  const stage = useRef()
  const lean = useRef()
  const spin = useRef()
  const idle = useRef(0)
  const ready = useRef(false)

  useFrame((state, delta) => {
    const dt = ready.current ? Math.min(delta, 0.05) : 1
    const { viewport, clock } = state
    // Match Tailwind's lg breakpoint (media queries include the scrollbar; the canvas does not)
    const narrow = window.innerWidth < 1024
    // Snap to the first stage on frame one, ease afterwards
    const k = !ready.current || reduced ? 1e4 : 3.2
    ready.current = true

    // Responsive framing: centred and lifted on small screens, side-by-side on desktop
    const fit = narrow ? Math.min(0.85, viewport.width / 5.2) : Math.min(0.9, viewport.height / 7)
    const tx = narrow ? 0 : sceneState.posX * (viewport.width / 2)
    const float = calm ? 0 : Math.sin(clock.elapsedTime * 0.8) * 0.06
    const ty = (narrow ? viewport.height * 0.2 : sceneState.posY) + float
    const ts = sceneState.scale * fit * (narrow ? 0.92 : 1)

    const s = stage.current
    s.position.x = damp(s.position.x, tx, k, dt)
    s.position.y = damp(s.position.y, ty, k, dt)
    s.scale.setScalar(damp(s.scale.x, ts, k, dt))

    // Slow idle rotation that winds back to the nearest full turn while scrolling,
    // so every scroll stage lands on its exact choreographed angle.
    if (!calm) {
      const scrolling = performance.now() - sceneState.lastScroll < 350
      idle.current = scrolling
        ? damp(idle.current, Math.round(idle.current / TAU) * TAU, 2.2, dt)
        : idle.current + dt * 0.1
    }

    const r = spin.current
    r.rotation.x = damp(r.rotation.x, sceneState.rotX, k, dt)
    r.rotation.y = damp(r.rotation.y, sceneState.rotY + idle.current, k, dt)

    const l = lean.current
    const leanK = calm ? 0 : 1
    l.rotation.x = damp(l.rotation.x, -pointer.y * 0.14 * leanK, 2.4, dt)
    l.rotation.y = damp(l.rotation.y, pointer.x * 0.22 * leanK, 2.4, dt)

    // On-demand mode: keep drawing until everything has eased into place
    if (calm) {
      const far =
        Math.abs(s.position.x - tx) > 1e-3 ||
        Math.abs(s.position.y - ty) > 1e-3 ||
        Math.abs(s.scale.x - ts) > 1e-3 ||
        Math.abs(r.rotation.x - sceneState.rotX) > 1e-3 ||
        Math.abs(r.rotation.y - (sceneState.rotY + idle.current)) > 1e-3 ||
        Math.abs(l.rotation.x) > 1e-3 ||
        Math.abs(l.rotation.y) > 1e-3
      if (far) state.invalidate()
    }
  })

  return (
    <group ref={stage}>
      <group ref={lean}>
        <group ref={spin}>{children}</group>
      </group>
    </group>
  )
}
