let activeRaf = 0
let cleanupInterrupt: (() => void) | null = null

let wheelRaf = 0
let targetY = 0
let currentY = 0
let lastWheelTime = 0

const SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
])

function easeOutQuart(t: number): number {
  return 1 - (1 - t) ** 4
}

export function cancelSmoothWheel(): void {
  if (wheelRaf) {
    cancelAnimationFrame(wheelRaf)
    wheelRaf = 0
  }
  lastWheelTime = 0
}

export function cancelSmoothScroll(): void {
  if (activeRaf) {
    cancelAnimationFrame(activeRaf)
    activeRaf = 0
  }
  if (cleanupInterrupt) {
    cleanupInterrupt()
    cleanupInterrupt = null
  }
}

function getTargetScrollY(targetId: string): number {
  if (targetId === 'home') return 0
  const targetEl = document.getElementById(targetId)
  if (!targetEl) return window.scrollY

  const headerEl = document.querySelector<HTMLElement>('.masthead')
  const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 0
  const rawTop = window.scrollY + targetEl.getBoundingClientRect().top - headerHeight
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  )
  return Math.max(0, Math.min(rawTop, maxScroll))
}

/**
 * Smoothly scrolls to a target section ID (or 'home' top) using a GPU-friendly
 * ease-out curve that works consistently regardless of OS smooth-scroll settings
 * and cancels immediately on any manual wheel, touch, pointer, or keyboard input.
 */
export function smoothScrollToSection(targetId: string): void {
  cancelSmoothWheel()
  cancelSmoothScroll()

  const startY = window.scrollY
  const destinationY = getTargetScrollY(targetId)
  const distance = destinationY - startY

  if (Math.abs(distance) < 2) {
    window.scrollTo({ top: destinationY, behavior: 'instant' })
    return
  }

  const duration = Math.min(720, Math.max(420, Math.abs(distance) * 0.16))
  let startTime = 0

  const onInterrupt = () => cancelSmoothScroll()
  const onKeyDown = (event: KeyboardEvent) => {
    if (SCROLL_KEYS.has(event.key)) cancelSmoothScroll()
  }

  window.addEventListener('wheel', onInterrupt, { passive: true })
  window.addEventListener('touchstart', onInterrupt, { passive: true })
  window.addEventListener('pointerdown', onInterrupt, { passive: true })
  window.addEventListener('keydown', onKeyDown)

  cleanupInterrupt = () => {
    window.removeEventListener('wheel', onInterrupt)
    window.removeEventListener('touchstart', onInterrupt)
    window.removeEventListener('pointerdown', onInterrupt)
    window.removeEventListener('keydown', onKeyDown)
  }

  const step = (now: number) => {
    if (!startTime) startTime = now
    const progress = Math.min(1, (now - startTime) / duration)
    const nextY = startY + distance * easeOutQuart(progress)
    window.scrollTo({ top: nextY, behavior: 'instant' })

    if (progress < 1) {
      activeRaf = requestAnimationFrame(step)
    } else {
      activeRaf = 0
      cancelSmoothScroll()
    }
  }

  activeRaf = requestAnimationFrame(step)
}

function hasScrollableAncestor(target: EventTarget | null, deltaY: number): boolean {
  let node = target instanceof Element ? target : null
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.tagName === 'DIALOG' && (node as HTMLDialogElement).open) {
      return true
    }
    const style = window.getComputedStyle(node)
    const overflowY = style.overflowY
    if (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      node.scrollHeight > node.clientHeight + 1
    ) {
      const canScrollDown = deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1
      const canScrollUp = deltaY < 0 && node.scrollTop > 1
      if (canScrollDown || canScrollUp) return true
    }
    node = node.parentElement
  }
  return false
}

function normalizeWheelDelta(event: WheelEvent): number {
  if (event.deltaMode === 1) return event.deltaY * 32
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight
  return event.deltaY
}

/**
 * Installs lightweight, responsive exponential smoothing for discrete mouse-wheel
 * notches (e.g., 100px steps on Windows when OS animation effects are disabled).
 * Precision trackpad micro-deltas, touch scrolling, pinch/Ctrl zoom, open dialogs,
 * and nested scrollable elements remain 100% native.
 */
export function initSmoothWheel(): () => void {
  function step(now: number) {
    const dt = lastWheelTime ? Math.min((now - lastWheelTime) / 1000, 0.05) : 1 / 60
    lastWheelTime = now

    const diff = targetY - currentY
    if (Math.abs(diff) < 0.6) {
      currentY = targetY
      window.scrollTo({ top: currentY, behavior: 'instant' })
      wheelRaf = 0
      lastWheelTime = 0
      return
    }

    // Frame-rate-independent exponential glide (~90% settled in ~160ms).
    const alpha = 1 - Math.exp(-14 * dt)
    currentY += diff * alpha
    window.scrollTo({ top: currentY, behavior: 'instant' })
    wheelRaf = requestAnimationFrame(step)
  }

  function onWheel(event: WheelEvent) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
    if (document.querySelector('dialog[open]')) return

    // Preserve native inertia for fine-grained precision trackpad events.
    if (event.deltaMode === 0 && Math.abs(event.deltaY) < 40) {
      cancelSmoothWheel()
      return
    }

    const delta = normalizeWheelDelta(event)
    if (hasScrollableAncestor(event.target, delta)) return

    event.preventDefault()
    cancelSmoothScroll()

    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    )
    if (!wheelRaf) {
      currentY = window.scrollY
      targetY = currentY
      lastWheelTime = 0
    }
    targetY = Math.max(0, Math.min(maxScroll, targetY + delta))

    if (!wheelRaf) {
      wheelRaf = requestAnimationFrame(step)
    }
  }

  function onExternalScrollInterrupt() {
    cancelSmoothWheel()
  }

  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('touchstart', onExternalScrollInterrupt, { passive: true })
  window.addEventListener('pointerdown', onExternalScrollInterrupt, { passive: true })
  window.addEventListener('keydown', onExternalScrollInterrupt, { passive: true })

  return () => {
    cancelSmoothWheel()
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('touchstart', onExternalScrollInterrupt)
    window.removeEventListener('pointerdown', onExternalScrollInterrupt)
    window.removeEventListener('keydown', onExternalScrollInterrupt)
  }
}
