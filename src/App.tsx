import { useEffect } from 'react'
import { initSmoothWheel } from './lib/smoothScroll'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Research } from './components/Research'
import { About } from './components/About'
import { CompetitiveProgramming } from './components/CompetitiveProgramming'
import { Resume } from './components/Resume'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  // The sections mount after the HTML shell. Respect links into the old portfolio too.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    return initSmoothWheel()
  }, [])

  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Research />
        <About />
        <CompetitiveProgramming />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
