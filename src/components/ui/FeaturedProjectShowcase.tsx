import type { RefCallback } from 'react'
import { clearRevealRef, revealRef, revealStyle } from '../../hooks/useReveal'
import type { FeaturedProject } from '../../types/portfolio'
import { Gallery } from './ImageLightbox'
import { ProjectLinks } from './ProjectLinks'

export function FeaturedProjectShowcase({
  project,
  reverse = false,
  delayMs = 0,
  skipReveal = false,
  itemRef,
}: {
  project: FeaturedProject
  reverse?: boolean
  delayMs?: number
  skipReveal?: boolean
  itemRef?: RefCallback<HTMLElement>
}) {
  const classes = [
    'feature',
    reverse ? 'feature-reverse' : '',
    project.galleryTone === 'dark' ? 'feature-dark-frame' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article
      className={classes}
      aria-labelledby={`${project.id}-heading`}
      ref={node => {
        if (skipReveal) clearRevealRef(node)
        else revealRef(node)
        itemRef?.(node)
      }}
      style={skipReveal ? undefined : revealStyle(delayMs)}
    >
      <Gallery title={project.name} images={project.gallery} />
      <div className="feature-copy">
        <p className="kicker">{project.label}</p>
        <h3 className="display" id={`${project.id}-heading`}>{project.name}</h3>
        <p>{project.description}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
