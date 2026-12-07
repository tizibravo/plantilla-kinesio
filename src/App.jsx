import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { clientConfig } from './data/clientConfig'
import { IntroLoader } from './components/MotionPrimitives'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { BentoSpecialties } from './components/BentoSpecialties'
import { Methodology } from './components/Methodology'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  const [selectedMotiveId, setSelectedMotiveId] = useState(
    clientConfig.hero.quickMotives[0].id
  )

  // Inyección dinámica del tema desde clientConfig.theme hacia CSS Variables
  useEffect(() => {
    const root = document.documentElement
    const { theme } = clientConfig
    root.style.setProperty('--theme-bg-primary', theme.bgPrimary)
    root.style.setProperty('--theme-bg-secondary', theme.bgSecondary)
    root.style.setProperty('--theme-bg-dark', theme.bgDark)
    root.style.setProperty('--theme-text-primary', theme.textPrimary)
    root.style.setProperty('--theme-text-muted', theme.textMuted)
    root.style.setProperty('--theme-accent', theme.accent)
    root.style.setProperty('--theme-accent-text', theme.accentText)
  }, [])

  // Lenis exclusivamente en escritorio (>= 900px) y dispositivos no táctiles
  useEffect(() => {
    const isDesktop = window.innerWidth >= 900
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!isDesktop || isTouch || prefersReduced) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  const selectedMotiveObj =
    clientConfig.hero.quickMotives.find((m) => m.id === selectedMotiveId) ||
    clientConfig.hero.quickMotives[0]

  return (
    <>
      <IntroLoader />
      <Navbar selectedMotiveLabel={selectedMotiveObj.label} />
      <main>
        <Hero
          selectedMotiveId={selectedMotiveId}
          onSelectMotive={setSelectedMotiveId}
        />
        <BentoSpecialties onSelectMotive={setSelectedMotiveId} />
        <Methodology />
        <About />
        <Contact
          selectedMotiveId={selectedMotiveId}
          onSelectMotive={setSelectedMotiveId}
        />
      </main>
      <Footer />
    </>
  )
}
