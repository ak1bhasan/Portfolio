import type { RefCallback } from 'react'
import { zenflowFeatured as project } from '../../data/projects'
import { clearRevealRef, revealRef } from '../../hooks/useReveal'
import { Gallery } from './ImageLightbox'
import { ProjectLinks } from './ProjectLinks'

export function ZenFlowShowcase({
  skipReveal = false,
  itemRef,
}: {
  skipReveal?: boolean
  itemRef?: RefCallback<HTMLElement>
}) {
  return (
    <article
      className="feature"
      aria-labelledby="zenflow-heading"
      ref={node => {
        if (skipReveal) clearRevealRef(node)
        else revealRef(node)
        itemRef?.(node)
      }}
    >
      <Gallery title={project.name} images={project.gallery} />
      <div className="feature-copy">
        <p className="kicker">{project.label}</p>
        <h3 className="display" id="zenflow-heading">{project.name}</h3>
        <p>{project.description}</p>
        <p>{project.contribution}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  )
}
