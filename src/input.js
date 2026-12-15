// Shared mutable input state — written by DOM listeners, read inside useFrame.
// Kept outside React so 60fps pointer updates never trigger re-renders.
export const input = {
  pointer: { x: 0, y: 0 },      // normalized -1..1
  tilt: { x: 0, y: 0 },         // deviceorientation, normalized -1..1
  scroll: 0,                    // 0..1 page scroll progress
  activeTouches: 0,
}

export function initInputListeners() {
  const onPointer = (e) => {
    input.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    input.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
  }
  const onTouchStart = () => { input.activeTouches++ }
  const onTouchEnd = () => { input.activeTouches = Math.max(0, input.activeTouches - 1) }

  const onOrientation = (e) => {
    // Only use tilt when the device actually reports orientation angles
    if (e.gamma == null || e.beta == null) return
    input.tilt.x = Math.max(-1, Math.min(1, e.gamma / 45))
    input.tilt.y = Math.max(-1, Math.min(1, (e.beta - 45) / 45))
  }

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    input.scroll = max > 0 ? window.scrollY / max : 0
  }

  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('touchstart', onTouchStart, { passive: true })
  window.addEventListener('touchend', onTouchEnd, { passive: true })
  window.addEventListener('deviceorientation', onOrientation, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  onScroll()

  return () => {
    window.removeEventListener('pointermove', onPointer)
    window.removeEventListener('touchstart', onTouchStart)
    window.removeEventListener('touchend', onTouchEnd)
    window.removeEventListener('deviceorientation', onOrientation)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  }
}
