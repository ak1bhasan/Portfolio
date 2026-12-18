import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import type { MouseEvent } from 'react'
import { revealRef, revealStyle } from '../../hooks/useReveal'
import { isModifiedClick, navigateTo } from '../../lib/router'
import type { ResearchStudy } from '../../types/portfolio'
import { Gallery } from '../ui/ImageLightbox'
import { External } from '../ui/Links'
import { ResearchOutputs } from '../ui/ResearchOutputs'
import { ResearchPipelineDiagram } from '../ui/ResearchPipelineDiagram'
import '../../styles/research-page.css'

export function ResearchOverviewPage({ study }: { study: ResearchStudy }) {
  function handleBackToResearch(event: MouseEvent<HTMLAnchorElement>) {
    if (isModifiedClick(event)) return
    event.preventDefault()
    navigateTo('/#research')
  }

  return (
    <article className="research-page" aria-labelledby="research-page-title">
      <div className="wrap">
        <nav className="research-crumb" aria-label="Breadcrumb">
          <a href="/#research" className="text-link back-link" onClick={handleBackToResearch}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Research
          </a>
        </nav>

        {/* 1. Research Overview */}
        <header className="research-page-hero" ref={revealRef}>
          <div className="research-status-bar">
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              Research in progress
            </span>
            <span className="research-affiliation-tag">Research Overview · {study.affiliation.name}</span>
          </div>

          <h1 id="research-page-title">{study.title}</h1>
          <p className="research-page-summary">{study.summary}</p>

          <dl className="research-page-facts">
            <div>
              <dt>Role</dt>
              <dd>{study.role}</dd>
            </div>
            <div>
              <dt>Affiliation</dt>
              <dd>
                <External
                  href={study.affiliation.websiteUrl}
                  className="inline-link research-external-inline"
                  label={`Visit ${study.affiliation.name} official website`}
                >
                  {study.affiliation.name}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </External>
              </dd>
            </div>
            <div>
              <dt>Focus areas</dt>
              <dd>{study.domains.join(' · ')}</dd>
            </div>
          </dl>

          <div className="research-external-links" aria-label="External laboratory links">
            <External
              href={study.affiliation.websiteUrl}
              className="text-link research-ext-link"
              label={`Open ${study.affiliation.name} official website`}
            >
              Lab Website
              <ArrowUpRight size={16} aria-hidden="true" />
            </External>
            <External
              href={study.affiliation.researcherProfileUrl}
              className="text-link research-ext-link"
              label={`View official researcher profile at ${study.affiliation.name}`}
            >
              Researcher Profile
              <ArrowUpRight size={16} aria-hidden="true" />
            </External>
          </div>
        </header>

        {/* 2. Motivation & Research Questions */}
        <section className="research-section" aria-labelledby="motivation-questions-heading" ref={revealRef}>
          <div className="research-two-col">
            <div>
              <p className="kicker">Context &amp; inquiry</p>
              <h2 id="motivation-questions-heading">Motivation &amp; Research Questions</h2>
            </div>
            <div className="research-stack">
              <div className="research-prose">
                {study.motivation.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="research-subblock">
                <p className="kicker research-subkicker">Open research questions</p>
                <ol className="research-question-list">
                  {study.questions.map((question, index) => (
                    <li key={question}>
                      <span className="question-index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p>{question}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Methodology & Pipeline */}
        <section
          className="research-section"
          aria-labelledby="methodology-pipeline-heading"
          ref={revealRef}
          style={revealStyle(30)}
        >
          <div className="research-section-head">
            <p className="kicker">Workflow &amp; progress</p>
            <h2 id="methodology-pipeline-heading">Methodology &amp; Pipeline</h2>
          </div>
          <p className="research-lead-text">{study.methodologyIntro}</p>

          <ResearchPipelineDiagram />

          <ol className="methodology-list">
            {study.methodologyStages.map((stage, index) => (
              <li key={stage.name} className="methodology-item">
                <div className="methodology-item-head">
                  <span className="methodology-step">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{stage.name}</h3>
                  <span
                    className={
                      'stage-status ' +
                      (stage.phase === 'completed-initial' ? 'stage-status-done' : 'stage-status-active')
                    }
                  >
                    {stage.status}
                  </span>
                </div>
                <p>{stage.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 4. Architectures & Model Fusion */}
        <section className="research-section" aria-labelledby="architectures-fusion-heading" ref={revealRef}>
          <div className="research-two-col">
            <div>
              <p className="kicker">Models &amp; ensembles</p>
              <h2 id="architectures-fusion-heading">Architectures &amp; Model Fusion</h2>
            </div>
            <div className="research-stack">
              <div>
                <p className="research-lead-text">{study.architecturesIntro}</p>
                <dl className="architecture-family-list">
                  {study.architectures.map(arch => (
                    <div key={arch.name}>
                      <dt>{arch.name}</dt>
                      <dd>{arch.role}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="research-subblock">
                <p className="kicker research-subkicker">Model fusion &amp; efficiency</p>
                <p className="research-lead-text">{study.fusionIntro}</p>
                <dl className="fusion-list">
                  {study.fusionPoints.map(point => (
                    <div key={point.title}>
                      <dt>{point.title}</dt>
                      <dd>{point.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Evaluation & Reliability */}
        <section className="research-section" aria-labelledby="evaluation-reliability-heading" ref={revealRef}>
          <div className="research-section-head">
            <p className="kicker">Metrics &amp; shortcut sensitivity</p>
            <h2 id="evaluation-reliability-heading">Evaluation &amp; Reliability</h2>
          </div>

          <p className="research-lead-text">{study.evaluationIntro}</p>
          <p className="evaluation-note">{study.evaluationValidationNote}</p>

          <dl className="evaluation-list">
            {study.evaluationCriteria.map(criterion => (
              <div key={criterion.name}>
                <dt>{criterion.name}</dt>
                <dd>{criterion.purpose}</dd>
              </div>
            ))}
          </dl>

          <div className="interpretability-grid">
            <div>
              <p className="kicker research-subkicker">Reliability &amp; interpretability</p>
              <div className="research-prose">
                {study.interpretability.summary.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <figure className="interpretability-figure">
              <Gallery title={study.title} images={[study.interpretability.diagram]} />
              <figcaption>{study.interpretability.diagram.caption}</figcaption>
            </figure>
          </div>
        </section>

        {/* 6. My Contributions */}
        <section className="research-section" aria-labelledby="contributions-heading" ref={revealRef}>
          <div className="research-two-col">
            <div>
              <p className="kicker">Individual role</p>
              <h2 id="contributions-heading">My Contributions</h2>
            </div>
            <div>
              <p className="research-lead-text">{study.contributionsIntro}</p>
              <ul className="research-bullet-list">
                {study.contributions.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Current Progress & Future Work */}
        <section className="research-section" aria-labelledby="progress-future-heading" ref={revealRef}>
          <div className="research-section-head">
            <p className="kicker">Status &amp; next steps</p>
            <h2 id="progress-future-heading">Current Progress &amp; Future Work</h2>
          </div>

          <div className="disclosure-box" role="note">
            <p className="disclosure-status">
              <span className="status-dot" aria-hidden="true" />
              Research in progress
            </p>
            <p>{study.statusDisclosure}</p>
          </div>

          <div className="status-columns">
            <div className="status-column">
              <h3>Completed &amp; ongoing work</h3>
              <ul className="research-bullet-list">
                {study.currentActivities.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="status-column">
              <h3>Planned next steps</h3>
              <ul className="research-bullet-list">
                {study.futureObjectives.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Reusable Publications & Outputs (stays hidden until verified outputs exist) */}
        <ResearchOutputs outputs={study.outputs} />

        <footer className="research-page-footer" ref={revealRef}>
          <a href="/#research" className="text-link back-link" onClick={handleBackToResearch}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Research
          </a>
          <span className="research-footer-note">
            {study.affiliation.name} · {study.role}
          </span>
        </footer>
      </div>
    </article>
  )
}
