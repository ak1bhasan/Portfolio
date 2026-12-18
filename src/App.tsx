import { useEffect, useState } from 'react'
import { getCaseStudy } from './data/caseStudies'
import { getResearchStudy } from './data/research'
import {
  getRouteFromLocation,
  subscribeToRoute,
  type AppRoute,
} from './lib/router'
import { initSmoothWheel, smoothScrollToSection } from './lib/smoothScroll'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { CaseStudyPage } from './components/pages/CaseStudyPage'
import { ResearchOverviewPage } from './components/pages/ResearchOverviewPage'
import { About } from './components/sections/About'
import { CompetitiveProgramming } from './components/sections/CompetitiveProgramming'
import { Contact } from './components/sections/Contact'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Research } from './components/sections/Research'
import { Resume } from './components/sections/Resume'

const HOME_TITLE = 'Md. Masudul Hasan Akib | Computer Science & Engineering'
const HOME_DESCRIPTION =
  'Software projects, machine learning experiments, undergraduate research and competitive programming by Md. Masudul Hasan Akib, a final-year CSE student at Metropolitan University in Sylhet, Bangladesh.'
const SITE_ORIGIN = 'https://ak1bhasan.vercel.app'

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getRouteFromLocation)

  useEffect(() => initSmoothWheel(), [])

  useEffect(() => {
    return subscribeToRoute(() => {
      setRoute(getRouteFromLocation())
    })
  }, [])

  const activeStudy =
    route.kind === 'case-study' ? getCaseStudy(route.slug) : undefined
  const activeResearch =
    route.kind === 'research' ? getResearchStudy(route.slug) : undefined
  const activeSubpageSection = activeStudy
    ? 'projects'
    : activeResearch
      ? 'research'
      : undefined

  useEffect(() => {
    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')

    if (activeStudy) {
      document.title = `${activeStudy.name} Case Study | Md. Masudul Hasan Akib`
      if (metaDesc) metaDesc.content = activeStudy.metaDescription
      if (canonical) canonical.href = `${SITE_ORIGIN}${activeStudy.path}`
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    if (activeResearch) {
      document.title = `${activeResearch.title} Research | Md. Masudul Hasan Akib`
      if (metaDesc) metaDesc.content = activeResearch.metaDescription
      if (canonical) canonical.href = `${SITE_ORIGIN}${activeResearch.path}`
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    document.title = HOME_TITLE
    if (metaDesc) metaDesc.content = HOME_DESCRIPTION
    if (canonical) canonical.href = `${SITE_ORIGIN}/`

    const hashId = window.location.hash.slice(1)
    if (hashId) {
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(hashId)
        if (target) {
          smoothScrollToSection(hashId)
          target.focus({ preventScroll: true })
        }
      })
      return () => cancelAnimationFrame(frame)
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [activeResearch, activeStudy, route.kind])

  return (
    <>
      <Navbar activeSubpageSection={activeSubpageSection} />
      <main id="main-content" tabIndex={-1}>
        {activeStudy ? (
          <CaseStudyPage key={activeStudy.slug} study={activeStudy} />
        ) : activeResearch ? (
          <ResearchOverviewPage key={activeResearch.slug} study={activeResearch} />
        ) : (
          <>
            <Hero />
            <Projects />
            <Research />
            <About />
            <CompetitiveProgramming />
            <Resume />
            <Contact />
          </>
        )}
      </main>
      <Footer isSubpage={Boolean(activeSubpageSection)} />
    </>
  )
}
