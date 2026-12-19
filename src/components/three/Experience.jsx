import { useEffect, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import { motion } from 'motion/react'
import Rig from './Rig'
import ModularCore from './ModularCore'
import { pointer, sceneState } from '../../lib/sceneState'

/** Procedural studio lighting: no HDR files are downloaded. Day adds colourful reflections. */
function Studio({ theme }) {
  const day = theme === 'day'
  return (
    <>
      <ambientLight intensity={day ? 0.9 : 0.4} />
      <directionalLight position={[4, 6, 5]} intensity={day ? 2.6 : 2.2} color={day ? '#fff4ea' : '#ffffff'} />
      <directionalLight position={[-5, -2, -4]} intensity={day ? 0.9 : 0.5} color={day ? '#b9a6ff' : '#F2A65A'} />
      <Environment key={theme} resolution={64} frames={1}>
        <Lightformer form="rect" intensity={5} color={day ? '#fff1e4' : '#ffffff'} position={[0, 5, -6]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={3} color={day ? '#ffb38a' : '#ffffff'} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2.4} color={day ? '#a9d4ff' : '#ffffff'} position={[6, -1, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color={day ? '#ffd6e8' : '#ffffff'} position={[3, 2, 8]} scale={[6, 4, 1]} />
        <Lightformer form="ring" color="#F2A65A" intensity={1.5} position={[0, -4, 4]} scale={3} />
      </Environment>
    </>
  )
}

/** In on-demand mode, wake the renderer when the page scrolls. */
function InvalidateOnScroll() {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    const on = () => invalidate()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [invalidate])
  return null
}

/** Software WebGL (no GPU) cannot keep up with a continuous render loop. */
function isSoftwareRenderer(gl) {
  try {
    const ctx = gl.getContext()
    const ext = ctx.getExtension('WEBGL_debug_renderer_info')
    const name = ext ? ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL) : ctx.getParameter(ctx.RENDERER)
    return /swiftshader|llvmpipe|software|basic render/i.test(String(name))
  } catch {
    return false
  }
}

export default function Experience({ reduced = false, theme = 'night' }) {
  // "calm" = render only when something changes (scroll, theme, settling motion).
  // Used for reduced motion, software rendering, or when the device can't hold the frame rate.
  const [lowPower, setLowPower] = useState(false)
  const calm = reduced || lowPower

  useEffect(() => {
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    const onLeave = () => {
      pointer.x = 0
      pointer.y = 0
    }
    const onScroll = () => {
      sceneState.lastScroll = performance.now()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <motion.div
      className="absolute inset-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Canvas
        dpr={lowPower ? 1 : [1, 1.5]}
        frameloop={calm ? 'demand' : 'always'}
        camera={{ position: [0, 0, 8], fov: 35, near: 0.1, far: 50 }}
        gl={{ antialias: !lowPower, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => isSoftwareRenderer(gl) && setLowPower(true)}
      >
        {!calm && <PerformanceMonitor flipflops={1} onDecline={() => setLowPower(true)} />}
        {calm && <InvalidateOnScroll />}
        <Studio theme={theme} />
        <Rig reduced={reduced} calm={calm}>
          <ModularCore reduced={reduced} calm={calm} theme={theme} />
        </Rig>
      </Canvas>
    </motion.div>
  )
}
