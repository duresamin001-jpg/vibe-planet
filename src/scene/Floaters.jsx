import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { input } from '../input.js'

// Small geometric shapes floating at different depths — the camera "travels"
// past them as the user scrolls through the sections.
const SHAPES = [
  { pos: [-3.4, 1.2, -4], kind: 'torus', color: '#ec4899', scale: 0.55 },
  { pos: [3.6, -1.4, -8], kind: 'octa', color: '#38bdf8', scale: 0.7 },
  { pos: [-4.2, -2, -13], kind: 'torusKnot', color: '#a78bfa', scale: 0.5 },
  { pos: [4, 2.2, -18], kind: 'icosa', color: '#f472b6', scale: 0.6 },
  { pos: [-3.5, 1.5, -24], kind: 'octa', color: '#818cf8', scale: 0.8 },
]

function Shape({ kind, color, scale, pos, index, reducedMotion }) {
  const ref = useRef()
  const mat = useRef()

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    if (ref.current && !reducedMotion) {
      ref.current.rotation.x = t * (0.3 + index * 0.07)
      ref.current.rotation.y = t * (0.4 + index * 0.05)
      ref.current.position.y = pos[1] + Math.sin(t * 0.7 + index) * 0.35
    }
    // gentle pointer parallax
    if (ref.current) {
      ref.current.position.x = THREE.MathUtils.lerp(
        ref.current.position.x,
        pos[0] + input.pointer.x * 0.4,
        0.04
      )
    }
  })

  const geo =
    kind === 'torus' ? <torusGeometry args={[1, 0.38, 16, 48]} /> :
    kind === 'torusKnot' ? <torusKnotGeometry args={[1, 0.32, 100, 16]} /> :
    kind === 'octa' ? <octahedronGeometry args={[1, 0]} /> :
    <icosahedronGeometry args={[1, 0]} />

  return (
    <mesh ref={ref} position={pos} scale={scale}>
      {geo}
      <meshStandardMaterial
        ref={mat}
        color={color}
        emissive={color}
        emissiveIntensity={0.45}
        roughness={0.25}
        metalness={0.4}
        wireframe={kind === 'icosa'}
      />
    </mesh>
  )
}

export default function Floaters({ reducedMotion }) {
  return (
    <group>
      {SHAPES.map((s, i) => (
        <Shape key={i} index={i} reducedMotion={reducedMotion} {...s} />
      ))}
    </group>
  )
}
