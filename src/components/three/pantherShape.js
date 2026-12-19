/**
 * Original low-poly panther head, defined by hand as faceted triangles.
 * Left-half points only; the right half is mirrored on X. Units roughly -1..1.
 */
export const P = {
  earTip: [0.62, 0.95, 0],
  earOuter: [0.8, 0.33, -0.06],
  earInner: [0.3, 0.52, 0.06],
  brow: [0.38, 0.17, 0.2],
  eyeOuter: [0.56, 0.04, 0.12],
  eyeInner: [0.19, 0.01, 0.28],
  cheekOuter: [0.82, -0.17, -0.05],
  cheekLower: [0.6, -0.52, 0.05],
  muzzle: [0.25, -0.42, 0.3],
  jaw: [0.3, -0.76, 0.08],
  // centre-line points (x = 0)
  foreTop: [0, 0.6, 0.16],
  foreMid: [0, 0.2, 0.32],
  nose: [0, -0.3, 0.44],
  chin: [0, -0.86, 0.16],
}

export const TRIS = [
  ['earTip', 'earOuter', 'earInner'],
  ['earInner', 'earOuter', 'brow'],
  ['foreTop', 'earInner', 'brow'],
  ['foreTop', 'brow', 'foreMid'],
  ['earOuter', 'cheekOuter', 'eyeOuter'],
  ['earOuter', 'eyeOuter', 'brow'],
  ['brow', 'eyeOuter', 'eyeInner'],
  ['brow', 'eyeInner', 'foreMid'],
  ['foreMid', 'eyeInner', 'nose'],
  ['eyeInner', 'muzzle', 'nose'],
  ['eyeOuter', 'cheekOuter', 'cheekLower'],
  ['eyeOuter', 'cheekLower', 'muzzle'],
  ['eyeOuter', 'muzzle', 'eyeInner'],
  ['cheekLower', 'jaw', 'muzzle'],
  ['muzzle', 'jaw', 'chin'],
  ['muzzle', 'chin', 'nose'],
]

/** Narrow slanted eye, sits just in front of the face. */
export const EYE = [
  [0.21, 0.045, 0.31],
  [0.52, 0.085, 0.17],
  [0.35, -0.025, 0.27],
]

const mirror = ([x, y, z]) => [-x, y, z]

/** Flat array of triangle positions for both halves. */
export function headPositions() {
  const out = []
  for (const t of TRIS) {
    const a = t.map((k) => P[k])
    out.push(...a.flat())
    out.push(...[a[0], a[2], a[1]].map(mirror).flat())
  }
  return new Float32Array(out)
}

export function eyePositions() {
  return new Float32Array([...EYE.flat(), ...[EYE[0], EYE[2], EYE[1]].map(mirror).flat()])
}

/** Outline (clockwise) for the SVG fallback. */
export const OUTLINE = ['chin', 'jaw', 'cheekLower', 'cheekOuter', 'earOuter', 'earTip', 'earInner', 'foreTop']
