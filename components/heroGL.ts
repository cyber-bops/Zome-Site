// A small renderer for the hero's three cards. No library: one card shape, one
// shader for its metal, and a soft shadow. Units are card widths; y = 0 is the
// foot of the hero, where the cards run out of frame.

const H = 1 / 1.586, R = 0.0415, T = 0.014, CAM = 3.2, EYE = 0.35, TALL = 0.72

type Pose = [x: number, y: number, z: number, rx: number, ry: number, rz: number]

// Back to front. The open and resting positions are measured from the reference
// film, drawn a little closer together.
const CARDS: { name: string; edge: number[]; shift: number; look: number[]; shadow: number; up: Pose; fan: Pose; rest: Pose }[] = [
  { name: 'silver', edge: [.78, .8, .84], shift: .001, look: [.16, .1, .14], shadow: .02,
    up: [-.05, -.04, -.3, 0, 86, 0], fan: [-.4, .06, -.3, 6, -9, 5], rest: [-.35, -.02, -.3, 2.5, -2, 11.5] },
  { name: 'gold', edge: [.9, .76, .45], shift: -.001, look: [.42, .14, .2], shadow: .025,
    up: [-.015, -.02, -.15, 0, 87, 0], fan: [-.07, .18, -.15, -9, 39, 2], rest: [-.07, .145, -.15, 8, -13, 7.5] },
  { name: 'onyx', edge: [.42, .43, .47], shift: 0, look: [.55, .34, .17], shadow: .07,
    up: [.02, 0, 0, 0, 88, 0], fan: [.29, .28, .06, -22, 25, -6], rest: [.255, .265, .12, -17, 16, -.8] },
]

const VERT = `#version 300 es
in vec3 p; in vec3 n; in vec2 uv;
uniform mat4 m; uniform vec2 half_; // half the canvas, in card widths
out vec3 vp; out vec3 vn; out vec2 vuv; out vec3 loc;
void main() {
  vec4 w = m * vec4(p, 1.);
  vp = w.xyz; vn = mat3(m) * n; vuv = uv; loc = p;
  float k = (${CAM.toFixed(2)} - w.z) / ${CAM.toFixed(2)};
  gl_Position = vec4(w.x / half_.x, (${EYE} * k + w.y - ${EYE}) / half_.y - k, -w.z * .2 * k, k);
}`

const FRAG = `#version 300 es
precision highp float;
in vec3 vp; in vec3 vn; in vec2 vuv; in vec3 loc; out vec4 o;
uniform mat4 m; uniform sampler2D face;
uniform vec3 edge, look; uniform float sweep, shift, shadow, flash, run; uniform int part; // 0 face, 1 rim, 2 shadow

float band(float x, float w) { return exp(-(x / w) * (x / w)); }
// A studio seen in the metal: soft lamps and the dark between them.
float studio(vec3 r) {
  float a = r.x * .8 + r.y * .6 + shift, b = r.x * .9 - r.y * .45;
  return .5 + .5 * band(a + .42, .2) - .42 * band(a + .04, .2) + .55 * band(a - .38, .17)
    - .3 * band(a - .72, .2) + .18 * band(b - .2, .12) - .16 * band(b + .35, .2);
}
float box(vec2 q, vec2 h, float r) { vec2 d = abs(q) - h + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }

void main() {
  if (part == 2) {
    float a = shadow * (1. - smoothstep(-.03, .07, box(loc.xy, vec2(.5, ${(H / 2).toFixed(4)}), .08)));
    o = vec4(vec3(.11, .06, .07) * a, a); return;
  }
  vec3 v = normalize(vec3(0., ${EYE}, ${CAM.toFixed(2)}) - vp);
  if (part == 1) {
    float e = studio(reflect(-v, normalize(vn)));
    vec3 c = shift != 0. ? mix(edge, vec3(1.), .12 + .5 * smoothstep(.45, 1.05, e))
      : edge * (.35 + .95 * e) + pow(max(e - .6, 0.), 1.4) * 1.5;
    if (shift == 0.) c += vec3(.86, .9, 1.) * (band(loc.y - .19, .05) * .85 + band(loc.y + .02, .022) * .65 + band(loc.y - .3, .018) + .12);
    o = vec4(c, 1.); return;
  }
  // The plate is very slightly bowed, so the light falls in broad moving bands.
  vec2 q = vuv - .5;
  vec3 bent = normalize(vec3(q.x * .42 + .05 * sin(vuv.y * 5. + vuv.x * 3.), -q.y * .3 + .045 * sin(vuv.x * 6.2), 1.));
  vec3 r = reflect(-v, normalize(mat3(m) * bent));
  float e = studio(r);
  // Satin: a fine horizontal grain that only shows where the light lands.
  float g = fract(sin(floor(vuv.y * 520.) * 91.7) * 4375.85), g2 = fract(sin(floor(vuv.y * 173.) * 57.3) * 2621.3);
  float grain = (g - .5) * .6 + (g2 - .5) * .4;
  float lay = shift == 0. ? 0. : .34 * band(vuv.x - .1 - vuv.y * .12, .11) - .3 * band(vuv.x - .36 - vuv.y * .12, .13);
  float t = e + lay + grain * .048 * smoothstep(.2, .8, e);
  // The card exactly as designed, with the studio's light and shade moving over it.
  vec3 c = texture(face, vuv).rgb * (1. + min(t - .55, 0.) * look.x + max(t - .55, 0.) * .12);
  // Silver is near white in its lit corner: held a shade down so it reads as metal here.
  if (shift > 0.) c *= vec3(.915, .93, .958);
  // One hard-edged reflection, as on polished metal, crossing as the card turns.
  float d = vuv.x * .72 - (1. - vuv.y) * .7 - sweep;
  float glint = band(d, .022) * .9 + band(d - .085, .006) * .7 + band(d, .17) * .35;
  float light = max(t - .6, 0.) * look.y + glint * look.z;
  c = 1. - (1. - clamp(c, 0., 1.)) * (1. - clamp(light, 0., 1.));

  // Coming up and turning, Onyx flashes like polished steel: a wide sheet of
  // light with a hard line beside it runs across the face, then settles.
  if (shift == 0. && flash > 0.) {
    float x = vuv.x + (vuv.y - .5) * .42 - run;
    float sheet = band(x, .17) * .5 + band(x - .25, .022) * .75 + band(x + .36, .1) * .26 + .07;
    c = 1. - (1. - c) * (1. - clamp(vec3(.74, .8, .92) * sheet * flash, 0., 1.));
  }

  // A bright hairline where the face meets the rim.
  float rim = smoothstep(-.0075, -.001, box(loc.xy, vec2(.5, ${(H / 2).toFixed(4)}), ${R}));
  c = mix(c, mix(edge * (shift != 0. ? 1.08 : .6), vec3(1.), smoothstep(.35, 1.05, e)), rim * .7);
  c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .018;
  o = vec4(clamp(c, 0., 1.), 1.);
}`

// The card: a rounded front and the rim around it.
function shape() {
  const ring: number[][] = []
  const corners = [[.5 - R, H / 2 - R, 0], [-.5 + R, H / 2 - R, 90], [-.5 + R, -H / 2 + R, 180], [.5 - R, -H / 2 + R, 270]]
  for (const [cx, cy, a0] of corners) for (let i = 0; i <= 12; i++) {
    const a = (a0 + i * 7.5) * Math.PI / 180
    ring.push([cx + R * Math.cos(a), cy + R * Math.sin(a), Math.cos(a), Math.sin(a)])
  }
  const front: number[] = [], rim: number[] = []
  const vert = (to: number[], x: number, y: number, z: number, nx: number, ny: number, nz: number) =>
    to.push(x, y, z, nx, ny, nz, x + .5, .5 - y / H)
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    vert(front, 0, 0, 0, 0, 0, 1); vert(front, a[0], a[1], 0, 0, 0, 1); vert(front, b[0], b[1], 0, 0, 0, 1)
    vert(rim, a[0], a[1], 0, a[2], a[3], 0); vert(rim, a[0], a[1], -T, a[2], a[3], 0); vert(rim, b[0], b[1], 0, b[2], b[3], 0)
    vert(rim, b[0], b[1], 0, b[2], b[3], 0); vert(rim, a[0], a[1], -T, a[2], a[3], 0); vert(rim, b[0], b[1], -T, b[2], b[3], 0)
  })
  return { data: new Float32Array([...front, ...rim]), front: front.length / 8, rim: rim.length / 8 }
}

// translate · rotateZ · rotateY · rotateX, column by column.
function matrix([x, y, z, rx, ry, rz]: Pose) {
  const k = Math.PI / 180, a = rx * k, b = ry * k, c = rz * k
  const sa = Math.sin(a), ca = Math.cos(a), sb = Math.sin(b), cb = Math.cos(b), sc = Math.sin(c), cc = Math.cos(c)
  return new Float32Array([
    cc * cb, sc * cb, -sb, 0,
    cc * sb * sa - sc * ca, sc * sb * sa + cc * ca, cb * sa, 0,
    cc * sb * ca + sc * sa, sc * sb * ca - cc * sa, cb * ca, 0,
    x, y, z, 1,
  ])
}

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const mix = (a: Pose, b: Pose, t: number) => a.map((v, i) => v + (b[i] - v) * t) as Pose
const out = (t: number) => 1 - (1 - t) ** 3
const swing = (t: number) => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2

// Where a card is, s seconds in. Onyx comes up alone, edge-on, and is already
// turning as it rises, so it never stops; Gold and Silver then slide out from
// behind it.
const SPLIT = 1.25
const turned = (s: number) => swing(clamp((s - .12) / 1.45))
function lead(s: number): Pose {
  const c = CARDS[CARDS.length - 1]
  const p = mix(c.up, c.fan, turned(s))
  p[1] = -.92 + (c.fan[1] + .92) * out(clamp(s / 1.25))
  return mix(p, c.rest, swing(clamp((s - 1.25) / 2.9)))
}
function pose(i: number, s: number): Pose {
  if (i === CARDS.length - 1) return lead(s)
  const c = CARDS[i], front = lead(s)
  const behind: Pose = [front[0], front[1] - .05, c.fan[2], front[3], front[4], front[5]]
  const open = mix(behind, c.fan, swing(clamp((s - SPLIT) / .85)))
  return mix(open, c.rest, out(clamp((s - 1.9) / 2.3)))
}

export function startCards(canvas: HTMLCanvasElement, fail: () => void, lose: () => void) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true })
  if (!gl) { fail(); return () => {} }

  const prog = gl.createProgram()!
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!
    gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { fail(); return () => {} }
  gl.useProgram(prog)

  const card = shape()
  // The shadow is a larger flat quad around the card.
  const w = .65, h = H / 2 + .15
  const quad = new Float32Array([[-w, -h], [w, -h], [-w, h], [-w, h], [w, -h], [w, h]].flatMap(([x, y]) => [x, y, 0, 0, 0, 1, 0, 0]))
  const all = new Float32Array(card.data.length + quad.length)
  all.set(card.data); all.set(quad, card.data.length)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, all, gl.STATIC_DRAW)
  for (const [name, size, at] of [['p', 3, 0], ['n', 3, 12], ['uv', 2, 24]] as const) {
    const i = gl.getAttribLocation(prog, name)
    if (i < 0) continue
    gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 32, at)
  }

  const u = (n: string) => gl.getUniformLocation(prog, n)
  const U = { m: u('m'), half: u('half_'), part: u('part'), edge: u('edge'), look: u('look'), sweep: u('sweep'), shift: u('shift'), shadow: u('shadow'), flash: u('flash'), run: u('run') }
  gl.uniform1i(u('face'), 0)
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const aniso = gl.getExtension('EXT_texture_filter_anisotropic')
  const load = (src: string) => new Promise<WebGLTexture>((done, bad) => {
    const img = new Image()
    img.onerror = bad
    img.onload = () => {
      const t = gl.createTexture()!
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8)
      done(t)
    }
    img.src = src
  })

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  let textures: WebGLTexture[] = [], frame = 0, start = 0, seen = true, dead = false
  let lean = 0, leanTo = 0

  function draw(now: number) {
    if (dead || !textures.length) return
    if (!start) start = now
    const s = still ? 8 : (now - start) / 1000
    const W = canvas.clientHeight / TALL, dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pw = Math.round(canvas.clientWidth * dpr), ph = Math.round(canvas.clientHeight * dpr)
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph }
    gl!.viewport(0, 0, pw, ph)
    gl!.uniform2f(U.half, canvas.clientWidth / W / 2, TALL / 2)
    gl!.clear(gl!.COLOR_BUFFER_BIT)
    lean += (leanTo - lean) * .05
    const idle = still ? 0 : clamp((s - 3) / 2)

    gl!.uniform1f(U.flash, still ? 0 : 1 - clamp((s - 1.5) / .9))
    gl!.uniform1f(U.run, -.15 + 1.35 * clamp((s - .1) / 1.9))
    CARDS.forEach((c, i) => {
      if (i < CARDS.length - 1 && s < SPLIT) return
      const p = pose(i, s)
      // On a phone the cards sit closer, so they can be larger and all fit.
      if (canvas.clientWidth < 600) p[0] *= .7
      p[4] += idle * (Math.sin(s * .55 + i) * 2 + lean * (7 + i))
      p[1] += idle * Math.sin(s * .7 + i * 1.7) * .006
      // Painted back to front, each with its own depth, so plates never cut through.
      gl!.clear(gl!.DEPTH_BUFFER_BIT)
      gl!.bindTexture(gl!.TEXTURE_2D, textures[i])
      gl!.uniform3fv(U.edge, c.edge); gl!.uniform1f(U.shift, c.shift); gl!.uniform3fv(U.look, c.look); gl!.uniform1f(U.shadow, c.shadow)
      // The streak crosses as the card settles, then returns now and then.
      const pass = s < 4.4 ? -.75 + .95 * out(clamp((s - 1.2) / 3.2)) : .2 + .16 * Math.sin((s - 4.4) * .5) + lean * .3
      gl!.uniform1f(U.sweep, pass - (2 - i) * .1)

      if (s > .6) {
        const shade: Pose = [p[0] - .022, p[1] - .018, p[2] - .06, p[3], p[4], p[5]]
        gl!.disable(gl!.DEPTH_TEST)
        gl!.uniformMatrix4fv(U.m, false, matrix(shade)); gl!.uniform1i(U.part, 2)
        gl!.drawArrays(gl!.TRIANGLES, card.front + card.rim, 6)
      }
      gl!.enable(gl!.DEPTH_TEST)
      gl!.uniformMatrix4fv(U.m, false, matrix(p))
      gl!.uniform1i(U.part, 1); gl!.drawArrays(gl!.TRIANGLES, card.front, card.rim)
      gl!.uniform1i(U.part, 0); gl!.drawArrays(gl!.TRIANGLES, 0, card.front)
    })

    // A touch of blur while the cards are turning fast.
    const t = clamp((s - .3) / 1.1), blur = t > 0 && t < 1 ? Math.max(0, Math.sin(Math.PI * t) - .45) * 3.4 : 0
    canvas.style.filter = blur > .05 ? `blur(${blur.toFixed(2)}px)` : ''
  }

  const loop = (now: number) => { draw(now); frame = !still && seen ? requestAnimationFrame(loop) : 0 }
  const wake = () => { if (!frame) frame = requestAnimationFrame(loop) }

  Promise.all(CARDS.map((c) => load(`/cards/${c.name}.webp`)))
    .then((t) => { if (!dead) { textures = t; wake() } })
    .catch(() => { if (!dead) fail() })

  const watch = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake() })
  watch.observe(canvas)
  const size = new ResizeObserver(() => wake()); size.observe(canvas)
  const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') leanTo = e.clientX / window.innerWidth - .5 }
  // Phones drop the drawing context to save memory; start again, not give up.
  const lost = (e: Event) => { e.preventDefault(); lose() }
  window.addEventListener('pointermove', move, { passive: true })
  canvas.addEventListener('webglcontextlost', lost)

  return () => {
    dead = true
    cancelAnimationFrame(frame)
    watch.disconnect(); size.disconnect()
    window.removeEventListener('pointermove', move)
    canvas.removeEventListener('webglcontextlost', lost)
  }
}
