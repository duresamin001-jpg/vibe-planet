import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import TiltCard from './TiltCard.jsx'

// ---------- shared bits ----------

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
}

// Decorative floating emoji drifting in the background of a section.
function FloatEmoji({ emoji, className = '', delay = 0, reducedMotion }) {
  if (reducedMotion) return null
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none absolute select-none text-4xl opacity-60 sm:text-5xl ${className}`}
      animate={{ y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      {emoji}
    </motion.span>
  )
}

function SectionShell({ id, children, className = '' }) {
  return (
    <section id={id} className={`relative flex min-h-screen items-center justify-center px-5 py-24 sm:px-8 ${className}`}>
      {children}
    </section>
  )
}

// ---------- 1. HERO ----------

export function Hero({ reducedMotion }) {
  return (
    <SectionShell id="top" className="flex-col text-center">
      <FloatEmoji emoji="✨" className="left-[8%] top-[18%]" delay={0} reducedMotion={reducedMotion} />
      <FloatEmoji emoji="🌌" className="right-[10%] top-[22%]" delay={1.2} reducedMotion={reducedMotion} />
      <FloatEmoji emoji="💜" className="bottom-[20%] left-[14%]" delay={0.6} reducedMotion={reducedMotion} />

      <motion.p {...fadeUp} className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-white/60">
        a tiny planet of vibes
      </motion.p>
      <motion.h1
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.1 }}
        className="text-vibe mb-5 text-6xl font-bold leading-[0.95] tracking-tight sm:text-8xl"
      >
        VIBE
        <br />
        PLANET
      </motion.h1>
      <motion.p
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.2 }}
        className="mb-10 max-w-md text-lg text-white/70 sm:text-xl"
      >
        one scroll. zero rules. maximum main-character energy.
      </motion.p>
      <motion.a
        href="#about"
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.3 }}
        className="btn-glow inline-flex min-h-[48px] items-center rounded-full px-8 py-3 text-base font-bold text-white"
      >
        Enter the vibe ↓
      </motion.a>
      <motion.p
        {...fadeUp}
        transition={{ ...fadeUp.transition, delay: 0.4 }}
        className="mt-14 text-xs text-white/35"
      >
        scroll to travel through the planet · the blob reacts to your touch
      </motion.p>
    </SectionShell>
  )
}

// ---------- 2. ABOUT ----------

export function About({ reducedMotion }) {
  return (
    <SectionShell id="about">
      <FloatEmoji emoji="🪐" className="right-[8%] top-[16%]" delay={0.4} reducedMotion={reducedMotion} />
      <TiltCard reducedMotion={reducedMotion} className="max-w-xl p-8 text-center sm:p-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/50">about</p>
        <h2 className="text-vibe mb-5 text-4xl font-bold sm:text-5xl">made of pure vibes</h2>
        <p className="text-lg leading-relaxed text-white/75">
          Vibe Planet is a tiny corner of the internet where design meets play.
          We build glowing, floating, ridiculously fun web experiences —
          the kind that make people say <em>"wait, that's a website?"</em>
        </p>
        <p className="mt-4 text-white/50">
          currently vibing: neon everything, soft edges, and zero boring buttons.
        </p>
      </TiltCard>
    </SectionShell>
  )
}

// ---------- 3. FEATURES ----------

const FEATURES = [
  { icon: '🌀', title: 'Fluid 3D', desc: 'Real-time WebGL that bends to your cursor, touch, and even your phone tilt.' },
  { icon: '🎨', title: 'Vibe switcher', desc: 'One tap and the whole planet re-skins itself. Neon, pastel, or sunset?' },
  { icon: '⚡', title: 'Stupid fast', desc: 'Procedural everything — no heavy assets, instant load, 60fps or we riot.' },
  { icon: '📱', title: 'Rotation-proof', desc: 'Turn your phone sideways. The scene just… adjusts. Magic.' },
]

export function Features({ reducedMotion }) {
  return (
    <SectionShell id="features" className="flex-col">
      <FloatEmoji emoji="🚀" className="left-[6%] top-[14%]" delay={0.8} reducedMotion={reducedMotion} />
      <motion.h2 {...fadeUp} className="text-vibe mb-12 text-center text-4xl font-bold sm:text-6xl">
        stuff that slaps
      </motion.h2>
      <div className="grid w-full max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f, i) => (
          <TiltCard key={f.title} reducedMotion={reducedMotion} className="p-6 text-center">
            <div className="mb-4 text-5xl">{f.icon}</div>
            <h3 className="mb-2 text-xl font-bold">{f.title}</h3>
            <p className="text-sm leading-relaxed text-white/65">{f.desc}</p>
          </TiltCard>
        ))}
      </div>
    </SectionShell>
  )
}

// ---------- 4. GALLERY ----------

const GALLERY = [
  { g: 'linear-gradient(135deg,#7c3aed,#ec4899)', label: 'nebula dreams' },
  { g: 'linear-gradient(135deg,#38bdf8,#818cf8)', label: 'blue hour' },
  { g: 'linear-gradient(135deg,#fb923c,#f43f5e)', label: 'sunset.exe' },
  { g: 'linear-gradient(135deg,#f0abfc,#fda4af)', label: 'cotton candy' },
  { g: 'linear-gradient(135deg,#34d399,#38bdf8)', label: 'mint plasma' },
  { g: 'linear-gradient(135deg,#f43f5e,#a855f7)', label: 'ultraviolet' },
]

export function Gallery({ reducedMotion }) {
  const track = useRef()

  const scrollBy = (dir) => {
    if (!track.current) return
    const card = track.current.firstElementChild
    const w = card ? card.offsetWidth + 20 : 320
    track.current.scrollBy({ left: dir * w, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <SectionShell id="gallery" className="flex-col">
      <FloatEmoji emoji="🎞️" className="right-[7%] top-[18%]" delay={0.3} reducedMotion={reducedMotion} />
      <motion.h2 {...fadeUp} className="text-vibe mb-3 text-center text-4xl font-bold sm:text-6xl">
        the vibe reel
      </motion.h2>
      <motion.p {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="mb-8 text-white/60">
        swipe or tap the arrows — every frame is pure gradient
      </motion.p>

      <div className="relative w-full max-w-4xl">
        <div
          ref={track}
          className="gallery-track flex gap-5 overflow-x-auto px-6 pb-4 pt-2"
          role="list"
          aria-label="Gallery of vibe gradients"
        >
          {GALLERY.map((item) => (
            <figure
              key={item.label}
              role="listitem"
              className="glass relative h-56 w-64 shrink-0 overflow-hidden rounded-3xl sm:h-64 sm:w-80"
              style={{ perspective: '800px' }}
            >
              <div
                className="absolute inset-0 transition-transform duration-300 hover:scale-110"
                style={{ background: item.g }}
                aria-label={item.label}
              />
              <figcaption className="absolute bottom-3 left-4 text-lg font-bold drop-shadow-lg">
                {item.label}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* arrow buttons (hidden on small screens where swipe works) */}
        <button
          onClick={() => scrollBy(-1)}
          aria-label="Previous gallery items"
          className="btn-glow absolute -left-2 top-1/2 hidden min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full px-4 text-xl font-bold text-white sm:flex"
        >
          ←
        </button>
        <button
          onClick={() => scrollBy(1)}
          aria-label="Next gallery items"
          className="btn-glow absolute -right-2 top-1/2 hidden min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full px-4 text-xl font-bold text-white sm:flex"
        >
          →
        </button>
      </div>
      <p className="mt-2 text-xs text-white/35 sm:hidden">← swipe to explore →</p>
    </SectionShell>
  )
}

// ---------- 5. CONTACT ----------

export function Contact({ reducedMotion }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const submit = (e) => {
    e.preventDefault()
    // TODO: wire to your backend / Formspree / email service
    setSent(true)
  }

  const field =
    'w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/35 outline-none transition focus:border-fuchsia-400/60 focus:bg-white/10 min-h-[44px]'

  return (
    <SectionShell id="contact" className="flex-col pb-28">
      <FloatEmoji emoji="💌" className="left-[10%] top-[16%]" delay={0.9} reducedMotion={reducedMotion} />
      <FloatEmoji emoji="🤍" className="right-[12%] bottom-[18%]" delay={1.5} reducedMotion={reducedMotion} />

      <motion.h2 {...fadeUp} className="text-vibe mb-3 text-center text-4xl font-bold sm:text-6xl">
        say hi
      </motion.h2>
      <motion.p {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.1 }} className="mb-10 text-center text-white/60">
        drop a line — we reply faster than a loading bar
      </motion.p>

      <TiltCard reducedMotion={reducedMotion} className="w-full max-w-lg p-7 sm:p-9">
        {sent ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-10 text-center"
            role="status"
          >
            <div className="mb-4 text-6xl">🎉</div>
            <h3 className="text-2xl font-bold">transmission sent!</h3>
            <p className="mt-2 text-white/60">we'll vibe back soon, {form.name || 'friend'}.</p>
            <button
              onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }}
              className="btn-glow mt-6 rounded-full px-6 py-2.5 text-sm font-bold text-white"
            >
              send another
            </button>
          </motion.div>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4">
            <label className="sr-only" htmlFor="name">Name</label>
            <input
              id="name" name="name" required autoComplete="name" placeholder="your name"
              className={field}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <label className="sr-only" htmlFor="email">Email</label>
            <input
              id="email" name="email" type="email" required autoComplete="email" placeholder="you@email.com"
              className={field}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <label className="sr-only" htmlFor="message">Message</label>
            <textarea
              id="message" name="message" required rows={4} placeholder="what's the vibe?"
              className={`${field} resize-none`}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit" className="btn-glow mt-1 rounded-full px-6 py-3 text-base font-bold text-white">
              Send it 🚀
            </button>
          </form>
        )}
      </TiltCard>

      <footer className="absolute bottom-6 text-xs text-white/35">
        © {new Date().getFullYear()} vibe planet — built with too much neon
      </footer>
    </SectionShell>
  )
}
