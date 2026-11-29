<script setup lang="ts">
import type * as ThreeTypes from 'three'

const containerRef = ref<HTMLDivElement | null>(null)

let renderer: ThreeTypes.WebGLRenderer | null = null
let scene: ThreeTypes.Scene | null = null
let camera: ThreeTypes.PerspectiveCamera | null = null
let crossGeometry: ThreeTypes.ExtrudeGeometry | null = null
let edgesGeometry: ThreeTypes.EdgesGeometry | null = null
let glassMaterial: ThreeTypes.MeshPhysicalMaterial | null = null
let edgeMaterial: ThreeTypes.LineBasicMaterial | null = null
let resizeObserver: ResizeObserver | null = null
let timer: ThreeTypes.Timer | null = null
let animationFrameId = 0
let isUnmounted = false

let handlePointerMove: ((event: PointerEvent) => void) | null = null
let handlePointerLeave: (() => void) | null = null

const createCrossShape = (THREE: typeof ThreeTypes, armLength: number, halfThickness: number) => {
  const s = new THREE.Shape()
  const l = armLength
  const t = halfThickness

  // Clean 12-point symmetric "+" silhouette (rotated 45deg to form "×")
  s.moveTo(-t, l)
  s.lineTo(t, l)
  s.lineTo(t, t)
  s.lineTo(l, t)
  s.lineTo(l, -t)
  s.lineTo(t, -t)
  s.lineTo(t, -l)
  s.lineTo(-t, -l)
  s.lineTo(-t, -t)
  s.lineTo(-l, -t)
  s.lineTo(-l, t)
  s.lineTo(-t, t)
  s.closePath()

  return s
}

onMounted(async () => {
  const container = containerRef.value
  if (!container) return

  try {
    const THREE = await import('three')
    if (isUnmounted) return

    scene = new THREE.Scene()

    const width = container.clientWidth || 160
    const height = container.clientHeight || 160

    camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
    camera.position.z = 5.8

    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Soft architectural lighting + faint brand-color rim highlights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.55)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15)
    keyLight.position.set(3.5, 4.5, 6)
    scene.add(keyLight)

    const warmRim = new THREE.DirectionalLight(0xf7a631, 0.32)
    warmRim.position.set(-4, -3, 2.5)
    scene.add(warmRim)

    const coolRim = new THREE.DirectionalLight(0x8b5cf6, 0.32)
    coolRim.position.set(4, 2, -2)
    scene.add(coolRim)

    // Single seamless beveled cross geometry (no intersecting box seams)
    const shape = createCrossShape(THREE, 1.18, 0.24)
    crossGeometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
      curveSegments: 1,
    })
    crossGeometry.center()

    // Frosted glass body
    glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe6e8ee,
      roughness: 0.36,
      metalness: 0.04,
      transmission: 0.5,
      thickness: 0.45,
      ior: 1.35,
      clearcoat: 0.65,
      clearcoatRoughness: 0.28,
      transparent: true,
      opacity: 0.56,
    })

    // Fine architectural hairline edges
    edgesGeometry = new THREE.EdgesGeometry(crossGeometry, 24)
    edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x9aa0ad,
      transparent: true,
      opacity: 0.45,
    })

    const crossMesh = new THREE.Mesh(crossGeometry, glassMaterial)
    const edgeLines = new THREE.LineSegments(edgesGeometry, edgeMaterial)

    const crossGroup = new THREE.Group()
    crossGroup.add(crossMesh, edgeLines)
    crossGroup.rotation.z = Math.PI / 4
    scene.add(crossGroup)

    const handleResize = () => {
      if (!container || !renderer || !camera) return
      const nextW = container.clientWidth || 160
      const nextH = container.clientHeight || 160
      camera.aspect = nextW / nextH
      camera.updateProjectionMatrix()
      renderer.setSize(nextW, nextH)
    }

    resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      crossGroup.rotation.set(0.14, 0.24, Math.PI / 4)
      renderer.render(scene, camera)
      return
    }

    // Smooth pointer parallax state (normalized -1..1)
    const targetPointer = { x: 0, y: 0 }
    const smoothPointer = { x: 0, y: 0 }

    handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const vw = window.innerWidth || 1
      const vh = window.innerHeight || 1
      targetPointer.x = (event.clientX / vw) * 2 - 1
      targetPointer.y = (event.clientY / vh) * 2 - 1
    }

    handlePointerLeave = () => {
      targetPointer.x = 0
      targetPointer.y = 0
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)

    timer = new THREE.Timer()

    const animate = (timestamp?: number) => {
      animationFrameId = window.requestAnimationFrame(animate)
      timer?.update(timestamp)
      const elapsed = timer?.getElapsed() ?? 0

      // Smooth damping toward cursor
      smoothPointer.x += (targetPointer.x - smoothPointer.x) * 0.06
      smoothPointer.y += (targetPointer.y - smoothPointer.y) * 0.06

      // Graceful breathing float + subtle idle rotation + cursor tilt
      crossGroup.position.x = smoothPointer.x * 0.14
      crossGroup.position.y = Math.sin(elapsed * 0.9) * 0.08 - smoothPointer.y * 0.1

      crossGroup.rotation.x = Math.cos(elapsed * 0.4) * 0.14 + smoothPointer.y * 0.42
      crossGroup.rotation.y = Math.sin(elapsed * 0.45) * 0.34 + smoothPointer.x * 0.56
      crossGroup.rotation.z = Math.PI / 4 + Math.sin(elapsed * 0.3) * 0.1

      if (renderer && scene && camera) {
        renderer.render(scene, camera)
      }
    }

    animate()
  } catch {
    // WebGL unavailable: fail silently so the hero still renders cleanly
  }
})

onBeforeUnmount(() => {
  isUnmounted = true
  if (animationFrameId) {
    window.cancelAnimationFrame(animationFrameId)
  }
  if (handlePointerMove) {
    window.removeEventListener('pointermove', handlePointerMove)
  }
  if (handlePointerLeave) {
    window.removeEventListener('pointerleave', handlePointerLeave)
  }
  resizeObserver?.disconnect()
  timer?.dispose()
  crossGeometry?.dispose()
  edgesGeometry?.dispose()
  glassMaterial?.dispose()
  edgeMaterial?.dispose()
  if (renderer) {
    renderer.dispose()
    renderer.domElement.remove()
  }
})
</script>

<template>
  <div ref="containerRef" class="hero-cross-3d" aria-hidden="true"></div>
</template>

<style scoped>
.hero-cross-3d {
  pointer-events: none;
  user-select: none;
}

.hero-cross-3d :deep(canvas) {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
