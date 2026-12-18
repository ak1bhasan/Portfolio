import { Github, Linkedin } from 'lucide-react'
import type { ReactNode } from 'react'
import { profile } from '../../data/profile'

export function External({ href, children, label, className = 'text-link' }: {
  href: string
  children: ReactNode
  label?: string
  className?: string
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {children}
    </a>
  )
}

export function Socials() {
  return (
    <div className="socials">
      <External href={profile.githubUrl} label="GitHub profile"><Github size={19} aria-hidden="true" />GitHub</External>
      <External href={profile.linkedinUrl} label="LinkedIn profile"><Linkedin size={18} aria-hidden="true" />LinkedIn</External>
    </div>
  )
}
