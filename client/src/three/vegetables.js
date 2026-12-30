// Onion, potato and garlic built in code. Shapes follow photographs of real produce.
import * as THREE from 'three'
import { ImprovedNoise } from 'three/examples/jsm/math/ImprovedNoise.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { skinMaterial } from './skin'

const perlin = new ImprovedNoise()
const noise = (x, y, z) => perlin.noise(x, y, z)
const { smoothstep } = THREE.MathUtils

// Deterministic pseudo-random numbers, so every visit looks the same
const random = (seed) => () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

// Turns a unit sphere into a vegetable. shape(direction) returns the new position.
function body(shape, material, [across, down]) {
  const geometry = new THREE.SphereGeometry(1, across, down)
  const position = geometry.attributes.position
  const d = new THREE.Vector3()
  for (let i = 0; i < position.count; i++) {
    d.fromBufferAttribute(position, i).normalize()
    const p = shape(d)
    position.setXYZ(i, p.x, p.y, p.z)
  }
  geometry.computeVertexNormals()
  // Join the normals where the two edges of the sphere meet, to avoid a visible crease
  const normal = geometry.attributes.normal
  const a = new THREE.Vector3()
  const b = new THREE.Vector3()
  for (let row = 0; row <= down; row++) {
    const first = row * (across + 1)
    a.fromBufferAttribute(normal, first).add(b.fromBufferAttribute(normal, first + across)).normalize()
    normal.setXYZ(first, a.x, a.y, a.z)
    normal.setXYZ(first + across, a.x, a.y, a.z)
  }
  return new THREE.Mesh(geometry, material)
}

// Side outline given as [radius, height] points from bottom to top, spun around the centre
function outline(points) {
  const curve = new THREE.SplineCurve(points.map(([r, y]) => new THREE.Vector2(r, y)))
  return (d) => curve.getPoint(Math.acos(-THREE.MathUtils.clamp(d.y, -1, 1)) / Math.PI)
}

// A thin tapering strand (roots), or a flat papery flake when flat is below 1
function strand(points, radius, hex, flat = 1) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
  const geometry = new THREE.TubeGeometry(curve, 12, radius, 6)
  const pos = geometry.attributes.position
  const centre = new THREE.Vector3()
  const v = new THREE.Vector3()
  for (let i = 0; i <= 12; i++) {
    curve.getPointAt(i / 12, centre)
    for (let j = 0; j <= 6; j++) {
      const k = i * 7 + j
      v.fromBufferAttribute(pos, k).sub(centre).multiplyScalar(1 - (i / 12) * 0.85)
      v.z *= flat
      v.add(centre)
      pos.setXYZ(k, v.x, v.y, v.z)
    }
  }
  geometry.computeVertexNormals()
  const colour = new THREE.Color(hex)
  const colours = new Float32Array(pos.count * 3)
  for (let i = 0; i < pos.count; i++) colour.toArray(colours, i * 3)
  geometry.setAttribute('color', new THREE.BufferAttribute(colours, 3))
  return geometry
}

// All the strands of one vegetable are drawn in a single call
function bundle(parts) {
  const merged = mergeGeometries(parts)
  parts.forEach((part) => part.dispose())
  return new THREE.Mesh(merged, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }))
}

// A compact tuft of short dry roots under the bulb
function roots(parts, y, spread, count, length, seed, colors) {
  const r = random(seed)
  for (let i = 0; i < count; i++) {
    const a = r() * Math.PI * 2
    const s = Math.sqrt(r()) * spread
    const [x, z] = [Math.cos(a) * s, Math.sin(a) * s]
    const l = length * (0.35 + r() * 0.65)
    const kink = () => (r() - 0.5) * length
    parts.push(strand([[x, y + 0.05, z], [x * 1.4 + kink(), y - l * 0.5, z * 1.4 + kink()], [x * 1.7 + kink(), y - l, z * 1.7 + kink()]], 0.009 + r() * 0.008, colors[i % colors.length]))
  }
}

const ONION_SKIN = /* glsl */ `
void surface(vec3 d, out vec3 col, out float height, out float rough) {
  float theta = atan(d.z, d.x);
  float warp = fbm(d * 2.2) * 1.6;
  // Fine veins running from root to neck, at two spacings
  float veins = pow(0.5 + 0.5 * cos(theta * 34.0 + warp * 4.0), 14.0) * smoothstep(-0.2, 0.2, noise(d * 3.0) + 0.12);
  float fine = pow(0.5 + 0.5 * cos(theta * 91.0 + warp * 7.0), 6.0);
  float open = 1.0 - smoothstep(0.55, 0.9, d.y);
  fine *= open; veins *= 0.4 + 0.6 * open;
  float band = fibre(d, 6.0, 0.6) * 0.7 + fibre(d, 17.0, 1.4) * 0.5;
  col = mix(rgb(108.0, 22.0, 46.0), rgb(152.0, 48.0, 70.0), smoothstep(-0.3, 0.35, band));
  col = mix(col, rgb(72.0, 10.0, 40.0), smoothstep(0.05, 0.4, fbm(d * 1.7 + 5.0)) * 0.7);
  col = mix(col, rgb(166.0, 84.0, 88.0), smoothstep(0.02, 0.35, fbm(d * 2.6 + 11.0)) * 0.6);
  col *= 1.0 + fibre(d, 46.0, 3.0) * 0.3 + noise(d * 70.0) * 0.28;
  col = mix(col, rgb(214.0, 150.0, 140.0), veins * 0.26 + fine * 0.05);
  // Drier, tan skin around the roots and the neck
  float dry = max(smoothstep(0.82, 0.99, -d.y + noise(d * 9.0) * 0.08), smoothstep(0.9, 1.0, d.y) * 0.7);
  col = mix(col, rgb(166.0, 118.0, 84.0), dry);
  height = veins * 0.0035 + fine * 0.0012 + fibre(d, 30.0, 2.0) * 0.004 + noise(d * 45.0) * 0.0015;
  rough = 0.42 + fbm(d * 6.0) * 0.18 + dry * 0.4;
}`

export async function createOnion({ renderer, segments, texture }) {
  const side = outline([[0, -0.84], [0.22, -0.9], [0.6, -0.81], [0.93, -0.55], [1.09, -0.14], [1.08, 0.24], [0.9, 0.58], [0.6, 0.82], [0.34, 0.99], [0.19, 1.14], [0.11, 1.27], [0, 1.3]])
  const bend = (y) => 0.2 * Math.pow(smoothstep(y, 0.5, 1.3), 2)
  const shape = (d) => {
    const theta = Math.atan2(d.z, d.x)
    const { x: radius, y } = side(d)
    const r = radius * (1 + 0.035 * noise(d.x * 1.4 + 2, d.y * 1.4, d.z * 1.4) + 0.006 * Math.sin(theta * 13 + noise(d.x * 2, d.y * 2, d.z * 2) * 4) + 0.02 * d.x)
    return new THREE.Vector3(Math.cos(theta) * r + bend(y), y, Math.sin(theta) * r)
  }
  const group = new THREE.Group()
  group.add(body(shape, await skinMaterial(renderer, ONION_SKIN, texture, { clearcoat: 0.18, clearcoatRoughness: 0.38 }), segments))
  const parts = []
  // Twisted, dried skin at the neck
  const r = random(11)
  const tones = ['#7d2238', '#a4545a', '#c99a86', '#6b2330', '#b77a6c']
  for (let i = 0; i < 16; i++) {
    const a = r() * Math.PI * 2
    const [cx, cz] = [Math.cos(a), Math.sin(a)]
    parts.push(strand([[0.18 + cx * 0.07, 1.2, cz * 0.07], [0.23 + cx * 0.05, 1.32, cz * 0.05], [0.3 + cx * 0.14 + r() * 0.1, 1.34 + r() * 0.16, cz * 0.14]], 0.05, tones[i % tones.length], 0.3))
  }
  roots(parts, -0.94, 0.2, 150, 0.16, 5, ['#8a6540', '#b08d62', '#5e4228', '#c4a47a'])
  group.add(bundle(parts))
  return group
}

export async function createPotato({ renderer, segments, texture }) {
  const r = random(29)
  // Eyes spread unevenly over the whole surface
  const eyes = Array.from({ length: 30 }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / 30 + (r() - 0.5) * 0.16
    const a = i * 2.399 + (r() - 0.5) * 1.4
    const s = Math.sqrt(Math.max(0, 1 - y * y))
    // xyz is the direction, w is the size of the eye
    return new THREE.Vector4(Math.cos(a) * s, y, Math.sin(a) * s, 0.55 + r() * 0.65)
  })
  const dent = (d) => eyes.reduce((m, e) => Math.max(m, 1 - smoothstep(Math.hypot(d.x - e.x, (d.y - e.y) * 1.8, d.z - e.z), 0, 0.15 * e.w)), 0)
  const shape = (d) => {
    const swell = 1 + 0.07 * noise(d.x * 1.2 + 4, d.y * 1.2, d.z * 1.2) + 0.022 * noise(d.x * 2.8, d.y * 2.8 + 7, d.z * 2.8) - 0.028 * dent(d)
    const x = Math.sign(d.x) * Math.pow(Math.abs(d.x), 0.92) * 1.42
    const taper = 1 - 0.085 * d.x
    return new THREE.Vector3(x * swell, (d.y * 0.88 * taper + 0.09 * d.x * d.x - 0.04) * swell, d.z * 0.82 * taper * swell)
  }
  const skin = /* glsl */ `
  uniform vec4 eyes[30];
  void surface(vec3 d, out vec3 col, out float height, out float rough) {
    col = mix(rgb(190.0, 142.0, 76.0), rgb(224.0, 187.0, 116.0), smoothstep(-0.25, 0.3, fbm(d * 1.9)));
    col = mix(col, rgb(184.0, 128.0, 62.0), smoothstep(0.08, 0.45, fbm(d * 3.6 + 9.0)) * 0.6);
    col *= 1.0 + noise(d * 22.0) * 0.14 + noise(d * 75.0) * 0.16;
    float freckle = smoothstep(0.2, 0.4, noise(d * 34.0 + 2.0));
    float fleck = smoothstep(0.2, 0.45, noise(d * 15.0 + 8.0)) * smoothstep(-0.1, 0.25, noise(d * 3.0));
    col = mix(col, rgb(130.0, 84.0, 42.0), freckle * 0.75 + fleck * 0.5);
    vec3 ragged = d + vec3(noise(d * 19.0), noise(d * 19.0 + 4.0), noise(d * 19.0 + 9.0)) * 0.045;
    float pit = 0.0, halo = 0.0;
    for (int i = 0; i < 30; i++) {
      vec3 q = (ragged - eyes[i].xyz) * vec3(1.0, 2.7, 1.0);
      float m = length(q) / eyes[i].w;
      pit = max(pit, 1.0 - smoothstep(0.04, 0.13, m));
      halo = max(halo, 1.0 - smoothstep(0.08, 0.34, m));
    }
    col = mix(col, rgb(170.0, 112.0, 52.0), halo * 0.55);
    col = mix(col, rgb(104.0, 62.0, 30.0), pit * 0.9);
    height = noise(d * 60.0) * 0.0022 + noise(d * 18.0) * 0.003 - freckle * 0.0012 - pit * 0.012;
    rough = 0.56 + noise(d * 9.0) * 0.16 + pit * 0.3;
  }`
  const group = new THREE.Group()
  group.add(body(shape, await skinMaterial(renderer, skin, texture, {}, { eyes: { value: eyes } }), segments))
  return group
}

const CLOVES = 8

const GARLIC_SKIN = /* glsl */ `
void surface(vec3 d, out vec3 col, out float height, out float rough) {
  float theta = atan(d.z, d.x);
  float warp = fbm(d * 2.0);
  float groove = 1.0 - pow(abs(sin((theta + 0.14 * sin(theta * 3.0)) * ${CLOVES / 2}.0)), 0.35);
  float body = 1.0 - smoothstep(0.35, 0.75, d.y);
  // Narrow purple streaks, stronger on the belly of some cloves
  float lines = smoothstep(-0.02, 0.3, fibre(d + warp * 0.05, 22.0, 0.9)) + smoothstep(0.08, 0.36, fibre(d, 53.0, 1.6)) * 0.6;
  float tint = smoothstep(-0.2, 0.3, noise(d * 2.1 + 3.0)) * smoothstep(-0.85, -0.3, d.y) * body;
  col = mix(rgb(230.0, 220.0, 204.0), rgb(214.0, 197.0, 172.0), smoothstep(-0.1, 0.4, fbm(d * 3.0)));
  col = mix(col, rgb(214.0, 178.0, 180.0), tint * 0.75);
  col = mix(col, rgb(158.0, 98.0, 126.0), clamp(lines, 0.0, 1.0) * (0.32 + tint * 0.55) * body);
  col = mix(col, rgb(192.0, 160.0, 118.0), smoothstep(0.1, 0.45, fibre(d, 38.0, 2.2)) * 0.55);
  col *= (1.0 + fibre(d, 80.0, 6.0) * 0.14 * body) * (1.0 - groove * body * 0.2);
  float cut = smoothstep(0.86, 0.91, d.y);
  col = mix(col, rgb(218.0, 188.0, 134.0), cut * (0.6 + noise(d * 40.0)));
  col = mix(col, rgb(176.0, 142.0, 100.0), smoothstep(0.86, 0.98, -d.y));
  float wrinkle = fbm(vec3(d.x * 14.0, d.y * 38.0, d.z * 14.0));
  height = fibre(d, 30.0, 1.2) * 0.006 + fibre(d, 75.0, 3.0) * 0.002 * body + wrinkle * 0.0014 * body + cut * noise(d * 50.0) * 0.008;
  rough = 0.5 + noise(d * 7.0) * 0.18 + cut * 0.3;
}`

export async function createGarlic({ renderer, segments, texture }) {
  // Squat bulb, long neck and a hollow cut top
  const side = outline([[0, -0.55], [0.45, -0.66], [0.89, -0.58], [1.16, -0.29], [1.17, 0.08], [0.95, 0.4], [0.62, 0.59], [0.37, 0.76], [0.25, 0.99], [0.2, 1.24], [0.18, 1.39], [0.13, 1.42], [0.08, 1.37], [0, 1.34]])
  const shape = (d) => {
    const theta = Math.atan2(d.z, d.x)
    const { x: radius, y } = side(d)
    const wave = theta + 0.14 * Math.sin(theta * 3)
    const belly = Math.pow(Math.abs(Math.sin((wave * CLOVES) / 2)), 0.5)
    const depth = 0.17 * smoothstep(radius, 0.1, 0.9) * (1 - smoothstep(y, 0.35, 0.85))
    const size = 1 + 0.06 * noise(Math.cos(theta) * 2, 1.5, Math.sin(theta) * 2)
    const r = radius * (1 - depth + depth * belly) * size * (1 + 0.004 * Math.sin(theta * 41))
    const lean = 0.07 * Math.pow(smoothstep(y, 0.5, 1.4), 2)
    return new THREE.Vector3(Math.cos(theta) * r + lean, y + 0.05 * belly * smoothstep(-y, 0.2, 0.6) * -1, Math.sin(theta) * r)
  }
  const group = new THREE.Group()
  group.add(body(shape, await skinMaterial(renderer, GARLIC_SKIN, texture, { clearcoat: 0.08, sheen: 0.25, sheenColor: new THREE.Color('#fff4e6') }), segments))
  const parts = []
  roots(parts, -0.72, 0.24, 120, 0.13, 77, ['#c2a57c', '#a5865c', '#dcc8a4'])
  group.add(bundle(parts))
  return group
}
