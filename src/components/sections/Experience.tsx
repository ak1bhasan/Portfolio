import { ArrowUpRight } from 'lucide-react'
import { education } from '../../data/education'
import { researchExperience } from '../../data/experience'
import { revealRef, revealStyle } from '../../hooks/useReveal'
import { External } from '../ui/Links'

export function Experience() {
  return (
    <div className="timeline" id="background">
      <h3 className="kicker">Education &amp; Experience</h3>
      <div id="experience">
        {researchExperience.map((entry, index) => (
          <article key={entry.organization} ref={revealRef} style={revealStyle(index * 60)}>
            <p className="dates">{entry.status}</p>
            <h4>{entry.role}</h4>
            <p className="institution">
              {entry.organizationUrl ? (
                <External
                  className="inline-link institution-external"
                  href={entry.organizationUrl}
                  label={`Visit ${entry.organization} official website`}
                >
                  {entry.organization}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </External>
              ) : (
                entry.organization
              )}
            </p>
            <p>{entry.summary}</p>
            {entry.profileUrl && (
              <p className="experience-links">
                <External
                  className="text-link experience-profile-link"
                  href={entry.profileUrl}
                  label={`View official researcher profile at ${entry.organization}`}
                >
                  {entry.profileLabel ?? 'View Researcher Profile'}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </External>
              </p>
            )}
          </article>
        ))}
      </div>
      <article id="education" ref={revealRef} style={revealStyle(researchExperience.length * 60)}>
        <p className="dates">{education.status}</p>
        <h4>{education.degree}</h4>
        <p className="institution">
          <External className="inline-link" href={education.institutionUrl}>{education.institution}</External>
        </p>
        <p>{education.location}</p>
      </article>
    </div>
  )
}
