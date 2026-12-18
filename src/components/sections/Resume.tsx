import { ExternalLink } from 'lucide-react'
import { profile } from '../../data/profile'
import { revealRef } from '../../hooks/useReveal'
import '../../styles/resume.css'

export function Resume() {
  return (
    <section className="resume" id="resume" aria-labelledby="resume-heading" tabIndex={-1}>
      <div className="wrap">
        <div className="resume-inner" ref={revealRef}>
          <div className="resume-copy">
            <p className="kicker">Resume</p>
            <h2 id="resume-heading">My resume</h2>
            <p>
              For a summary of my education, research experience, technical skills and projects, you
              can view my resume below.
            </p>
          </div>
          <div className="resume-action">
            <a
              className="primary resume-button"
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View resume
              <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
