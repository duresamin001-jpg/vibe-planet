import { VIBES, VIBE_ORDER } from '../vibes.js'

// Pill switcher in the top-right. Cycles neon -> pastel -> sunset.
export default function VibeSwitcher({ vibe, onChange }) {
  const next = () => {
    const i = VIBE_ORDER.indexOf(vibe)
    onChange(VIBE_ORDER[(i + 1) % VIBE_ORDER.length])
  }
  const current = VIBES[vibe]

  return (
    <button
      onClick={next}
      aria-label={`Change vibe theme. Current: ${current.label}. Activate to switch.`}
      className="glass btn-glow fixed right-4 top-4 z-50 flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white/90 sm:right-6 sm:top-6"
    >
      <span aria-hidden="true">{current.emoji}</span>
      <span>{current.label}</span>
    </button>
  )
}
