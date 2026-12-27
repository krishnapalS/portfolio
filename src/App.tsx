import { BackToTop } from './components/BackToTop'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import {
  About,
  Achievements,
  Contact,
  Education,
  Experience,
  Footer,
  Projects,
  Skills,
} from './components/Sections'
import { useHashScroll } from './hooks/useHashScroll'

export default function App() {
  useHashScroll()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
