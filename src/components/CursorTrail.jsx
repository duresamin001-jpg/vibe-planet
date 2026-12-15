import { useEffect, useRef, useState } from 'react'

// Desktop-only cursor trail: a soft glow dot that follows the pointer.
// Disabled on touch devices and when the user prefers reduced motion.
export default function CursorTrail() {
  const dot = useRef()
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || still) return
    setEnabled(true)

    let x = -100, y = -100, cx = -100, cy = -100, raf
    const onMove = (e) => { x = e.clientX; y = e.clientY }
    const loop = () => {
      cx += (x - cx) * 0.18
      cy += (y - cy) * 0.18
      if (dot.current) {
        dot.current.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`
      }
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null
  return (
    <div
      ref={dot}
      className="pointer-events-none fixed left-0 top-0 z-[90] h-6 w-6 rounded-full"
      style={{
        background: 'radial-gradient(circle, rgba(236,72,153,0.5), transparent 70%)',
        mixBlendMode: 'screen',
      }}
      aria-hidden="true"
    />
  )
}
