import { Header } from './components/Header'
import { Hero } from './components/Hero'
import {
  About,
  Contact,
  Education,
  Experience,
  Footer,
  Projects,
  Skills,
} from './components/Sections'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
