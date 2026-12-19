import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { eyePositions, headPositions } from './pantherShape'

const PALETTE = {
  night: { body: '#15171f', key: '#8f7bff', rim: '#F2A65A', edge: '#F2A65A' },
  day: { body: '#1b1d26', key: '#a48cff', rim: '#FF8A3D', edge: '#E2661B' },
}

function Head({ reduced, theme }) {
  const group = useRef()
  const edgeMat = useRef()
  const ring = useRef()
  const c = PALETTE[theme] ?? PALETTE.night

  const { head, edges, eyes } = useMemo(() => {
    const head = new THREE.BufferGeometry()
    head.setAttribute('position', new THREE.BufferAttribute(headPositions(), 3))
    head.computeVertexNormals()
    const eyes = new THREE.BufferGeometry()
    eyes.setAttribute('position', new THREE.BufferAttribute(eyePositions(), 3))
    const edges = new THREE.EdgesGeometry(head, 1)
    return { head, edges, eyes }
  }, [])

  useEffect(() => () => [head, edges, eyes].forEach((g) => g.dispose()), [head, edges, eyes])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (reduced) return
    group.current.rotation.y = Math.sin(t * 0.6) * 0.55
    group.current.rotation.x = Math.sin(t * 0.4) * 0.08 - 0.05
    group.current.position.y = Math.sin(t * 0.9) * 0.03
    edgeMat.current.opacity = 0.35 + (Math.sin(t * 1.6) * 0.5 + 0.5) * 0.55
    ring.current.rotation.z = t * 0.25
  })

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[-2, 2, 3]} intensity={2.8} color={c.key} />
      <directionalLight position={[2.5, -0.5, 2]} intensity={1.6} color={c.rim} />
      <group ref={group} rotation={[-0.05, reduced ? 0.35 : 0, 0]}>
        <mesh geometry={head}>
          <meshStandardMaterial color={c.body} metalness={0.6} roughness={0.32} flatShading side={THREE.DoubleSide} />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial ref={edgeMat} color={c.edge} transparent opacity={0.6} toneMapped={false} />
        </lineSegments>
        <mesh geometry={eyes}>
          <meshBasicMaterial color={c.rim} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <mesh ref={ring} position={[0, 0, -0.3]}>
        <torusGeometry args={[1.12, 0.012, 6, 64, Math.PI * 1.6]} />
        <meshBasicMaterial color={c.edge} transparent opacity={0.45} toneMapped={false} />
      </mesh>
    </>
  )
}

/** Tiny standalone canvas. Renders only while on screen. */
const isSoftware = (gl) => {
  try {
    const ctx = gl.getContext()
    const ext = ctx.getExtension('WEBGL_debug_renderer_info')
    return /swiftshader|llvmpipe|software|basic render/i.test(String(ext ? ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL) : ''))
  } catch {
    return false
  }
}

export default function PantherEmblem({ reduced = false, theme = 'night', active = true }) {
  // Without a GPU, show a still pose instead of animating
  const [soft, setSoft] = useState(false)
  const still = reduced || soft
  return (
    <Canvas
      dpr={[1, 1.5]}
      onCreated={({ gl }) => isSoftware(gl) && setSoft(true)}
      frameloop={still ? 'demand' : active ? 'always' : 'never'}
      camera={{ position: [0, 0, 3.6], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
    >
      <Head reduced={still} theme={theme} />
    </Canvas>
  )
}
