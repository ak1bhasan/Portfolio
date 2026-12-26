import type { CSSProperties } from 'react'

let observer: IntersectionObserver | null = null
const pendingNodes = new Set<HTMLElement>()
let scrollRaf = 0
let listeningScroll = false

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  )
}

function revealNode(node: HTMLElement): void {
  node.dataset.reveal = 'visible'
  pendingNodes.delete(node)
  observer?.unobserve(node)
  if (pendingNodes.size === 0) stopScrollFallback()
}

function sweepVisiblePending(): void {
  scrollRaf = 0
  if (pendingNodes.size === 0) {
    stopScrollFallback()
    return
  }
  const atBottom =
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4
  const cutoff = window.innerHeight - 40
  for (const node of [...pendingNodes]) {
    if (!node.isConnected) {
      pendingNodes.delete(node)
      observer?.unobserve(node)
      continue
    }
    const rect = node.getBoundingClientRect()
    if (atBottom || rect.top <= cutoff || rect.bottom <= window.innerHeight) {
      revealNode(node)
    }
  }
  if (pendingNodes.size === 0) stopScrollFallback()
}

function onScrollCheck(): void {
  if (scrollRaf) return
  scrollRaf = requestAnimationFrame(sweepVisiblePending)
}

function startScrollFallback(): void {
  if (listeningScroll || typeof window === 'undefined') return
  listeningScroll = true
  window.addEventListener('scroll', onScrollCheck, { passive: true })
  window.addEventListener('resize', onScrollCheck, { passive: true })
}

function stopScrollFallback(): void {
  if (!listeningScroll || typeof window === 'undefined') return
  listeningScroll = false
  window.removeEventListener('scroll', onScrollCheck)
  window.removeEventListener('resize', onScrollCheck)
  if (scrollRaf) {
    cancelAnimationFrame(scrollRaf)
    scrollRaf = 0
  }
}

function getObserver(): IntersectionObserver | null {
  if (observer || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return observer
  }
  observer = new IntersectionObserver(
    entries => {
      const cutoff = window.innerHeight - 40
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top <= cutoff) {
          revealNode(entry.target as HTMLElement)
        }
      }
    },
    {
      threshold: 0,
      rootMargin: '0px 0px -40px 0px',
    },
  )
  return observer
}

/**
 * Callback ref that opts a mounted element into a once-only scroll-reveal
 * entrance (fade + 20px upward glide) when it enters the viewport.
 * Leaves elements immediately visible under reduced motion, above the fold,
 * or if IntersectionObserver is unavailable, and sweeps on fast scroll.
 */
export function revealRef(node: HTMLElement | null): void {
  if (!node || node.dataset.reveal) return

  for (const existing of [...pendingNodes]) {
    if (!existing.isConnected) {
      pendingNodes.delete(existing)
      observer?.unobserve(existing)
    }
  }

  if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
    node.dataset.reveal = 'visible'
    return
  }

  const rect = node.getBoundingClientRect()
  if (rect.top < window.innerHeight * 0.88) {
    node.dataset.reveal = 'visible'
    return
  }

  const io = getObserver()
  if (!io) {
    node.dataset.reveal = 'visible'
    return
  }

  node.dataset.reveal = 'pending'
  pendingNodes.add(node)
  io.observe(node)
  startScrollFallback()
}

/**
 * Callback ref that clears any scroll-reveal state and unobserves the element
 * so elements shown after a filter interaction appear immediately.
 */
export function clearRevealRef(node: HTMLElement | null): void {
  if (!node) return
  pendingNodes.delete(node)
  observer?.unobserve(node)
  delete node.dataset.reveal
  if (pendingNodes.size === 0) stopScrollFallback()
}

export function revealStyle(delayMs: number): CSSProperties | undefined {
  if (delayMs <= 0 || prefersReducedMotion()) return undefined
  const clamped = Math.min(delayMs, 240)
  return { '--reveal-delay': `${clamped}ms` } as CSSProperties
}
