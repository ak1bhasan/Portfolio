import { MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { smoothScrollToSection } from '../../lib/smoothScroll'
import { Socials } from '../ui/Links'
import { SurfaceCanvas } from '../ui/SurfaceCanvas'
import '../../styles/hero.css'

export function Hero() {
  const parts = profile.name.split(' ')

  return (
    <section className="hero" id="home" aria-labelledby="identity" tabIndex={-1}>
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <p className="location"><MapPin size={16} aria-hidden="true" />{profile.location}</p>
          <h1 id="identity" aria-label={profile.name}>
            {parts.slice(0, 2).join(' ')}<br />{parts.slice(2, -1).join(' ')} <em>{profile.shortName}</em>
          </h1>
          <p className="intro">
            I’m a final-year Computer Science and Engineering student at <strong>Metropolitan University</strong>.
            I study machine learning, build software and compete in programming contests.
          </p>
          <div className="hero-actions">
            <a
              className="primary"
              href="#projects"
              onClick={event => {
                event.preventDefault()
                smoothScrollToSection('projects')
                window.history.replaceState(null, '', '#projects')
                document.getElementById('projects')?.focus({ preventScroll: true })
              }}
            >
              View projects
            </a>
            <Socials />
          </div>
        </div>
        <div className="portrait">
          <SurfaceCanvas />
          <img
            className="photo" src={profile.avatarUrl} alt={'Portrait of ' + profile.name}
            width={590} height={690} fetchPriority="high" decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
