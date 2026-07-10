import { useEffect, useRef } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Work } from './components/Work'

/**
 * Root layout: navigation, sections, and a subtle cursor glow.
 */
export default function App() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const glow = glowRef.current
    if (!glow) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(pointer: fine)')
    if (reduce.matches || !fine.matches) return

    const onMove = (event: PointerEvent) => {
      glow.style.left = `${event.clientX}px`
      glow.style.top = `${event.clientY}px`
      glow.classList.add('is-active')
    }

    const onLeave = () => glow.classList.remove('is-active')

    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <>
      <div ref={glowRef} className="glow-cursor" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  )
}
