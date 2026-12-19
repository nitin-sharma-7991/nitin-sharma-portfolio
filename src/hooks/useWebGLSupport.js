import { useMemo } from 'react'

/**
 * 'gpu'      : hardware-accelerated WebGL, run the full 3D scene
 * 'software' : WebGL emulated on the CPU (no GPU, e.g. some VMs and headless test browsers);
 *              the 3D scene would stall the page, so show the lightweight SVG instead
 * 'none'     : no WebGL at all
 */
export function detectWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    if (!gl) return 'none'
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER))
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(name) ? 'software' : 'gpu'
  } catch {
    return 'none'
  }
}

let cached
export function useWebGLSupport() {
  return useMemo(() => (cached ??= detectWebGL()), [])
}
