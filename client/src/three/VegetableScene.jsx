import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import * as THREE from 'three'
import { createStage } from './stage'
import { createGarlic, createOnion, createPotato } from './vegetables'

// Position, size and resting angle, plus a separate floating rhythm for each vegetable
const LAYOUT = [
  { create: createOnion, at: [-1.35, 0.95, 0], scale: 1.16, turn: [0.28, -0.5, -0.36], float: 0.16, time: 3.2, spin: 0.45 },
  { create: createPotato, at: [1.45, -0.05, -0.5], scale: 1.08, turn: [0.3, -0.35, -0.42], float: 0.12, time: 4.1, spin: 0.3 },
  { create: createGarlic, at: [-0.35, -1.65, 0.9], scale: 0.9, turn: [0.42, 0.2, 0.14], float: 0.1, time: 2.7, spin: 0.55 },
]

// A soft round shadow drawn under each vegetable
function createShadow() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const g = canvas.getContext('2d')
  const fade = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  fade.addColorStop(0, 'rgba(70,55,30,0.28)')
  fade.addColorStop(1, 'rgba(70,55,30,0)')
  g.fillStyle = fade
  g.fillRect(0, 0, 128, 128)
  return new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 0.55),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false }),
  )
}

export default function VegetableScene({ onError }) {
  const host = useRef(null)

  useEffect(() => {
    const element = host.current
    let stage
    try {
      stage = createStage({ powerPreference: 'low-power' })
    } catch {
      onError()
      return undefined
    }
    const { renderer, scene, camera, dispose } = stage
    const canvas = renderer.domElement
    canvas.className = 'block size-full'
    element.appendChild(canvas)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))

    const rig = new THREE.Group()
    scene.add(rig)
    const items = LAYOUT.map((item) => {
      const holder = new THREE.Group()
      const floater = new THREE.Group()
      const model = item.create()
      model.rotation.set(...item.turn)
      model.scale.setScalar(item.scale)
      floater.add(model)
      holder.add(floater)
      holder.position.set(...item.at)
      const shadow = createShadow()
      shadow.position.set(item.at[0], item.at[1] - 1.22 * item.scale, item.at[2] - 0.3)
      rig.add(holder, shadow)
      return { ...item, holder, floater, shadow }
    })

    const render = () => renderer.render(scene, camera)
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = element
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      render()
    }
    const sizes = new ResizeObserver(resize)
    sizes.observe(element)
    resize()

    let loop
    let onPointer
    let visible = true
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      loop = gsap.timeline()
      items.forEach(({ holder, floater, shadow, float, time, spin }, i) => {
        const delay = 0.35 + i * 0.18
        // Entrance
        loop.from(holder.scale, { x: 0.2, y: 0.2, z: 0.2, duration: 1.2, ease: 'back.out(1.4)' }, delay)
        loop.from(holder.position, { y: '-=1.2', duration: 1.3, ease: 'power3.out' }, delay)
        loop.from(holder.rotation, { y: -2.2, duration: 1.6, ease: 'power3.out' }, delay)
        loop.from(shadow.material, { opacity: 0, duration: 1.2 }, delay)
        // Endless floating, each at its own pace
        const forever = { repeat: -1, yoyo: true, ease: 'sine.inOut' }
        loop.fromTo(floater.position, { y: 0, x: 0 }, { y: float, x: i === 1 ? 0.08 : 0, duration: time, ...forever }, delay + 1)
        loop.fromTo(floater.rotation, { y: 0, x: 0, z: 0 }, { y: spin, duration: time * 1.7, ...forever }, delay + 1)
        loop.to(floater.rotation, { x: 0.1 * (i - 1), z: i === 1 ? -0.09 : 0.07, duration: time * 1.25, ...forever }, delay + 1)
      })

      if (window.matchMedia('(pointer: fine)').matches) {
        const turnY = gsap.quickTo(rig.rotation, 'y', { duration: 0.9, ease: 'power3.out' })
        const turnX = gsap.quickTo(rig.rotation, 'x', { duration: 0.9, ease: 'power3.out' })
        onPointer = (e) => {
          turnY((e.clientX / window.innerWidth - 0.5) * 0.22)
          turnX((e.clientY / window.innerHeight - 0.5) * 0.14)
        }
        window.addEventListener('pointermove', onPointer, { passive: true })
      }

      gsap.ticker.add(render)
      return () => {
        gsap.ticker.remove(render)
        if (onPointer) window.removeEventListener('pointermove', onPointer)
      }
    })

    // Stop drawing when the hero is scrolled out of view
    const watcher = new IntersectionObserver(([entry]) => {
      if (!loop || entry.isIntersecting === visible) return
      visible = entry.isIntersecting
      loop.paused(!visible)
      if (visible) gsap.ticker.add(render)
      else gsap.ticker.remove(render)
    })
    watcher.observe(element)

    return () => {
      watcher.disconnect()
      sizes.disconnect()
      media.revert()
      gsap.ticker.remove(render)
      dispose()
      canvas.remove()
    }
  }, [onError])

  return <div ref={host} className="size-full" />
}
