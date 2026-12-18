import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'

export interface SlidingIndicatorOptions {
  /**
   * Pixel offset subtracted from the target's bottom edge to position the top
   * edge of the 2px indicator (e.g. `3.6` matches `bottom: 0.1rem` on nav links).
   */
  bottomInsetPx?: number
}

/**
 * Positions and smoothly animates a single shared underline indicator using
 * exact sub-pixel `getBoundingClientRect()` coordinates (`translate3d` + `width`).
 * Avoids `width: 1px` + `scaleX()` sub-pixel rounding bugs at 125%/150% Windows
 * DPI scaling or browser zoom, triggers zero React re-renders, and snaps cleanly
 * on initial mount and resize.
 */
export function useSlidingIndicator<T extends HTMLElement = HTMLElement>(
  activeKey: string | null,
  options: SlidingIndicatorOptions = {},
) {
  const { bottomInsetPx = 2 } = options
  const containerRef = useRef<T | null>(null)
  const indicatorRef = useRef<HTMLSpanElement | null>(null)
  const itemsRef = useRef(new Map<string, HTMLElement>())
  const initializedRef = useRef(false)
  const wasVisibleRef = useRef(false)

  const registerItem = useCallback(
    (key: string) => (node: HTMLElement | null) => {
      if (node) {
        itemsRef.current.set(key, node)
      } else {
        itemsRef.current.delete(key)
      }
    },
    [],
  )

  const syncPosition = useCallback(
    (immediate: boolean) => {
      const container = containerRef.current
      const indicator = indicatorRef.current
      if (!container || !indicator) return

      const target = activeKey ? itemsRef.current.get(activeKey) : undefined
      if (!target || target.offsetWidth === 0 || container.offsetParent === null) {
        if (immediate) {
          indicator.style.transition = 'none'
        } else {
          indicator.style.transition = ''
        }
        indicator.style.opacity = '0'
        wasVisibleRef.current = false
        if (immediate) {
          void indicator.offsetWidth
          indicator.style.transition = ''
        }
        return
      }

      const containerRect = container.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()
      const x = targetRect.left - containerRect.left
      const y = targetRect.bottom - containerRect.top - bottomInsetPx
      const width = targetRect.width
      const nextTransform = `translate3d(${x}px, ${y}px, 0)`
      const nextWidth = `${width}px`

      // Snap without sliding on first mount, on resize/font-load, or when
      // transitioning from an inactive state (so it never flies in from x=0).
      const snapPosition =
        immediate || !initializedRef.current || !wasVisibleRef.current

      if (snapPosition) {
        indicator.style.transition = 'none'
        indicator.style.transform = nextTransform
        indicator.style.width = nextWidth
        indicator.style.opacity = '1'
        void indicator.offsetWidth
        indicator.style.transition = ''
      } else {
        indicator.style.transition = ''
        indicator.style.transform = nextTransform
        indicator.style.width = nextWidth
        indicator.style.opacity = '1'
      }

      initializedRef.current = true
      wasVisibleRef.current = true
    },
    [activeKey, bottomInsetPx],
  )

  const syncRef = useRef(syncPosition)
  syncRef.current = syncPosition

  useLayoutEffect(() => {
    syncPosition(false)
  }, [syncPosition])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const snap = () => syncRef.current(true)

    const resizeObserver =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(snap)
    if (resizeObserver) {
      resizeObserver.observe(container)
      for (const el of itemsRef.current.values()) {
        resizeObserver.observe(el)
      }
    }

    window.addEventListener('resize', snap)
    let cancelled = false
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) snap()
      })
    }

    return () => {
      cancelled = true
      resizeObserver?.disconnect()
      window.removeEventListener('resize', snap)
    }
  }, [])

  return { containerRef, indicatorRef, registerItem }
}
