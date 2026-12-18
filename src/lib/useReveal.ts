import type { CSSProperties } from 'react'

let observer: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (observer || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return observer
  }
  observer = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          const target = entry.target as HTMLElement
          target.dataset.reveal = 'visible'
          observer?.unobserve(target)
        }
      }
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -48px 0px',
    },
  )
  return observer
}

/**
 * Callback ref that opts a mounted element into a once-only scroll-reveal
 * entrance (gentle fade + 18px upward glide) as it scrolls into the viewport.
 * Leaves elements visible if JS/IntersectionObserver is unavailable.
 */
export function revealRef(node: HTMLElement | null): void {
  if (!node || node.dataset.reveal) return

  if (typeof IntersectionObserver === 'undefined') {
    node.dataset.reveal = 'visible'
    return
  }

  const rect = node.getBoundingClientRect()
  if (rect.top < window.innerHeight * 0.85) {
    node.dataset.reveal = 'visible'
    return
  }

  const io = getObserver()
  if (!io) {
    node.dataset.reveal = 'visible'
    return
  }

  node.dataset.reveal = 'pending'
  io.observe(node)
}

/**
 * Callback ref that clears any scroll-reveal state and unobserves the element
 * so elements shown after a filter interaction appear immediately.
 */
export function clearRevealRef(node: HTMLElement | null): void {
  if (!node) return
  observer?.unobserve(node)
  delete node.dataset.reveal
}

export function revealStyle(delayMs: number): CSSProperties | undefined {
  return delayMs > 0 ? ({ '--reveal-delay': `${delayMs}ms` } as CSSProperties) : undefined
}
