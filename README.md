# ✦ Vibe Planet

A premium, Gen Z–style single-page site with a real-time 3D holographic
experience. Dark neon theme, glassmorphism, scroll-driven camera, vibe
switcher, and full mobile/rotation support.

## Stack

- **React 18 + Vite**
- **Three.js + React Three Fiber + Drei** — glossy wobbling blob, particle
  starfield, floating geometry, bloom/vignette post-processing
- **Framer Motion** — UI animations, scroll reveals
- **Tailwind CSS** — layout, glassmorphism, responsive utilities
- **GSAP-free** — scroll is handled by a lerped camera rig (buttery 60fps)

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Deploy `dist/` to any static host (Vercel, Netlify, GitHub Pages…).

## Features

| Feature | How it works |
|---|---|
| Holographic blob | `src/scene/HoloBlob.jsx` — physical material + vertex wobble |
| Pointer / touch / tilt | `src/input.js` — shared mutable ref, zero re-renders at 60fps |
| Scroll-driven camera | `src/scene/CameraRig.jsx` — dollies through floating shapes |
| Vibe switcher | `src/vibes.js` + CSS vars — neon / pastel / sunset |
| Quality scaling | `src/hooks.js` — auto-detects weak phones (dpr, particles) |
| Reduced motion | `prefers-reduced-motion` respected everywhere |
| Rotation-safe | R3F `ResizeObserver` — canvas resizes instantly, never restarts |
| Dynamic viewport | `100dvh` layout + `viewport-fit=cover` — mobile URL bars safe |

## Easy customization

- **Text / copy** → `src/components/Sections.jsx` (all placeholder copy is here)
- **Colors / vibes** → `src/vibes.js` and `:root` vars in `src/index.css`
- **3D object** → swap geometry/material in `src/scene/HoloBlob.jsx`
- **Contact form** → `Contact` in `Sections.jsx` has a `// TODO` for your backend
- **Gallery images** → replace gradient blocks in `GALLERY` with `<img>` tags

## Notes

- No external assets — everything is procedural, so it loads fast and works offline.
- The 3D engine is code-split and lazy-loaded behind a branded loading screen.
