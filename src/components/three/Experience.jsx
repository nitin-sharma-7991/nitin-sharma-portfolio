import { useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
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
      <Environment key={theme} resolution={128} frames={1}>
        <Lightformer form="rect" intensity={5} color={day ? '#fff1e4' : '#ffffff'} position={[0, 5, -6]} scale={[10, 3, 1]} />
        <Lightformer form="rect" intensity={3} color={day ? '#ffb38a' : '#ffffff'} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2.4} color={day ? '#a9d4ff' : '#ffffff'} position={[6, -1, 1]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={1.6} color={day ? '#ffd6e8' : '#ffffff'} position={[3, 2, 8]} scale={[6, 4, 1]} />
        <Lightformer form="ring" color="#F2A65A" intensity={1.5} position={[0, -4, 4]} scale={3} />
      </Environment>
    </>
  )
}

export default function Experience({ reduced = false, theme = 'night' }) {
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
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 35, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Studio theme={theme} />
        <Rig reduced={reduced}>
          <ModularCore reduced={reduced} theme={theme} />
        </Rig>
      </Canvas>
    </motion.div>
  )
}
