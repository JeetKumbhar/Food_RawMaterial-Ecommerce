// Skin detail is painted once into textures on the graphics chip, then reused every frame.
// Computing it live for every pixel was the main cause of lag.
import * as THREE from 'three'

const NOISE = /* glsl */ `
vec3 hash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx) * 2.0 - 1.0;
}
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  #define G(x, y, z) dot(hash3(i + vec3(x, y, z)), f - vec3(x, y, z))
  return mix(mix(mix(G(0,0,0), G(1,0,0), u.x), mix(G(0,1,0), G(1,1,0), u.x), u.y),
             mix(mix(G(0,0,1), G(1,0,1), u.x), mix(G(0,1,1), G(1,1,1), u.x), u.y), u.z);
}
float fbm(vec3 p) { return noise(p) * 0.6 + noise(p * 2.1) * 0.3 + noise(p * 4.3) * 0.15; }
vec3 rgb(float r, float g, float b) { return pow(vec3(r, g, b) / 255.0, vec3(2.2)); }
// Noise stretched from top to bottom, for fibres running along the bulb
float fibre(vec3 d, float around, float along) {
  vec2 a = normalize(d.xz + vec2(1e-5));
  return noise(vec3(a * around, d.y * along));
}
`

// Heights are tiny, so they are scaled up to use the texture's range
const HEIGHT_SCALE = 30

const VERTEX = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }'

// surface must define: void surface(vec3 d, out vec3 col, out float height, out float rough)
export async function skinMaterial(renderer, surface, size, options, uniforms = {}) {
  const bake = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, detail: { value: false } },
    vertexShader: VERTEX,
    fragmentShader: `uniform bool detail; varying vec2 vUv; ${NOISE} ${surface}
      void main() {
        float phi = vUv.x * 6.28318530718, theta = (1.0 - vUv.y) * 3.14159265359;
        vec3 d = vec3(-cos(phi) * sin(theta), cos(theta), sin(phi) * sin(theta));
        vec3 col; float height; float rough;
        surface(d, col, height, rough);
        gl_FragColor = detail ? vec4(height * ${HEIGHT_SCALE}.0 + 0.5, rough, 0.0, 1.0) : vec4(col, 1.0);
      }`,
  })
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bake)
  const camera = new THREE.Camera()
  // Lets the browser compile in the background instead of freezing the page
  await renderer.compileAsync(quad, camera)

  const paint = (isDetail, settings) => {
    const target = new THREE.WebGLRenderTarget(size, size / 2, {
      depthBuffer: false,
      generateMipmaps: true,
      minFilter: THREE.LinearMipmapLinearFilter,
      wrapS: THREE.RepeatWrapping,
      anisotropy: 4,
      ...settings,
    })
    bake.uniforms.detail.value = isDetail
    renderer.setRenderTarget(target)
    renderer.render(quad, camera)
    renderer.setRenderTarget(null)
    return target.texture
  }
  const map = paint(false, { colorSpace: THREE.SRGBColorSpace })
  const relief = paint(true, { type: THREE.HalfFloatType })
  quad.geometry.dispose()
  bake.dispose()

  // The relief texture holds height in red (used for bumps) and roughness in green
  return new THREE.MeshPhysicalMaterial({ map, bumpMap: relief, bumpScale: 2.5, roughnessMap: relief, roughness: 1, ...options })
}
