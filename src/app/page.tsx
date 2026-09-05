import Hero from '@/components/Hero/Hero'
import About from '@/components/About/About'
import EducationTimeline from '@/components/Education/EducationTimeline'
import Skills from '@/components/Skills/Skills'
import Projects from '@/components/Projects/Projects'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <EducationTimeline />
      <Skills />
      <Projects />
    </main>
  )
}
