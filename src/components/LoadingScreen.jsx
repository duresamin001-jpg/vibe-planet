import { motion } from 'framer-motion'

// Branded loading overlay with an animated progress bar.
// Dismissed by App once fonts + first canvas frame are ready.
export default function LoadingScreen({ progress }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        className="mb-6 h-16 w-16 rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, #7c3aed, #ec4899, #38bdf8, #7c3aed)',
          boxShadow: '0 0 40px rgba(168,85,247,0.6)',
        }}
      />
      <h1 className="mb-2 text-3xl font-bold tracking-tight">
        <span className="text-vibe">Vibe Planet</span>
      </h1>
      <p className="mb-6 text-sm text-white/50">charging the vibes…</p>
      <div className="h-1.5 w-56 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #7c3aed, #ec4899, #38bdf8)',
          }}
        />
      </div>
      <p className="mt-3 text-xs text-white/40">{Math.round(progress)}%</p>
    </motion.div>
  )
}
