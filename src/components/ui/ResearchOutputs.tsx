import type { ResearchOutput } from '../../types/portfolio'
import { External } from './Links'

/**
 * Reusable research outputs section for future papers, preprints, posters,
 * conference presentations, public repositories and DOI links.
 * Stays hidden until genuine verified outputs are available.
 */
export function ResearchOutputs({ outputs }: { outputs: ResearchOutput[] }) {
  if (outputs.length === 0) return null

  return (
    <section className="research-section" aria-labelledby="outputs-heading">
      <div className="research-section-head">
        <p className="kicker">Dissemination</p>
        <h2 id="outputs-heading">Publications and research outputs</h2>
      </div>
      <ul className="research-output-list">
        {outputs.map(output => (
          <li key={output.id} className="research-output-item">
            <span className="research-output-type">{output.type}</span>
            <div>
              <h3>{output.title}</h3>
              {(output.venue || output.year) && (
                <p className="research-output-meta">
                  {[output.venue, output.year].filter(Boolean).join(' · ')}
                </p>
              )}
              <div className="research-output-links">
                {output.url && (
                  <External href={output.url} className="inline-link">
                    View output
                  </External>
                )}
                {output.doi && (
                  <External href={`https://doi.org/${output.doi}`} className="inline-link">
                    DOI: {output.doi}
                  </External>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
