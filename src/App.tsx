import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { ScrollBackground } from './components/ScrollBackground'
import { Skills } from './components/Skills'
import { profile } from './data/profile'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2"
      >
        Saltar al contenido
      </a>
      <ScrollBackground />
      <Navbar name={profile.name} />
      <main id="main" className="relative">
        <Hero profile={profile} />
        <About profile={profile} />
        <Experience items={profile.experience} />
        <Projects projects={profile.projects} githubUrl={profile.socials.github} />
        <Skills skills={profile.skills} />
        <Education items={profile.education} />
        <Contact profile={profile} />
      </main>
      <Footer
        name={profile.name}
        location={profile.location}
        github={profile.socials.github}
        linkedin={profile.socials.linkedin}
      />
    </>
  )
}
