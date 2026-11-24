// The Zome mark's three chrome rings, drawn on a canvas. A ring is a tube drawn as
// many offset ellipses, each coloured by where it sits across the tube's width: a
// dark rim, a bright core, and an iridescent band in Zome blue, green and peach.

const PROFILE: [number, string, number][] = [
  [0, '#878DA8', .7], [.1, '#C2C6D8', 1], [.32, '#E8EAF2', 1], [.46, '#FFFFFF', 1], [.56, '#A9AFC6', 1],
  [.66, '#D4E5FF', 1], [.74, '#C3EAD2', 1], [.8, '#FFDCCD', .95], [.9, '#C6C9DB', 1], [1, '#878DA8', .7],
]

const hex = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
function mix(a: string, b: string, k: number) {
  const x = hex(a), y = hex(b)
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * k)).join(',')})`
}

type Band = [u: number, colour: string, alpha: number]
const cache = new Map<number, Band[]>()
/** The tube's colours in `steps` bands; fewer on phones, where every stroke costs. */
export function bands(steps: number): Band[] {
  const hit = cache.get(steps)
  if (hit) return hit
  const out: Band[] = Array.from({ length: steps }, (_, k) => {
    const u = k / (steps - 1)
    for (let i = 1; i < PROFILE.length; i++) {
      if (u <= PROFILE[i][0]) {
        const a = PROFILE[i - 1], b = PROFILE[i], t = (u - a[0]) / (b[0] - a[0])
        return [u, mix(a[1], b[1], t), a[2] + (b[2] - a[2]) * t]
      }
    }
    return [1, PROFILE[PROFILE.length - 1][1], .7]
  })
  cache.set(steps, out)
  return out
}

export type Ring = { dy: number; tilt: number; squash: number; scale: number; alpha: number; dx?: number }

/** The mark at rest: three rings stacked, the outer two tilted, as in the brand file. */
export const MARK: { dy: number; tilt: number }[] = [{ dy: -.6, tilt: -.36 }, { dy: 0, tilt: 0 }, { dy: .6, tilt: .36 }]

function ring(ctx: CanvasRenderingContext2D, cx: number, cy: number, R: number, tilt: number, squash: number, thick: number, alpha: number, steps: Band[], shadow: boolean) {
  if (alpha <= .01) return
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(tilt)
  if (shadow) {
    // A soft shadow under the metal, built from wide faint strokes (cheaper than a blur filter).
    ctx.strokeStyle = '#5A6078'
    for (const [w, a] of [[1.6, .025], [1.1, .035], [.7, .045]]) {
      ctx.globalAlpha = a * alpha
      ctx.lineWidth = thick * w
      ctx.beginPath(); ctx.ellipse(0, thick * .5, R, Math.max(1, R * squash), 0, 0, Math.PI * 2); ctx.stroke()
    }
  }
  const lw = thick / steps.length * 1.6
  for (const [u, colour, a] of steps) {
    const off = (u - .5) * thick
    ctx.beginPath()
    ctx.ellipse(0, 0, Math.max(1, R + off), Math.max(1, R * squash + off * .9), 0, 0, Math.PI * 2)
    ctx.strokeStyle = colour
    ctx.globalAlpha = a * alpha
    ctx.lineWidth = lw
    ctx.stroke()
  }
  ctx.restore()
  ctx.globalAlpha = 1
}

/** Draws the three rings around (cx, cy), S being the mark's size. */
export function drawRings(ctx: CanvasRenderingContext2D, cx: number, cy: number, S: number, rings: Ring[], opts: { steps: number; shadow: boolean }) {
  const steps = bands(opts.steps)
  for (const q of rings) ring(ctx, cx + (q.dx ?? 0) * S, cy + q.dy * S, S * .46 * q.scale, q.tilt, q.squash, S * .14 * q.scale, q.alpha, steps, opts.shadow)
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const smooth = (k: number) => k * k * (3 - 2 * k)
export const inOut = (x: number) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)
/** How far to move toward a target this frame: the same feel at any frame rate. */
export const glide = (dt: number, rate: number) => 1 - Math.exp(-dt * rate)
export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
