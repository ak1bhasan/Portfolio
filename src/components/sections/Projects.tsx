import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import {
  additionalProjects,
  featuredProjects,
  moreProjects,
} from '../../data/projects'
import { clearRevealRef, revealRef, revealStyle } from '../../hooks/useReveal'
import { useSlidingIndicator } from '../../hooks/useSlidingIndicator'
import type { Project, ProjectCategory } from '../../types/portfolio'
import { FeaturedProjectShowcase } from '../ui/FeaturedProjectShowcase'
import { Gallery } from '../ui/ImageLightbox'
import { ProjectLinks } from '../ui/ProjectLinks'
import '../../styles/projects.css'

type Filter = 'all' | ProjectCategory
const categories: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ml-dl', label: 'AI & ML' },
  { id: 'software', label: 'Software' },
  { id: 'algorithms', label: 'Algorithms' },
]

const EXIT_MS = 135
const ENTER_MS = 225
const REPOSITION_MS = 270
const STAGGER_MS = 35
const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

function getVisibleKeys(filter: Filter): Set<string> {
  const keys = new Set<string>()
  const matches = (project: Project) => filter === 'all' || project.category === filter
  for (const project of featuredProjects) {
    if (matches(project)) keys.add(project.id)
  }
  for (const project of additionalProjects) {
    if (matches(project)) keys.add(project.id)
  }
  if (moreProjects.some(matches)) keys.add('project-index')
  return keys
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <details className="project-row">
      <summary>
        <span>{project.name}</span>
        <span className="row-subject">{project.label}</span>
        <Plus size={20} className="more-icon" aria-hidden="true" />
      </summary>
      <div className="row-body">
        <div>
          <p>{project.description}</p>
          <ProjectLinks project={project} />
        </div>
        {project.screenshot && <Gallery title={project.name} images={[project.screenshot]} />}
      </div>
    </details>
  )
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')
  const [displayedFilter, setDisplayedFilter] = useState<Filter>('all')
  const hasFiltered = useRef(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef(new Map<string, HTMLElement>())
  const exitTimerRef = useRef<number | null>(null)
  const pendingFlipRef = useRef<{
    firstRects: Map<string, DOMRect>
    prevKeys: Set<string>
  } | null>(null)

  const {
    containerRef: filtersRef,
    indicatorRef: filterIndicatorRef,
    registerItem: registerFilter,
  } = useSlidingIndicator<HTMLDivElement>(activeFilter, { bottomInsetPx: 2 })

  const registerProjectItem = useCallback(
    (key: string) => (node: HTMLElement | null) => {
      if (node) {
        itemRefs.current.set(key, node)
      } else {
        itemRefs.current.delete(key)
      }
    },
    [],
  )

  const cancelRunningAnimations = useCallback(() => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current)
      exitTimerRef.current = null
    }
    for (const el of itemRefs.current.values()) {
      for (const anim of el.getAnimations()) {
        anim.cancel()
      }
    }
  }, [])

  useEffect(() => cancelRunningAnimations, [cancelRunningAnimations])

  function handleSelectFilter(nextFilter: Filter) {
    if (nextFilter === activeFilter && nextFilter === displayedFilter) return
    hasFiltered.current = true
    setActiveFilter(nextFilter)
    cancelRunningAnimations()

    const currentKeys = getVisibleKeys(displayedFilter)
    const nextKeys = getVisibleKeys(nextFilter)
    const exitingNodes: HTMLElement[] = []

    for (const key of currentKeys) {
      if (!nextKeys.has(key)) {
        const el = itemRefs.current.get(key)
        if (el) exitingNodes.push(el)
      }
    }

    const commitFilter = () => {
      exitTimerRef.current = null
      const firstRects = new Map<string, DOMRect>()
      const stayingKeys = new Set<string>()
      for (const [key, el] of itemRefs.current.entries()) {
        if (nextKeys.has(key)) {
          firstRects.set(key, el.getBoundingClientRect())
          stayingKeys.add(key)
        }
      }
      pendingFlipRef.current = { firstRects, prevKeys: stayingKeys }
      setDisplayedFilter(nextFilter)
    }

    if (exitingNodes.length === 0) {
      if (stageRef.current) stageRef.current.style.minHeight = ''
      commitFilter()
      return
    }

    if (stageRef.current) {
      stageRef.current.style.minHeight = `${stageRef.current.offsetHeight}px`
    }

    for (const el of exitingNodes) {
      el.animate(
        [
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          { opacity: 0, transform: 'translate3d(0, 4px, 0)' },
        ],
        { duration: EXIT_MS, easing: 'ease-out', fill: 'forwards' },
      )
    }

    exitTimerRef.current = window.setTimeout(commitFilter, EXIT_MS)
  }

  useLayoutEffect(() => {
    const pending = pendingFlipRef.current
    if (!pending) return
    pendingFlipRef.current = null

    if (stageRef.current) {
      stageRef.current.style.minHeight = ''
    }

    const { firstRects, prevKeys } = pending
    const visibleKeys = getVisibleKeys(displayedFilter)
    let enterIndex = 0

    for (const key of visibleKeys) {
      const el = itemRefs.current.get(key)
      if (!el) continue

      for (const anim of el.getAnimations()) {
        anim.cancel()
      }

      const first = firstRects.get(key)
      if (prevKeys.has(key) && first) {
        const last = el.getBoundingClientRect()
        const dx = first.left - last.left
        const dy = first.top - last.top
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          el.animate(
            [
              { transform: `translate3d(${dx}px, ${dy}px, 0)` },
              { transform: 'translate3d(0, 0, 0)' },
            ],
            { duration: REPOSITION_MS, easing: EASING, fill: 'none' },
          )
        }
      } else {
        const delay = Math.min(enterIndex * STAGGER_MS, 140)
        enterIndex += 1
        el.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 8px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' },
          ],
          { duration: ENTER_MS, delay, easing: EASING, fill: 'backwards' },
        )
      }
    }
  }, [displayedFilter])

  const matches = (project: Project) =>
    displayedFilter === 'all' || project.category === displayedFilter
  const visibleFeatured = featuredProjects.filter(matches)
  const visibleAdditional = additionalProjects.filter(matches)
  const visibleMore = moreProjects.filter(matches)
  const total = visibleFeatured.length + visibleAdditional.length + visibleMore.length
  const skipReveal = hasFiltered.current

  return (
    <section id="projects" className="wrap projects" aria-labelledby="projects-heading" tabIndex={-1}>
      <div className="project-heading" ref={skipReveal ? clearRevealRef : revealRef}>
        <h2 id="projects-heading">Projects</h2>
        <div className="filters" ref={filtersRef} role="group" aria-label="Filter projects">
          {categories.map(option => (
            <button
              key={option.id}
              ref={registerFilter(option.id)}
              type="button"
              aria-pressed={activeFilter === option.id}
              onClick={() => handleSelectFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
          <span
            ref={filterIndicatorRef}
            className="sliding-indicator filter-sliding-indicator"
            aria-hidden="true"
          />
        </div>
      </div>
      <span className="sr-only" role="status">{total} projects shown</span>

      <div className="projects-stage" ref={stageRef}>
        {visibleFeatured.length > 0 && (
          <div className="featured-list">
            {visibleFeatured.map((project, index) => (
              <FeaturedProjectShowcase
                key={project.id}
                project={project}
                reverse={index % 2 === 1}
                delayMs={index * 80}
                skipReveal={skipReveal}
                itemRef={registerProjectItem(project.id)}
              />
            ))}
          </div>
        )}

        {visibleAdditional.length > 0 && (
          <div className="additional-block">
            {visibleFeatured.length > 0 && (
              <h3 className="kicker section-subkicker">Additional projects</h3>
            )}
            <div className="studies">
              {visibleAdditional.map((project, index) => (
                <article
                  className={'study ' + project.id + (project.screenshot ? '' : ' study-text')}
                  key={project.id}
                  ref={node => {
                    if (skipReveal) clearRevealRef(node)
                    else revealRef(node)
                    registerProjectItem(project.id)(node)
                  }}
                  style={skipReveal ? undefined : revealStyle((index % 2) * 80)}
                >
                  {project.screenshot && <Gallery title={project.name} images={[project.screenshot]} />}
                  <p className="kicker">{project.label}</p>
                  <h3 className="display">{project.name}</h3>
                  {project.resultHighlight && (
                    <p className="study-result">{project.resultHighlight}</p>
                  )}
                  <p>{project.description}</p>
                  <ProjectLinks project={project} />
                </article>
              ))}
            </div>
          </div>
        )}

        {visibleMore.length > 0 && (
          <div
            className="project-index"
            ref={node => {
              if (skipReveal) clearRevealRef(node)
              else revealRef(node)
              registerProjectItem('project-index')(node)
            }}
          >
            <h3 className="kicker">
              {visibleFeatured.length > 0 || visibleAdditional.length > 0
                ? 'More projects'
                : 'Algorithm visualizers'}
            </h3>
            {visibleMore.map(project => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
