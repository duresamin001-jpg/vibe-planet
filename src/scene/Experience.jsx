import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import HoloBlob from './HoloBlob.jsx'
import Particles from './Particles.jsx'
import Floaters from './Floaters.jsx'
import CameraRig from './CameraRig.jsx'

// The fixed fullscreen WebGL canvas. It resizes automatically on rotation —
// R3F observes the parent div via ResizeObserver, so no manual handling needed.
export default function Experience({ vibe, tier, reducedMotion, onCreated }) {
  // Cap pixel ratio on weak devices; full res elsewhere.
  const dpr = tier === 'low' ? [1, 1.25] : tier === 'medium' ? [1, 1.5] : [1, 2]

  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 6], fov: 55, near: 0.1, far: 80 }}
        gl={{ antialias: tier !== 'low', alpha: false, powerPreference: 'high-performance' }}
        onCreated={onCreated}
        // ResizeObserver handles rotation/resize instantly — scene never restarts.
      >
        <color attach="background" args={['#05030f']} />
        <fog attach="fog" args={['#05030f', 14, 34]} />

        <ambientLight intensity={0.25} />
        <CameraRig reducedMotion={reducedMotion} />

        <Suspense fallback={null}>
          <HoloBlob vibe={vibe} reducedMotion={reducedMotion} />
          <Floaters vibe={vibe} reducedMotion={reducedMotion} />
          <Particles tier={tier} vibe={vibe} reducedMotion={reducedMotion} />
        </Suspense>

        {/* Glow + vignette post-processing */}
        {!reducedMotion && (
          <EffectComposer multisampling={tier === 'low' ? 0 : 4}>
            <Bloom intensity={0.9} luminanceThreshold={0.15} luminanceSmoothing={0.3} mipmapBlur />
            <Vignette offset={0.25} darkness={0.75} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  )
}
