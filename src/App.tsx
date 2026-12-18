import { useEffect } from 'react'
import { initSmoothWheel } from './lib/smoothScroll'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Research } from './components/sections/Research'
import { About } from './components/sections/About'
import { CompetitiveProgramming } from './components/sections/CompetitiveProgramming'
import { Resume } from './components/sections/Resume'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/layout/Footer'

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
