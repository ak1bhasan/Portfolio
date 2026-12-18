import { Github } from 'lucide-react'
import { cpPlatforms, cpRepoUrl } from '../../data/competitiveProgramming'
import { revealRef, revealStyle } from '../../hooks/useReveal'
import { External } from '../ui/Links'

export function CompetitiveProgramming() {
  return (
    <section className="wrap programming background-grid" id="competitive-programming" aria-labelledby="cp-heading" tabIndex={-1}>
      <div ref={revealRef}>
        <h2 id="cp-heading">Competitive programming</h2>
        <p>
          I solve contest problems in C++ across online judges and university contests such as
          IMUPC, focusing on data structures, greedy algorithms, dynamic programming and graph
          problems.
        </p>
        <External href={cpRepoUrl}><Github size={18} aria-hidden="true" />My Codeforces solutions</External>
      </div>
      <ul className="judges">
        {cpPlatforms.map((platform, index) => (
          <li key={platform.name} ref={revealRef} style={revealStyle(index * 55)}>
            <External href={platform.url} className="judge">
              <span className="judge-name">{platform.name}</span>
              <span className="judge-note">{platform.note}</span>
              <span className="judge-handle">@{platform.handle}</span>
            </External>
          </li>
        ))}
      </ul>
    </section>
  )
}
