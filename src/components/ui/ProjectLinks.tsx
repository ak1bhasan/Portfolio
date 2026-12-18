import { ArrowUpRight, Github, Globe } from 'lucide-react'
import type { MouseEvent } from 'react'
import type { Project } from '../../types/portfolio'
import { isModifiedClick, navigateTo } from '../../lib/router'
import { External } from './Links'

export function ProjectLinks({
  project,
}: {
  project: Pick<Project, 'name' | 'technologies' | 'githubUrl' | 'liveDemoUrl' | 'caseStudyPath'>
}) {
  function handleCaseStudyClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!project.caseStudyPath || isModifiedClick(event)) return
    event.preventDefault()
    navigateTo(project.caseStudyPath)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="project-meta">
      <p className="tech">{project.technologies.join(' · ')}</p>
      <div className="project-links">
        {project.caseStudyPath && (
          <a
            href={project.caseStudyPath}
            className="text-link case-study-link"
            aria-label={'Read case study for ' + project.name}
            onClick={handleCaseStudyClick}
          >
            Case study
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
        <External href={project.githubUrl} label={'Source code for ' + project.name + ' on GitHub'}>
          <Github size={17} aria-hidden="true" />Source code
        </External>
        {project.liveDemoUrl && (
          <External href={project.liveDemoUrl} label={'Live app for ' + project.name}>
            <Globe size={17} aria-hidden="true" />Live app
          </External>
        )}
      </div>
    </div>
  )
}
