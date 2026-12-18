import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'
import { Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../../data/profile'
import { isModifiedClick, navigateTo } from '../../lib/router'
import { smoothScrollToSection } from '../../lib/smoothScroll'
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator'
import { useTheme } from '../../hooks/useTheme'
import { BrandMark } from '../ui/BrandMark'
import '../../styles/navigation.css'

const navSections = [
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'about', label: 'About' },
  { id: 'competitive-programming', label: 'Competitive' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

const scrollTargets = ['home', ...navSections.map(section => section.id)]
const SCROLL_KEYS = new Set([
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
  ' ',
])

interface ScrollLockState {
  targetId: string
  expiresAt: number
  lastY: number
  lastMoveAt: number
  hasMoved: boolean
}

interface CachedSection {
  id: string
  top: number
}

function useActiveSection(
  headerRef: React.RefObject<HTMLElement | null>,
  enabled: boolean,
) {
  const [active, setActive] = useState('home')
  const activeRef = useRef('home')
  const lockRef = useRef<ScrollLockState | null>(null)
  const scheduleRef = useRef<() => void>(() => {})

  const setActiveSafe = useCallback((next: string) => {
    if (activeRef.current === next) return
    activeRef.current = next
    setActive(next)
  }, [])

  const lockToSection = useCallback(
    (id: string) => {
      const now = performance.now()
      lockRef.current = {
        targetId: id,
        expiresAt: now + 950,
        lastY: window.scrollY,
        lastMoveAt: now,
        hasMoved: false,
      }
      setActiveSafe(id)
      scheduleRef.current()
    },
    [setActiveSafe],
  )

  useEffect(() => {
    if (!enabled) return
    let frame = 0
    let cachedSections: CachedSection[] = []
    let cachedHeaderHeight = 80
    let cachedMaxScroll = 0

    function measureLayout() {
      const y = window.scrollY
      cachedHeaderHeight = headerRef.current?.getBoundingClientRect().height ?? 80
      cachedMaxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      cachedSections = []
      for (const id of scrollTargets) {
        const el = document.getElementById(id)
        if (el) {
          cachedSections.push({
            id,
            top: y + el.getBoundingClientRect().top,
          })
        }
      }
    }

    function computeCurrentSection(y: number): string {
      const probe = y + Math.min(220, window.innerHeight * 0.28)
      if (y >= cachedMaxScroll - 3 && cachedMaxScroll > 0) return 'contact'

      let current = 'home'
      for (const section of cachedSections) {
        // Small 6px hysteresis buffer avoids flickering right on a section boundary.
        const threshold = section.id === activeRef.current ? probe + 6 : probe - 2
        if (section.top <= threshold) current = section.id
      }
      return current
    }

    function update() {
      frame = 0
      const y = window.scrollY
      const lock = lockRef.current
      if (lock) {
        const now = performance.now()
        if (Math.abs(y - lock.lastY) > 1) {
          lock.lastY = y
          lock.lastMoveAt = now
          lock.hasMoved = true
        }

        const targetSection = cachedSections.find(s => s.id === lock.targetId)
        const targetScrollY =
          lock.targetId === 'home'
            ? 0
            : targetSection
              ? Math.max(0, Math.min(targetSection.top - cachedHeaderHeight, cachedMaxScroll))
              : y
        const atTarget = Math.abs(y - targetScrollY) <= 6
        const settledAfterScroll = lock.hasMoved && now - lock.lastMoveAt > 140
        const settledWithoutScroll = !lock.hasMoved && now - lock.lastMoveAt > 260

        if (atTarget || settledAfterScroll || settledWithoutScroll || now >= lock.expiresAt) {
          const targetId = lock.targetId
          lockRef.current = null
          const atBottom = y >= cachedMaxScroll - 3 && cachedMaxScroll > 0
          if (!(targetId === 'resume' && atBottom)) {
            setActiveSafe(computeCurrentSection(y))
          }
        }
        return
      }

      setActiveSafe(computeCurrentSection(y))
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    scheduleRef.current = schedule

    function handleRelayout() {
      measureLayout()
      schedule()
    }

    function cancelLockOnManualInput() {
      if (!lockRef.current) return
      lockRef.current = null
      schedule()
    }

    function onKeyDown(event: KeyboardEvent) {
      if (SCROLL_KEYS.has(event.key)) cancelLockOnManualInput()
    }

    function onPointerDown(event: PointerEvent) {
      if (!headerRef.current?.contains(event.target as Node)) {
        cancelLockOnManualInput()
      }
    }

    const resize = new ResizeObserver(handleRelayout)
    resize.observe(document.body)
    measureLayout()
    schedule()

    let cancelled = false
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) handleRelayout()
      })
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', handleRelayout)
    window.addEventListener('wheel', cancelLockOnManualInput, { passive: true })
    window.addEventListener('touchstart', cancelLockOnManualInput, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      cancelled = true
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', handleRelayout)
      window.removeEventListener('wheel', cancelLockOnManualInput)
      window.removeEventListener('touchstart', cancelLockOnManualInput)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
      cancelAnimationFrame(frame)
    }
  }, [enabled, headerRef, setActiveSafe])

  return { active, lockToSection }
}

export function Navbar({ activeSubpageSection }: { activeSubpageSection?: 'projects' | 'research' }) {
  const isSubpage = Boolean(activeSubpageSection)
  const header = useRef<HTMLElement>(null)
  const { active: scrollActive, lockToSection } = useActiveSection(header, !isSubpage)
  const active = activeSubpageSection ?? scrollActive
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const { resolvedTheme, toggleTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  const themeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme'

  const underlineKey = active !== 'home' && active !== 'contact' ? active : null
  const { containerRef, indicatorRef, registerItem } = useSlidingIndicator<HTMLElement>(
    underlineKey,
    { bottomInsetPx: 3.6 },
  )

  useEffect(() => {
    if (!open) return
    const desktop = matchMedia('(min-width: 56rem)')
    function close() { setOpen(false) }
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) close()
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close()
        trigger.current?.focus()
      }
    }
    desktop.addEventListener('change', close)
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (isModifiedClick(event)) {
      return
    }
    event.preventDefault()
    setOpen(false)
    if (isSubpage) {
      navigateTo(id === 'home' ? '/' : '/#' + id)
      return
    }
    lockToSection(id)
    smoothScrollToSection(id)
    window.history.replaceState(null, '', '#' + id)
    document.getElementById(id)?.focus({ preventScroll: true })
  }

  return (
    <header className="masthead" ref={header}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="wrap masthead-inner">
        <a
          className="brand"
          href={isSubpage ? '/' : '#home'}
          onClick={event => handleNavClick(event, 'home')}
          aria-label={profile.name + ' home'}
        >
          <BrandMark size={36} />
          {profile.shortName}
        </a>
        <div className="nav-controls">
          <button
            type="button"
            className="theme-toggle theme-toggle-mobile"
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={isDark}
            title={themeLabel}
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            type="button" ref={trigger} className="menu-toggle"
            aria-expanded={open} aria-controls="site-links"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav
          id="site-links"
          ref={containerRef}
          className={open ? 'site-links is-open' : 'site-links'}
          aria-label="Main"
        >
          {navSections.map(({ id, label }) => (
            <a
              key={id} href={isSubpage ? '/#' + id : '#' + id}
              ref={id === 'contact' ? undefined : registerItem(id)}
              aria-current={active === id ? 'location' : undefined}
              className={id === 'contact' ? 'contact-link' : 'nav-link'}
              onClick={event => handleNavClick(event, id)}
            >
              {id === 'contact' && <Mail size={17} aria-hidden="true" />}
              {label}
            </a>
          ))}
          <button
            type="button"
            className="theme-toggle theme-toggle-desktop"
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={isDark}
            title={themeLabel}
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <span
            ref={indicatorRef}
            className="sliding-indicator nav-sliding-indicator"
            aria-hidden="true"
          />
        </nav>
      </div>
    </header>
  )
}
