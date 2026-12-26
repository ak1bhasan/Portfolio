import { Plus } from 'lucide-react'
import { courseworkRepos } from '../../data/projects'
import { skills } from '../../data/skills'
import { revealRef, revealStyle } from '../../hooks/useReveal'
import { External } from '../ui/Links'

export function Skills() {
  return (
    <div id="skills" className="visible-block">
      <h3 className="kicker">Technical skills</h3>
      <dl className="tool-list">
        {skills.map(({ label, tools }, index) => (
          <div key={label} ref={revealRef} style={revealStyle((index % 2) * 75)}>
            <dt>{label}</dt>
            <dd>{tools}</dd>
          </div>
        ))}
      </dl>
      <details className="background-detail">
        <summary>Machine learning notebooks<Plus size={20} aria-hidden="true" className="more-icon" /></summary>
        <p className="notebook-intro">My study repositories from Phitron coursework</p>
        <ul className="notebooks">
          {courseworkRepos.map(repo => (
            <li key={repo.name}>
              <External href={repo.githubUrl} className="inline-link">{repo.name}</External>
              <p>{repo.description}</p>
              <p className="tech">{repo.technologies.join(' · ')}</p>
            </li>
          ))}
        </ul>
      </details>
    </div>
  )
}
