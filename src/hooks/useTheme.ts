import { useCallback, useEffect, useState } from 'react'

export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const LIGHT_THEME_COLOR = '#FAFAF8'
const DARK_THEME_COLOR = '#101614'

function readStoredPreference(): ThemePreference {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === 'light' || raw === 'dark' || raw === 'system') return raw
  } catch {
    // Ignore storage failures in restricted browsing modes.
  }
  return 'system'
}

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia?.(DARK_QUERY).matches ? 'dark' : 'light'
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  return preference === 'system' ? getSystemTheme() : preference
}

function applyThemeToDocument(
  preference: ThemePreference,
  resolved: ResolvedTheme,
  animate: boolean,
) {
  const root = document.documentElement
  const allowTransition = animate && !window.matchMedia?.(REDUCED_MOTION_QUERY).matches

  if (allowTransition) {
    root.classList.add('theme-transitioning')
  }

  root.dataset.theme = resolved
  root.dataset.themePreference = preference

  const themeColorMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (themeColorMeta) {
    themeColorMeta.content = resolved === 'dark' ? DARK_THEME_COLOR : LIGHT_THEME_COLOR
  }

  if (allowTransition) {
    window.setTimeout(() => {
      root.classList.remove('theme-transitioning')
    }, 280)
  }
}

export function useTheme() {
  const [preference, setPreferenceState] = useState<ThemePreference>(readStoredPreference)
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    resolveTheme(readStoredPreference()),
  )

  useEffect(() => {
    const resolved = resolveTheme(preference)
    setResolvedTheme(resolved)
    applyThemeToDocument(preference, resolved, false)

    if (preference !== 'system') return
    const media = window.matchMedia?.(DARK_QUERY)
    if (!media) return

    const onSystemChange = () => {
      const next = media.matches ? 'dark' : 'light'
      setResolvedTheme(next)
      applyThemeToDocument('system', next, true)
    }

    media.addEventListener('change', onSystemChange)
    return () => media.removeEventListener('change', onSystemChange)
  }, [preference])

  const setPreference = useCallback((next: ThemePreference) => {
    try {
      if (next === 'system') {
        window.localStorage.removeItem(STORAGE_KEY)
      } else {
        window.localStorage.setItem(STORAGE_KEY, next)
      }
    } catch {
      // Ignore storage failures in restricted browsing modes.
    }
    const resolved = resolveTheme(next)
    setPreferenceState(next)
    setResolvedTheme(resolved)
    applyThemeToDocument(next, resolved, true)
  }, [])

  const toggleTheme = useCallback(() => {
    const next: ResolvedTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
    setPreference(next)
  }, [resolvedTheme, setPreference])

  return {
    preference,
    resolvedTheme,
    toggleTheme,
    setPreference,
  }
}
