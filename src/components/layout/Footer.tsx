import { profile } from '../../data/profile'
import { smoothScrollToSection } from '../../lib/smoothScroll'
import '../../styles/footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="signature">
          <img src="/favicon.svg" width={26} height={26} alt="" />
          <span>© 2026 {profile.name} · {profile.location}</span>
        </div>
        <a
          className="text-link"
          href="#home"
          onClick={event => {
            event.preventDefault()
            smoothScrollToSection('home')
            window.history.replaceState(null, '', '#home')
          }}
        >
          Back to top
        </a>
      </div>
    </footer>
  )
}
