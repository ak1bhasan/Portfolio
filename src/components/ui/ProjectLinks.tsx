import { Github, Globe } from 'lucide-react'
import type { Project } from '../../types/portfolio'
import { External } from './Links'

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-meta">
      <p className="tech">{project.technologies.join(' · ')}</p>
      <div className="project-links">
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
