import type { Ref } from 'vue'

/**
 * マウスポインターの動きを 0〜±1 に正規化し、滑らかに補間して
 * 対象要素の CSS カスタムプロパティ (`--px`, `--py`) へ反映する composable。
 */
export const usePointerParallax = (targetRef: Ref<HTMLElement | null>, damping = 0.1) => {
  let rafId = 0
  let targetX = 0
  let targetY = 0
  let currentX = 0
  let currentY = 0
  let isAnimating = false

  const updateVars = () => {
    const el = targetRef.value
    if (!el) return
    el.style.setProperty('--px', currentX.toFixed(4))
    el.style.setProperty('--py', currentY.toFixed(4))
  }

  const tick = () => {
    const el = targetRef.value
    if (!el) {
      isAnimating = false
      return
    }

    currentX += (targetX - currentX) * damping
    currentY += (targetY - currentY) * damping

    if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
      updateVars()
      rafId = window.requestAnimationFrame(tick)
    } else {
      currentX = targetX
      currentY = targetY
      updateVars()
      isAnimating = false
    }
  }

  const schedule = () => {
    if (!isAnimating) {
      isAnimating = true
      rafId = window.requestAnimationFrame(tick)
    }
  }

  const onPointerMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const rect = targetRef.value?.getBoundingClientRect()
    if (!rect?.width || !rect.height) return

    targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2))
    targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2))
    schedule()
  }

  const onPointerLeave = () => {
    targetX = 0
    targetY = 0
    schedule()
  }

  onMounted(() => {
    const el = targetRef.value
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    el.addEventListener('pointermove', onPointerMove, { passive: true })
    el.addEventListener('pointerleave', onPointerLeave, { passive: true })
  })

  onBeforeUnmount(() => {
    if (rafId) window.cancelAnimationFrame(rafId)
    const el = targetRef.value
    if (!el) return
    el.removeEventListener('pointermove', onPointerMove)
    el.removeEventListener('pointerleave', onPointerLeave)
  })
}
