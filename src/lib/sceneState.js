/**
 * Shared, mutable scene state.
 * GSAP tweens these plain numbers on scroll; the R3F render loop reads them
 * every frame and eases the model toward them. No React re-renders involved.
 *
 * posX is a fraction of half the viewport width (desktop only; mobile centres the model).
 */
export const STAGES = [
  { id: 'hero',     label: 'Hero',          rotX: 0.42, rotY: -0.75,                posX: 0.44,  posY: 0, scale: 1.0,  explode: 0 },
  { id: 'approach', label: 'Approach',      rotX: 0.06, rotY: -Math.PI / 2,         posX: -0.46, posY: 0, scale: 0.95, explode: 0 },
  { id: 'stack',    label: 'Stack & Craft', rotX: 0.42, rotY: -Math.PI * 1.15,      posX: 0.5,   posY: 0, scale: 0.82, explode: 1 },
  { id: 'work',     label: 'Selected Work', rotX: 0.3,  rotY: -Math.PI * 1.7,       posX: -0.56, posY: 0, scale: 0.78, explode: 0 },
  { id: 'contact',  label: 'Contact',       rotX: 0.42, rotY: -Math.PI * 2 - 0.75,  posX: 0.46,  posY: 0, scale: 1.0,  explode: 0 },
]

export const STAGE_KEYS = ['rotX', 'rotY', 'posX', 'posY', 'scale', 'explode']

export const pickStage = (stage) =>
  Object.fromEntries(STAGE_KEYS.map((k) => [k, stage[k]]))

export const sceneState = {
  ...pickStage(STAGES[0]),
  lastScroll: 0,
}

/** Normalised cursor position, -1..1 on both axes. */
export const pointer = { x: 0, y: 0 }
