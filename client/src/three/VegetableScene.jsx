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

// Gives the browser a turn to paint and handle input between heavy steps
const breathe = () => new Promise((done) => (window.requestIdleCallback ?? window.setTimeout)(done, { timeout: 200 }))

function chooseQuality() {
  const modest = window.matchMedia('(max-width: 767px)').matches || (navigator.deviceMemory ?? 8) <= 4
  return modest
    ? { segments: [128, 96], texture: 768, pixelRatio: 1.25 }
    : { segments: [160, 120], texture: 1024, pixelRatio: 1.75 }
}

export default function VegetableScene({ onReady, onError }) {
  const host = useRef(null)

  useEffect(() => {
    const element = host.current
    const quality = chooseQuality()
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
    let pixelRatio = Math.min(window.devicePixelRatio, quality.pixelRatio)
    renderer.setPixelRatio(pixelRatio)

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const animations = gsap.context(() => {})
    const tweens = []
    const rig = new THREE.Group()
    scene.add(rig)

    let cancelled = false
    let visible = true
    let drawn = 0
    let slow = 0
    let samples = 0
    let previous = 0

    const render = () => renderer.render(scene, camera)

    // One loop for the whole scene, capped at 60 frames a second
    const frame = () => {
      const now = performance.now()
      if (now - drawn < 15) return
      drawn = now
      render()
      // If frames are consistently slow, lower the resolution
      const gap = now - previous
      previous = now
      if (gap > 200) return
      samples += 1
      if (gap > 24) slow += 1
      if (samples < 90) return
      if (slow > 45 && pixelRatio > 1) {
        pixelRatio = Math.max(1, pixelRatio - 0.25)
        renderer.setPixelRatio(pixelRatio)
        resize()
      }
      samples = 0
      slow = 0
    }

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

    const animate = ({ float, time, spin }, index, holder, floater, shadow) => {
      animations.add(() => {
        const forever = { repeat: -1, yoyo: true, ease: 'sine.inOut' }
        tweens.push(
          gsap.from(holder.scale, { x: 0.6, y: 0.6, z: 0.6, duration: 0.8, ease: 'back.out(1.4)' }),
          gsap.from(holder.position, { y: '-=0.6', duration: 0.8, ease: 'power3.out' }),
          gsap.from(holder.rotation, { y: -1.2, duration: 1.1, ease: 'power3.out' }),
          gsap.from(shadow.material, { opacity: 0, duration: 0.8 }),
          gsap.to(floater.position, { y: float, x: index === 1 ? 0.08 : 0, duration: time, ...forever }),
          gsap.to(floater.rotation, { y: spin, duration: time * 1.7, ...forever }),
          gsap.to(floater.rotation, { x: 0.1 * (index - 1), z: index === 1 ? -0.09 : 0.07, duration: time * 1.25, ...forever }),
        )
      })
    }

    // Each vegetable appears as soon as it is ready, without waiting for the others
    const load = async () => {
      for (const [index, item] of LAYOUT.entries()) {
        await breathe()
        if (cancelled) return
        try {
          const model = await item.create({ renderer, ...quality })
          if (cancelled) return
          model.rotation.set(...item.turn)
          model.scale.setScalar(item.scale)
          await renderer.compileAsync(model, camera, scene)
          if (cancelled) return
          const holder = new THREE.Group()
          const floater = new THREE.Group()
          floater.add(model)
          holder.add(floater)
          holder.position.set(...item.at)
          const shadow = createShadow()
          shadow.position.set(item.at[0], item.at[1] - 1.22 * item.scale, item.at[2] - 0.3)
          rig.add(holder, shadow)
          if (!still) animate(item, index, holder, floater, shadow)
          render()
          onReady()
        } catch (error) {
          if (!cancelled) console.warn('A vegetable could not be drawn', error)
        }
      }
    }
    load()

    let onPointer
    if (!still && window.matchMedia('(pointer: fine)').matches) {
      animations.add(() => {
        const turnY = gsap.quickTo(rig.rotation, 'y', { duration: 0.9, ease: 'power3.out' })
        const turnX = gsap.quickTo(rig.rotation, 'x', { duration: 0.9, ease: 'power3.out' })
        onPointer = (e) => {
          if (!visible) return
          turnY((e.clientX / window.innerWidth - 0.5) * 0.22)
          turnX((e.clientY / window.innerHeight - 0.5) * 0.14)
        }
      })
      window.addEventListener('pointermove', onPointer, { passive: true })
    }

    if (!still) gsap.ticker.add(frame)

    // Stop all work when the hero is scrolled out of view
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return
      visible = entry.isIntersecting
      tweens.forEach((tween) => tween.paused(!visible))
      if (still) return
      if (visible) gsap.ticker.add(frame)
      else gsap.ticker.remove(frame)
    })
    watcher.observe(element)

    return () => {
      cancelled = true
      watcher.disconnect()
      sizes.disconnect()
      gsap.ticker.remove(frame)
      if (onPointer) window.removeEventListener('pointermove', onPointer)
      animations.revert()
      dispose()
      canvas.remove()
    }
  }, [onReady, onError])

  return <div ref={host} className="size-full" />
}
