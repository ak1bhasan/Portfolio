import type { MouseEvent } from 'react'
import { getCaseStudy } from '../data/caseStudies'
import { getResearchStudy } from '../data/research'

export type AppRoute =
  | { kind: 'home' }
  | { kind: 'case-study'; slug: string }
  | { kind: 'research'; slug: string }

const NAV_EVENT = 'portfolio:navigate'

function normalizePathname(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed || '/'
}

export function getRouteFromLocation(): AppRoute {
  const pathname = normalizePathname(window.location.pathname)

  const projectMatch = /^\/projects\/([a-z0-9-]+)$/i.exec(pathname)
  if (projectMatch) {
    const slug = projectMatch[1].toLowerCase()
    if (getCaseStudy(slug)) {
      return { kind: 'case-study', slug }
    }
  }

  const researchMatch = /^\/research\/([a-z0-9-]+)$/i.exec(pathname)
  if (researchMatch) {
    const slug = researchMatch[1].toLowerCase()
    if (getResearchStudy(slug)) {
      return { kind: 'research', slug }
    }
  }

  return { kind: 'home' }
}

export function isModifiedClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  )
}

export function navigateTo(url: string, options?: { replace?: boolean }) {
  if (options?.replace) {
    window.history.replaceState(null, '', url)
  } else {
    window.history.pushState(null, '', url)
  }
  window.dispatchEvent(new Event(NAV_EVENT))
}

export function subscribeToRoute(listener: () => void): () => void {
  window.addEventListener('popstate', listener)
  window.addEventListener(NAV_EVENT, listener)
  return () => {
    window.removeEventListener('popstate', listener)
    window.removeEventListener(NAV_EVENT, listener)
  }
}
