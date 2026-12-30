import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Renderer, studio lighting and camera. All lighting is generated locally.
export function createStage(options) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, ...options })
  renderer.toneMapping = THREE.NeutralToneMapping
  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const environment = pmrem.fromScene(room, 0.04)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.55
  room.dispose()
  pmrem.dispose()

  const key = new THREE.DirectionalLight('#fff1dc', 1.7)
  key.position.set(-3, 4, 5)
  const rim = new THREE.DirectionalLight('#f4f6ea', 1.1)
  rim.position.set(4, 2, -3)
  scene.add(key, rim, new THREE.HemisphereLight('#fffaf0', '#8a7a5c', 0.5))

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
  camera.position.set(0, 0, 12)

  const dispose = () => {
    scene.traverse((o) => {
      o.geometry?.dispose()
      o.material?.map?.dispose()
      o.material?.bumpMap?.dispose()
      o.material?.dispose()
    })
    environment.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }

  return { renderer, scene, camera, dispose }
}
