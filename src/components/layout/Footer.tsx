import { profile } from '../../data/profile'
import { smoothScrollToSection } from '../../lib/smoothScroll'
import { BrandMark } from '../ui/BrandMark'
import { FooterSocials } from '../ui/Links'
import '../../styles/footer.css'

export function Footer({ isSubpage = false }: { isSubpage?: boolean }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="signature">
          <BrandMark size={26} />
          <span>© 2026 {profile.name} · {profile.location}</span>
        </div>
        <div className="footer-actions">
          <FooterSocials />
          <a
            className="text-link"
            href={isSubpage ? '#main-content' : '#home'}
            onClick={event => {
              event.preventDefault()
              if (isSubpage) {
                window.scrollTo({ top: 0, behavior: 'smooth' })
                return
              }
              smoothScrollToSection('home')
              window.history.replaceState(null, '', '#home')
            }}
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
