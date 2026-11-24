// The mark's three rings in real 3D: polished chrome tori with an iridescent film,
// lit by a soft studio environment and tinted by Zome-blue, green and peach lights.
// The reflections sweep slowly as the environment turns, which is what makes the
// metal read as metal. One world unit is one CSS pixel at the rings' depth, so the
// page's 2D layout (centre, size, tilt, how open each ring is) maps straight across.
import {
  ACESFilmicToneMapping, BoxGeometry, Color, MeshBasicMaterial, DirectionalLight, Mesh, MeshPhysicalMaterial, PMREMGenerator,
  PerspectiveCamera, Scene, SRGBColorSpace, TorusGeometry, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import type { Ring } from './rings'

export type Rings3D = {
  resize: (w: number, h: number) => void
  render: (cx: number, cy: number, S: number, rings: Ring[], t: number) => void
  dispose: () => void
}

const TUBE = .07 / .46 // the tube's thickness as a share of the ring's radius, as in the 2D drawing
const FOV = 18

export function createRings3D(canvas: HTMLCanvasElement, narrow: boolean): Rings3D {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, narrow ? 2.5 : 2))
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = .9

  const scene = new Scene()
  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  // A dark floor and a dark wall in the studio: chrome is only as bright as what it
  // reflects, so these give the metal its deep bands.
  for (const [w, h, d, x, y, z] of [[30, .4, 30, 0, -5.4, 0], [.4, 12, 30, -14, 0, 0]]) {
    const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: 0x1a1d26 }))
    m.position.set(x, y, z); room.add(m)
  }
  const env = pmrem.fromScene(room, .025).texture
  scene.environment = env
  pmrem.dispose()

  // Coloured lights catch the edges, so the chrome carries Zome's colours.
  const lights: [string, number, [number, number, number]][] = [
    ['#2F7BFF', 4.2, [-1, .5, .6]],
    ['#3FCB8A', 3, [1, -.8, .4]],
    ['#FFB08A', 2.6, [.5, 1, .3]],
    ['#FFFFFF', 1.2, [0, 0, 1]],
  ]
  for (const [c, i, [x, y, z]] of lights) {
    const l = new DirectionalLight(new Color(c), i)
    l.position.set(x, y, z)
    scene.add(l)
  }

  const geometry = new TorusGeometry(1, TUBE, narrow ? 48 : 72, narrow ? 120 : 200)
  const meshes = [0, 1, 2].map(() => {
    const m = new MeshPhysicalMaterial({
      color: new Color('#C4CAD8'), metalness: 1, roughness: .07,
      iridescence: .85, iridescenceIOR: 1.4, iridescenceThicknessRange: [200, 700],
      clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.05,
      transparent: true, opacity: 1,
    })
    const mesh = new Mesh(geometry, m)
    mesh.rotation.order = 'ZXY'
    scene.add(mesh)
    return mesh
  })

  const camera = new PerspectiveCamera(FOV, 1, 1, 50000)
  let W = 1, H = 1
  const resize = (w: number, h: number) => {
    W = w; H = h
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // Far enough that one unit is one pixel at depth 0.
    camera.position.set(0, 0, (h / 2) / Math.tan((FOV * Math.PI) / 360))
    camera.updateProjectionMatrix()
  }

  const render = (cx: number, cy: number, S: number, rings: Ring[], t: number) => {
    scene.environmentRotation.y = t * .18
    scene.environmentRotation.x = Math.sin(t * .11) * .25
    meshes.forEach((mesh, i) => {
      const q = rings[i]
      if (!q) { mesh.visible = false; return }
      const R = S * .46 * q.scale
      mesh.visible = q.alpha > .01
      mesh.position.set(cx + (q.dx ?? 0) * S - W / 2, H / 2 - (cy + q.dy * S), 0)
      // How open a ring looks is the cosine of how far it is tipped back.
      mesh.rotation.x = Math.acos(Math.min(1, Math.max(.02, q.squash)))
      mesh.rotation.z = -q.tilt
      mesh.rotation.y = Math.sin(t * .3 + i * 2) * .06
      mesh.scale.setScalar(R)
      const mat = mesh.material as MeshPhysicalMaterial
      mat.opacity = q.alpha
      mat.depthWrite = q.alpha > .95
    })
    renderer.render(scene, camera)
  }

  const dispose = () => {
    geometry.dispose()
    meshes.forEach(m => (m.material as MeshPhysicalMaterial).dispose())
    env.dispose()
    renderer.dispose()
  }
  return { resize, render, dispose }
}

/** Whether this browser can draw it (WebGL2). */
export function canRender3D(): boolean {
  try {
    const c = document.createElement('canvas')
    return !!c.getContext('webgl2')
  } catch { return false }
}
