import { useContent } from '../contexts/ContentContext'
import { useSeo } from '../hooks/useSeo'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Contact from '../sections/Contact'

/** Home page composing all sections in order. */
export default function Home() {
  const { profile } = useContent()

  useSeo({
    title: `${profile.name} | ${profile.role}`,
    description: profile.tagline,
    image: profile.photoUrl,
  })

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  )
}