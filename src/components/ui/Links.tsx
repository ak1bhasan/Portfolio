import { Facebook, Github, Instagram, Linkedin } from 'lucide-react'
import type { ReactNode } from 'react'
import { profile } from '../../data/profile'

export function External({ href, children, label, title, className = 'text-link' }: {
  href: string
  children: ReactNode
  label?: string
  title?: string
  className?: string
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={title}
    >
      {children}
    </a>
  )
}

export function Socials() {
  return (
    <div className="socials">
      <External href={profile.githubUrl} label="GitHub profile" title="GitHub">
        <Github size={19} aria-hidden="true" />
        GitHub
      </External>
      <External href={profile.linkedinUrl} label="LinkedIn profile" title="LinkedIn">
        <Linkedin size={18} aria-hidden="true" />
        LinkedIn
      </External>
    </div>
  )
}

export function SecondarySocialIcons() {
  return (
    <div className="social-icon-group" aria-label="Additional social profiles">
      <External
        href={profile.facebookUrl}
        label="Facebook profile"
        title="Facebook"
        className="icon-button social-icon-link"
      >
        <Facebook size={18} aria-hidden="true" />
      </External>
      <External
        href={profile.instagramUrl}
        label="Instagram profile"
        title="Instagram"
        className="icon-button social-icon-link"
      >
        <Instagram size={18} aria-hidden="true" />
      </External>
    </div>
  )
}

export function FooterSocials() {
  return (
    <div className="social-icon-group" aria-label="Social profiles">
      <External
        href={profile.githubUrl}
        label="GitHub profile"
        title="GitHub"
        className="icon-button social-icon-link"
      >
        <Github size={18} aria-hidden="true" />
      </External>
      <External
        href={profile.linkedinUrl}
        label="LinkedIn profile"
        title="LinkedIn"
        className="icon-button social-icon-link"
      >
        <Linkedin size={18} aria-hidden="true" />
      </External>
      <External
        href={profile.facebookUrl}
        label="Facebook profile"
        title="Facebook"
        className="icon-button social-icon-link"
      >
        <Facebook size={18} aria-hidden="true" />
      </External>
      <External
        href={profile.instagramUrl}
        label="Instagram profile"
        title="Instagram"
        className="icon-button social-icon-link"
      >
        <Instagram size={18} aria-hidden="true" />
      </External>
    </div>
  )
}
