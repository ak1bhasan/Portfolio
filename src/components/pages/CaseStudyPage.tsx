import { ArrowLeft, ArrowRight, Github, Globe } from 'lucide-react'
import { Fragment, type MouseEvent, type ReactNode } from 'react'
import { caseStudies } from '../../data/caseStudies'
import { revealRef, revealStyle } from '../../hooks/useReveal'
import { isModifiedClick, navigateTo } from '../../lib/router'
import type { CaseStudy } from '../../types/portfolio'
import { Gallery } from '../ui/ImageLightbox'
import { External } from '../ui/Links'
import '../../styles/case-study.css'

function renderInlineCode(text: string): ReactNode {
  if (!text.includes('`')) return text
  const parts = text.split(/(`[^`]+`)/g)
  return parts.map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={index} className="inline-code">
          {part.slice(1, -1)}
        </code>
      )
    }
    return <Fragment key={index}>{part}</Fragment>
  })
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const otherStudy = Object.values(caseStudies).find(item => item.slug !== study.slug)

  function handleBackToProjects(event: MouseEvent<HTMLAnchorElement>) {
    if (isModifiedClick(event)) return
    event.preventDefault()
    navigateTo('/#projects')
  }

  function handleSwitchStudy(event: MouseEvent<HTMLAnchorElement>, path: string) {
    if (isModifiedClick(event)) return
    event.preventDefault()
    navigateTo(path)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <article className="case-study" aria-labelledby="case-study-title">
      <div className="wrap">
        <nav className="case-study-crumb" aria-label="Breadcrumb">
          <a href="/#projects" className="text-link back-link" onClick={handleBackToProjects}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Projects
          </a>
        </nav>

        <header className="case-study-hero" ref={revealRef}>
          <p className="kicker">{study.label}</p>
          <h1 id="case-study-title">{study.name}</h1>
          <p className="case-study-subtitle">{study.subtitle}</p>

          <dl className="case-study-facts">
            <div>
              <dt>Project type</dt>
              <dd>{study.projectType}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{study.role}</dd>
            </div>
          </dl>

          <p className="case-study-overview">{renderInlineCode(study.overview)}</p>

          <div className="case-study-actions">
            <External
              href={study.githubUrl}
              className="primary case-study-cta"
              label={'Source code for ' + study.name + ' on GitHub'}
            >
              <Github size={17} aria-hidden="true" />
              Source code
            </External>
            {study.liveDemoUrl && (
              <External
                href={study.liveDemoUrl}
                className="text-link case-study-live"
                label={'Live application for ' + study.name}
              >
                <Globe size={17} aria-hidden="true" />
                Live app
              </External>
            )}
          </div>
        </header>

        <section
          className={
            'case-study-section case-study-gallery' +
            (study.galleryTone === 'dark' ? ' feature-dark-frame' : '')
          }
          aria-labelledby="screenshots-heading"
          ref={revealRef}
          style={revealStyle(60)}
        >
          <div className="case-study-section-head">
            <p className="kicker">Visual walkthrough</p>
            <h2 id="screenshots-heading">Application screenshots</h2>
          </div>
          <Gallery title={study.name} images={study.gallery} />
        </section>

        <section className="case-study-section" aria-labelledby="problem-heading" ref={revealRef}>
          <div className="case-study-two-col">
            <div>
              <p className="kicker">Context</p>
              <h2 id="problem-heading">Problem and motivation</h2>
            </div>
            <div className="case-study-prose">
              {study.problem.map(paragraph => (
                <p key={paragraph}>{renderInlineCode(paragraph)}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="case-study-section" aria-labelledby="features-heading" ref={revealRef}>
          <div className="case-study-section-head">
            <p className="kicker">Capabilities</p>
            <h2 id="features-heading">Key features</h2>
          </div>
          <div className="case-study-feature-grid">
            {study.keyFeatures.map(group => (
              <div className="case-study-card" key={group.group}>
                <h3>{group.group}</h3>
                <ul className="case-study-list">
                  {group.items.map(item => (
                    <li key={item}>{renderInlineCode(item)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="case-study-section" aria-labelledby="architecture-heading" ref={revealRef}>
          <div className="case-study-section-head">
            <p className="kicker">System design</p>
            <h2 id="architecture-heading">System architecture</h2>
          </div>
          <p className="case-study-lead-text">{renderInlineCode(study.architecture.summary)}</p>
          <pre className="architecture-diagram" aria-label={study.name + ' architecture flow'}>
            <code>{study.architecture.diagram}</code>
          </pre>
          <dl className="architecture-layers">
            {study.architecture.layers.map(layer => (
              <div key={layer.name}>
                <dt>{renderInlineCode(layer.name)}</dt>
                <dd>{renderInlineCode(layer.detail)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="case-study-section" aria-labelledby="stack-heading" ref={revealRef}>
          <div className="case-study-two-col">
            <div>
              <p className="kicker">Implementation</p>
              <h2 id="stack-heading">Technology stack</h2>
            </div>
            <dl className="case-study-stack">
              {study.techStack.map(group => (
                <div key={group.layer}>
                  <dt>{group.layer}</dt>
                  <dd>{group.items.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="case-study-section" aria-labelledby="contributions-heading" ref={revealRef}>
          <div className="case-study-section-head">
            <p className="kicker">Ownership</p>
            <h2 id="contributions-heading">My individual contributions</h2>
          </div>
          <p className="case-study-lead-text">{renderInlineCode(study.contributions.intro)}</p>
          <div className={study.contributions.teamScope ? 'case-study-split' : 'case-study-single-card'}>
            <div className="case-study-card case-study-card-accent">
              <h3>Individual contributions</h3>
              <ul className="case-study-list">
                {study.contributions.personal.map(item => (
                  <li key={item}>{renderInlineCode(item)}</li>
                ))}
              </ul>
            </div>
            {study.contributions.teamScope && (
              <div className="case-study-card">
                <h3>Team and platform scope</h3>
                <ul className="case-study-list">
                  {study.contributions.teamScope.map(item => (
                    <li key={item}>{renderInlineCode(item)}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        <section className="case-study-section" aria-labelledby="challenges-heading" ref={revealRef}>
          <div className="case-study-section-head">
            <p className="kicker">Problem solving</p>
            <h2 id="challenges-heading">Technical challenges and solutions</h2>
          </div>
          <div className="case-study-split">
            {study.challenges.map(item => (
              <div className="case-study-card" key={item.title}>
                <h3>{item.title}</h3>
                <p className="challenge-label">Challenge</p>
                <p>{renderInlineCode(item.challenge)}</p>
                <p className="challenge-label">Solution</p>
                <p>{renderInlineCode(item.solution)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="case-study-section" aria-labelledby="decisions-heading" ref={revealRef}>
          <div className="case-study-two-col">
            <div>
              <p className="kicker">Trade-offs</p>
              <h2 id="decisions-heading">Engineering decisions</h2>
            </div>
            <div className="case-study-decisions">
              {study.decisions.map(decision => (
                <div key={decision.title} className="decision-item">
                  <h3>{renderInlineCode(decision.title)}</h3>
                  <p>{renderInlineCode(decision.detail)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="case-study-section" aria-labelledby="limitations-heading" ref={revealRef}>
          <div className="case-study-section-head">
            <p className="kicker">Scope &amp; next steps</p>
            <h2 id="limitations-heading">Limitations and future improvements</h2>
          </div>
          <div className="case-study-split">
            <div className="case-study-card">
              <h3>Current limitations</h3>
              <ul className="case-study-list">
                {study.limitations.map(item => (
                  <li key={item}>{renderInlineCode(item)}</li>
                ))}
              </ul>
            </div>
            <div className="case-study-card">
              <h3>Future improvements</h3>
              <ul className="case-study-list">
                {study.futureImprovements.map(item => (
                  <li key={item}>{renderInlineCode(item)}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <footer className="case-study-footer" ref={revealRef}>
          <div className="case-study-footer-links">
            <a href="/#projects" className="text-link back-link" onClick={handleBackToProjects}>
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Projects
            </a>
            <div className="case-study-footer-external">
              <External href={study.githubUrl} label={'Source code for ' + study.name + ' on GitHub'}>
                <Github size={17} aria-hidden="true" />
                Source code
              </External>
              {study.liveDemoUrl && (
                <External href={study.liveDemoUrl} label={'Live app for ' + study.name}>
                  <Globe size={17} aria-hidden="true" />
                  Live app
                </External>
              )}
            </div>
          </div>
          {otherStudy && (
            <a
              href={otherStudy.path}
              className="case-study-next"
              onClick={event => handleSwitchStudy(event, otherStudy.path)}
            >
              <span className="kicker">Next case study</span>
              <span className="case-study-next-title">
                {otherStudy.name}
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </a>
          )}
        </footer>
      </div>
    </article>
  )
}
