import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import type { MouseEvent } from 'react'
import { revealRef } from '../../hooks/useReveal'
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
              {study.eyebrow}
            </span>
          </div>

          <h1 id="research-page-title">{study.title}</h1>
          <p className="research-page-summary">{study.summary}</p>
          <p className="research-page-motivation">{study.motivation}</p>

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
              <dt>Profile</dt>
              <dd>
                <External
                  href={study.affiliation.researcherProfileUrl}
                  className="inline-link research-external-inline"
                  label={`View official researcher profile at ${study.affiliation.name}`}
                >
                  Researcher Profile
                  <ArrowUpRight size={15} aria-hidden="true" />
                </External>
              </dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>{study.domains.join(' · ')}</dd>
            </div>
          </dl>
        </header>

        {/* 2. My Contributions */}
        <section className="research-section" aria-labelledby="contributions-heading" ref={revealRef}>
          <div className="research-two-col">
            <div>
              <h2 id="contributions-heading">My Contributions</h2>
            </div>
            <div className="contributions-panel">
              <p className="research-lead-text">{study.contributionsIntro}</p>
              <ul className="research-bullet-list">
                {study.contributions.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Research Approach */}
        <section className="research-section" aria-labelledby="approach-heading" ref={revealRef}>
          <div className="research-section-head">
            <h2 id="approach-heading">Research Approach</h2>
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

          <ResearchPipelineDiagram />

          <div className="approach-notes">
            <div>
              <h3>Architectures</h3>
              <p>{study.architecturesSummary}</p>
            </div>
            <div>
              <h3>Model fusion &amp; efficiency</h3>
              <p>{study.fusionSummary}</p>
            </div>
          </div>
        </section>

        {/* 4. Evaluation & Reliability */}
        <section className="research-section" aria-labelledby="evaluation-heading" ref={revealRef}>
          <div className="research-section-head">
            <h2 id="evaluation-heading">Evaluation &amp; Reliability</h2>
          </div>

          <p className="research-lead-text">{study.evaluationSummary}</p>

          <ul className="evaluation-criteria-inline" aria-label="Evaluation criteria">
            {study.evaluationCriteria.map(criterion => (
              <li key={criterion}>{criterion}</li>
            ))}
          </ul>

          <div className="interpretability-grid">
            <div>
              <p className="kicker research-subkicker">Model reliability</p>
              <p className="research-prose-single">{study.interpretability.summary}</p>
            </div>
            <figure className="interpretability-figure">
              <Gallery title={study.title} images={[study.interpretability.diagram]} />
              <figcaption>{study.interpretability.diagram.caption}</figcaption>
            </figure>
          </div>
        </section>

        {/* 5. Research Progress */}
        <section className="research-section" aria-labelledby="progress-heading" ref={revealRef}>
          <div className="research-section-head">
            <h2 id="progress-heading">Research Progress</h2>
          </div>

          <table className="progress-table">
            <thead>
              <tr>
                <th scope="col">Research stage</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {study.progressStages.map(stage => (
                <tr key={stage.name}>
                  <td>{stage.name}</td>
                  <td>
                    <span
                      className={
                        'stage-status ' +
                        (stage.phase === 'completed-initial' ? 'stage-status-done' : 'stage-status-active')
                      }
                    >
                      {stage.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="disclosure-note" role="note">
            {study.statusDisclosure}
          </p>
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
