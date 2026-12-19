import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sceneState } from '../../lib/sceneState'

const ACCENT = '#F2A65A'

/**
 * Material palettes per theme. Night: dark anodized hardware.
 * Day: warm ceramic-white housing with saturated copper rings.
 */
const PALETTES = {
  night: {
    housing: ['#3a3e49', 0.7, 0.34], edge: ['#555a66', 0.85, 0.24], plate: ['#262a33', 0.6, 0.42],
    plateDetail: ['#323641', 0.7, 0.3], ring: ['#F2A65A', 1, 0.3], accent: '#F2A65A',
  },
  day: {
    housing: ['#eceae6', 0.25, 0.42], edge: ['#c9ccd4', 0.8, 0.22], plate: ['#fbfaf8', 0.1, 0.5],
    plateDetail: ['#e6e3de', 0.2, 0.4], ring: ['#F08A3C', 1, 0.24], accent: '#FF7A2E',
  },
}
const SOLID_KEYS = ['housing', 'edge', 'plate', 'plateDetail', 'ring']
const H = 1 // housing half-extent
const T = 0.12 // frame beam thickness
const { damp } = THREE.MathUtils

/* ---------- shared geometry + materials (created once, disposed on unmount) ---------- */

function useKit() {
  const kit = useMemo(() => {
    const geometries = {
      beam: new THREE.BoxGeometry(2 * H - T, T, T),
      corner: new THREE.OctahedronGeometry(T * 0.95, 0),
      cap: new THREE.BoxGeometry(2 * H - T * 0.6, 0.06, 2 * H - T * 0.6),
      capPort: new THREE.CylinderGeometry(0.26, 0.3, 0.08, 6),
      plate: new THREE.BoxGeometry(2 * H - T - 0.1, 2 * H - T - 0.24, 0.05),
      plateInset: new THREE.BoxGeometry(1.2, 0.95, 0.02),
      strip: new THREE.BoxGeometry(0.46, 0.022, 0.012),
      dot: new THREE.BoxGeometry(0.05, 0.05, 0.014),
      ringInner: new THREE.TorusGeometry(1.6, 0.03, 10, 96),
      ringOuter: new THREE.TorusGeometry(1.85, 0.026, 10, 112),
      ringNode: new THREE.CylinderGeometry(0.05, 0.05, 0.12, 8),
      core: new THREE.OctahedronGeometry(0.42, 0),
      coreWire: new THREE.OctahedronGeometry(0.62, 0),
      axle: new THREE.CylinderGeometry(0.035, 0.035, 1.5, 8),
    }
    const materials = {
      housing: new THREE.MeshStandardMaterial({ color: '#3a3e49', metalness: 0.7, roughness: 0.34 }),
      edge: new THREE.MeshStandardMaterial({ color: '#555a66', metalness: 0.85, roughness: 0.24 }),
      plate: new THREE.MeshStandardMaterial({ color: '#262a33', metalness: 0.6, roughness: 0.42 }),
      plateDetail: new THREE.MeshStandardMaterial({ color: '#323641', metalness: 0.7, roughness: 0.3 }),
      // All solid parts share one MeshStandardMaterial shader program: far less to compile on load
      ring: new THREE.MeshStandardMaterial({ color: ACCENT, metalness: 1, roughness: 0.28 }),
      led: new THREE.MeshStandardMaterial({ color: ACCENT, emissive: ACCENT, emissiveIntensity: 1.8, toneMapped: false }),
      core: new THREE.MeshStandardMaterial({
        color: ACCENT, emissive: ACCENT, emissiveIntensity: 0.6,
        metalness: 0.3, roughness: 0.25,
      }),
      coreWire: new THREE.MeshBasicMaterial({ color: ACCENT, wireframe: true, transparent: true, opacity: 0.35 }),
    }
    return { geometries, materials }
  }, [])

  useEffect(
    () => () => {
      Object.values(kit.geometries).forEach((g) => g.dispose())
      Object.values(kit.materials).forEach((m) => m.dispose())
    },
    [kit],
  )
  return kit
}

/* ---------- layout data ---------- */

function useLayout() {
  return useMemo(() => {
    const beams = []
    for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      beams.push({ base: new THREE.Vector3(0, a * H, b * H), rot: [0, 0, 0] }) // along X
      beams.push({ base: new THREE.Vector3(a * H, 0, b * H), rot: [0, 0, Math.PI / 2] }) // along Y
      beams.push({ base: new THREE.Vector3(a * H, b * H, 0), rot: [0, Math.PI / 2, 0] }) // along Z
    }
    beams.forEach((b) => (b.dir = b.base.clone().normalize()))

    const corners = []
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
      const base = new THREE.Vector3(x * H, y * H, z * H)
      corners.push({ base, dir: base.clone().normalize() })
    }
    return { beams, corners }
  }, [])
}

/* ---------- the model ---------- */

export default function ModularCore({ reduced = false, calm = false, theme = 'night' }) {
  const still = reduced || calm
  const { geometries: g, materials: m } = useKit()
  const { beams, corners } = useLayout()

  const beamRefs = useRef([])
  const cornerRefs = useRef([])
  const capTop = useRef()
  const capBottom = useRef()
  const plateRefs = useRef([])
  const ringInner = useRef()
  const ringOuterPivot = useRef()
  const ringOuter = useRef()
  const core = useRef()
  const coreWire = useRef()
  const coreLight = useRef()
  const explode = useRef(0)

  // Target colours for the active theme; materials ease toward them each frame
  const target = useMemo(() => {
    const p = PALETTES[theme] ?? PALETTES.night
    const out = {}
    for (const k of SOLID_KEYS) out[k] = { color: new THREE.Color(p[k][0]), metalness: p[k][1], roughness: p[k][2] }
    out.accent = new THREE.Color(p.accent)
    return out
  }, [theme])

  // Frames left to finish the theme cross-fade in on-demand mode
  const themeFrames = useRef(90)
  const invalidate = useThree((st) => st.invalidate)
  useEffect(() => {
    themeFrames.current = 90
    invalidate()
  }, [theme, invalidate])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime
    // Theme cross-fade for materials
    const tk = reduced ? 1 : 1 - Math.exp(-5 * dt)
    for (const k of SOLID_KEYS) {
      const mat = m[k]
      mat.color.lerp(target[k].color, tk)
      mat.metalness += (target[k].metalness - mat.metalness) * tk
      mat.roughness += (target[k].roughness - mat.roughness) * tk
    }
    for (const mat of [m.led, m.core]) {
      mat.color.lerp(target.accent, tk)
      mat.emissive.lerp(target.accent, tk)
    }
    m.coreWire.color.lerp(target.accent, tk)
    if (coreLight.current) coreLight.current.color.lerp(target.accent, tk)

    const e = (explode.current = damp(explode.current, sceneState.explode, reduced ? 60 : 5, dt))

    // outerFrame: beams + chamfered corner nodes drift out along their diagonals
    beamRefs.current.forEach((mesh, i) => mesh && mesh.position.copy(beams[i].base).addScaledVector(beams[i].dir, e * 0.55))
    cornerRefs.current.forEach((mesh, i) => mesh && mesh.position.copy(corners[i].base).addScaledVector(corners[i].dir, e * 0.72))
    if (capTop.current) capTop.current.position.y = H - 0.03 + e * 0.9
    if (capBottom.current) capBottom.current.position.y = -(H - 0.03) - e * 0.9

    // dataPlates: slide out along their local Z (face normal), then float gently
    plateRefs.current.forEach((mesh, i) => {
      if (!mesh) return
      const bob = still ? 0 : Math.sin(t * 1.1 + i * 1.7) * 0.035 * e
      mesh.position.set(0, bob, H - 0.03 + e * 1.05)
      mesh.rotation.x = e * 0.12 * (i % 2 ? 1 : -1)
    })

    // gimbalRings: expand and separate along their own axes
    if (ringInner.current) {
      ringInner.current.position.y = e * 0.38
      ringInner.current.scale.setScalar(1 + e * 0.3)
    }
    if (ringOuter.current) {
      ringOuter.current.scale.setScalar(1 + e * 0.2)
      ringOuter.current.rotation.z = 0.12 + e * 0.4
    }
    if (ringOuterPivot.current && !still) ringOuterPivot.current.rotation.y += dt * 0.18

    // innerCore: brightens and grows as the housing opens
    if (core.current) {
      if (!still) core.current.rotation.y += dt * 0.6
      core.current.scale.setScalar(0.85 + e * 0.3)
    }
    if (coreWire.current && !still) {
      coreWire.current.rotation.y -= dt * 0.3
      coreWire.current.rotation.x += dt * 0.12
    }
    m.core.emissiveIntensity = 0.5 + e * 2.4
    m.coreWire.opacity = 0.15 + e * 0.45
    if (coreLight.current) coreLight.current.intensity = e * 7

    if (calm && (themeFrames.current-- > 0 || Math.abs(e - sceneState.explode) > 1e-3)) state.invalidate()
  })

  return (
    <group name="modularSystemCore">
      {/* 1. outerFrame: chamfered anodized housing */}
      <group name="outerFrame">
        {beams.map((b, i) => (
          <mesh
            key={`beam-${i}`}
            ref={(el) => (beamRefs.current[i] = el)}
            geometry={g.beam}
            material={m.housing}
            position={b.base}
            rotation={b.rot}
          />
        ))}
        {corners.map((c, i) => (
          <mesh
            key={`corner-${i}`}
            ref={(el) => (cornerRefs.current[i] = el)}
            geometry={g.corner}
            material={m.edge}
            position={c.base}
          />
        ))}
        <group ref={capTop} position={[0, H - 0.03, 0]}>
          <mesh geometry={g.cap} material={m.housing} />
          <mesh geometry={g.capPort} material={m.edge} position={[0, 0.06, 0]} />
        </group>
        <group ref={capBottom} position={[0, -(H - 0.03), 0]}>
          <mesh geometry={g.cap} material={m.housing} />
          <mesh geometry={g.capPort} material={m.edge} position={[0, -0.06, 0]} rotation={[Math.PI, 0, 0]} />
        </group>
      </group>

      {/* 2. gimbalRings: two intersecting brushed accent rings */}
      <group name="gimbalRings">
        <mesh ref={ringInner} geometry={g.ringInner} material={m.ring} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={g.ringNode} material={m.edge} position={[1.6, 0, 0]} rotation={[0, 0, Math.PI / 2]} />
          <mesh geometry={g.ringNode} material={m.edge} position={[-1.6, 0, 0]} rotation={[0, 0, Math.PI / 2]} />
        </mesh>
        <group ref={ringOuterPivot}>
          <mesh ref={ringOuter} geometry={g.ringOuter} material={m.ring} rotation={[0, Math.PI / 4, 0.12]}>
            <mesh geometry={g.ringNode} material={m.edge} position={[0, 1.85, 0]} />
            <mesh geometry={g.ringNode} material={m.edge} position={[0, -1.85, 0]} />
          </mesh>
        </group>
      </group>

      {/* 3. dataPlates: four modular system layers on the housing faces */}
      <group name="dataPlates">
        {[0, 1, 2, 3].map((i) => (
          <group key={`plate-${i}`} rotation={[0, (i * Math.PI) / 2, 0]}>
            <group ref={(el) => (plateRefs.current[i] = el)} position={[0, 0, H - 0.03]}>
              <mesh geometry={g.plate} material={m.plate} />
              <mesh geometry={g.plateInset} material={m.plateDetail} position={[0, 0.05, 0.035]} />
              <mesh geometry={g.strip} material={m.led} position={[-0.52, -0.66, 0.034]} />
              {Array.from({ length: i + 1 }).map((_, k) => (
                <mesh key={k} geometry={g.dot} material={m.led} position={[0.68 - k * 0.09, -0.66, 0.034]} />
              ))}
            </group>
          </group>
        ))}
      </group>

      {/* 4. innerCore: glowing geometric heart, revealed when exploded */}
      <group name="innerCore">
        <mesh ref={core} geometry={g.core} material={m.core} />
        <mesh ref={coreWire} geometry={g.coreWire} material={m.coreWire} />
        <mesh geometry={g.axle} material={m.edge} />
        <pointLight ref={coreLight} color={ACCENT} intensity={0} distance={5} decay={2} />
      </group>
    </group>
  )
}
