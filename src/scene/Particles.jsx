import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { input } from '../input.js'

// Count tuned per quality tier (set via prop from Experience).
const COUNTS = { high: 1600, medium: 900, low: 350 }

function makeStars(count, spread = 30) {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const c = new THREE.Color()
  const palette = ['#a78bfa', '#f472b6', '#38bdf8', '#ffffff']
  for (let i = 0; i < count; i++) {
    // random point in a large shell around the camera path
    const r = 6 + Math.random() * spread
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = r * Math.cos(phi) - 12 // bias toward camera path
    c.set(palette[Math.floor(Math.random() * palette.length)])
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b
  }
  return { positions, colors }
}

export default function Particles({ tier, vibe, reducedMotion }) {
  const points = useRef()
  const count = COUNTS[tier] || COUNTS.medium

  const { positions, colors } = useMemo(() => makeStars(count), [count])

  useFrame((state) => {
    if (!points.current) return
    const t = state.clock.elapsedTime
    points.current.rotation.y = reducedMotion ? 0 : t * 0.02
    // subtle parallax with pointer
    points.current.rotation.x = input.pointer.y * 0.05
    points.current.rotation.z = input.pointer.x * 0.03
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={tier === 'low' ? 0.09 : 0.06}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}
