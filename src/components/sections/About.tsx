import { deepnetLabAffiliation } from '../../data/research'
import { revealRef } from '../../hooks/useReveal'
import { External } from '../ui/Links'
import { Achievements } from './Achievements'
import { Experience } from './Experience'
import { Skills } from './Skills'
import '../../styles/background.css'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="wrap about" tabIndex={-1}>
      <div className="background-grid">
        <div className="bio" ref={revealRef}>
          <h2 id="about-heading">About Me</h2>
          <p>
            I’m a final-year Computer Science and Engineering student at{' '}
            <strong>Metropolitan University, Sylhet</strong>, and an Undergraduate Research
            Assistant at{' '}
            <External
              className="inline-link"
              href={deepnetLabAffiliation.websiteUrl}
              label={`Visit ${deepnetLabAffiliation.name} official website`}
            >
              {deepnetLabAffiliation.name}
            </External>
            .
          </p>
          <p>
            I enjoy understanding why systems behave the way they do. That curiosity has taken me
            from solving algorithmic problems in C++ to building software and investigating how deep
            learning models make decisions.
          </p>
          <p>
            My current interests include computer vision, model evaluation and computational
            efficiency. I plan to pursue a research-focused master’s degree and explore the
            intersection of computer vision and multimodal AI.
          </p>
        </div>
        <Experience />
      </div>
      <div className="background-extras">
        <Skills />
        <Achievements />
      </div>
    </section>
  )
}
