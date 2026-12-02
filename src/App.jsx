import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Websites from './components/Websites'
import Skills from './components/Skills'
import Background from './components/Background'
import Contact from './components/Contact'
import { profile } from './data'

export default function App() {
  return (
    <>
      <a href="#projects" className="sr-skip" style={{ position: 'absolute', left: -9999 }}>Skip to projects</a>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Websites />
        <Skills />
        <Background />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}
