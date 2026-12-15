// Detects weak devices and returns a quality tier so the 3D scene stays at 60fps.
export function getQualityTier() {
  if (typeof window === 'undefined') return 'high'

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const cores = navigator.hardwareConcurrency || 8
  const mem = navigator.deviceMemory || 8 // GB, undefined on iOS Safari -> assume ok
  const mobileUA = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  const smallScreen = Math.min(window.innerWidth, window.innerHeight) < 500

  let tier = 'high'
  if (reduceMotion || cores <= 4 || mem <= 4 || (mobileUA && smallScreen)) tier = 'low'
  else if (cores <= 6 || mem <= 6 || mobileUA) tier = 'medium'

  return { tier, reduceMotion }
}
