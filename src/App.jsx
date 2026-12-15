import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'

// The 3D engine (~1MB) loads on demand — the page shell + loading screen come up instantly.
const Experience = lazy(() => import('./scene/Experience.jsx'))
import LoadingScreen from './components/LoadingScreen.jsx'
import VibeSwitcher from './components/VibeSwitcher.jsx'
import CursorTrail from './components/CursorTrail.jsx'
import { Hero, About, Features, Gallery, Contact } from './components/Sections.jsx'
import { VIBES } from './vibes.js'
import { getQualityTier } from './hooks.js'
import { initInputListeners } from './input.js'

export default function App() {
  const [vibeKey, setVibeKey] = useState('neon')
  const [loaded, setLoaded] = useState(false)
  const [progress, setProgress] = useState(0)

  // Quality tier is computed once — scene never re-mounts on rotation.
  const [{ tier, reduceMotion }] = useState(getQualityTier)
  const vibe = VIBES[vibeKey]

  // Apply vibe theme to CSS variables on <html>
  useEffect(() => {
    document.documentElement.dataset.vibe = vibeKey
  }, [vibeKey])

  // Global input listeners (pointer, touch, tilt, scroll)
  useEffect(() => initInputListeners(), [])

  // Fake-but-honest progress: eases to ~90% instantly (all assets are procedural),
  // then jumps to 100 when the canvas reports its first frame via onCreated.
  useEffect(() => {
    let p = 0
    const tick = setInterval(() => {
      p = Math.min(92, p + Math.random() * 18)
      setProgress(p)
      if (p >= 92) clearInterval(tick)
    }, 120)
    return () => clearInterval(tick)
  }, [])

  const handleCreated = () => {
    setProgress(100)
    // small delay so the bar visibly fills before the fade
    setTimeout(() => setLoaded(true), 350)
  }

  return (
    <div className="relative min-h-screen font-display">
      <CursorTrail />
      <VibeSwitcher vibe={vibeKey} onChange={setVibeKey} />

      <Suspense fallback={null}>
        <Experience vibe={vibe} tier={tier} reducedMotion={reduceMotion} onCreated={handleCreated} />
      </Suspense>

      {/* Scrollable content layered above the fixed canvas */}
      <main className="relative z-10">
        <Hero reducedMotion={reduceMotion} />
        <About reducedMotion={reduceMotion} />
        <Features reducedMotion={reduceMotion} />
        <Gallery reducedMotion={reduceMotion} />
        <Contact reducedMotion={reduceMotion} />
      </main>

      <AnimatePresence>
        {!loaded && <LoadingScreen progress={progress} />}
      </AnimatePresence>
    </div>
  )
}
