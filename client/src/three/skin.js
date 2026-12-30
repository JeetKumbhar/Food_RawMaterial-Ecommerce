// Skin detail is calculated per pixel from 3D noise: no image files, no seams, sharp at any size.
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

// surface must define: void surface(vec3 d, out vec3 col, out float height, out float rough)
export function skinMaterial(name, surface, options, uniforms = {}) {
  const material = new THREE.MeshPhysicalMaterial(options)
  material.customProgramCacheKey = () => name
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 dir;\nvarying vec3 vDir;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDir = dir;')
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vDir;\n${NOISE}\n${surface}`)
      .replace('#include <color_fragment>', 'vec3 sCol; float sHeight; float sRough;\nsurface(normalize(vDir), sCol, sHeight, sRough);\ndiffuseColor.rgb = sCol;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = sRough;')
      .replace('#include <normal_fragment_maps>', `
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
        vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
        float det = dot(sx, r1);
        vec3 grad = sign(det) * (dFdx(sHeight) * r1 + dFdy(sHeight) * r2);
        normal = normalize(abs(det) * normal - grad);`)
  }
  return material
}
