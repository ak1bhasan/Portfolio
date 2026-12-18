import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { MouseEvent } from 'react'
import { wheatDiseaseResearch as research } from '../../data/research'
import { revealRef, revealStyle } from '../../hooks/useReveal'
import { isModifiedClick, navigateTo } from '../../lib/router'
import { Gallery } from '../ui/ImageLightbox'
import { External } from '../ui/Links'
import '../../styles/research.css'

export function Research() {
  function handleExploreClick(event: MouseEvent<HTMLAnchorElement>) {
    if (isModifiedClick(event)) return
    event.preventDefault()
    navigateTo(research.path)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <section id="research" className="research" aria-labelledby="research-heading" tabIndex={-1}>
      <div className="wrap">
        <header className="research-section-head" ref={revealRef}>
          <h2 id="research-heading">Research &amp; Experiments</h2>
        </header>

        <div className="research-lead">
          <div className="research-copy" ref={revealRef} style={revealStyle(40)}>
            <p className="kicker">{research.eyebrow}</p>
            <h3 className="display">{research.title}</h3>
            <p className="research-primary-copy">{research.homepageDescription}</p>
            <p className="research-supporting-copy">{research.homepageSupporting}</p>

            <dl className="research-meta">
              <div>
                <dt>Focus</dt>
                <dd>{research.domains.join(' · ')}</dd>
              </div>
              <div className="research-meta-inline">
                <div>
                  <dt>Role</dt>
                  <dd>{research.role}</dd>
                </div>
                <div>
                  <dt>Affiliation</dt>
                  <dd>
                    <External
                      href={research.affiliation.websiteUrl}
                      className="research-affiliation-link"
                      label={`Visit ${research.affiliation.name} official website`}
                    >
                      {research.affiliation.name}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </External>
                  </dd>
                </div>
                <div>
                  <dt>Status</dt>
                  <dd>
                    <span className="research-status-dot" aria-hidden="true" />
                    {research.statusLabel}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="research-actions">
              <a
                href={research.path}
                className="research-cta"
                onClick={handleExploreClick}
              >
                Explore Research
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <External
                href={research.affiliation.researcherProfileUrl}
                className="research-secondary-link"
                label={`View official researcher profile at ${research.affiliation.name}`}
              >
                Researcher Profile
                <ArrowUpRight size={16} aria-hidden="true" />
              </External>
            </div>
          </div>

          <figure className="research-figure" ref={revealRef} style={revealStyle(90)}>
            <Gallery title={research.title} images={[research.interpretability.diagram]} />
            <figcaption className="research-caption">
              Conceptual illustration of the ongoing study at DeepNet Lab. No experimental metrics are shown.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
