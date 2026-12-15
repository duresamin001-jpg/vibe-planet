import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float } from '@react-three/drei'
import { input } from '../input.js'

// The hero holographic blob: glossy physical material, organic vertex wobble,
// reacts to pointer / touch / device tilt.
export default function HoloBlob({ vibe, reducedMotion }) {
  const mesh = useRef()
  const wire = useRef()
  const glow = useRef()
  const group = useRef()

  // Simplex-ish wobble via summed sines — cheap and organic
  const wobble = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.6, 48)
    const pos = geo.attributes.position
    const base = pos.array.slice()
    return { geo, pos, base }
  }, [])

  const mat = useRef()
  const targetColor = useMemo(() => new THREE.Color(), [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const { x, y } = input.pointer
    const tilt = reducedMotion ? { x: 0, y: 0 } : input.tilt

    // Smooth-follow the pointer + tilt
    const px = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.9 + tilt.x * 0.6, 0.06)
    const py = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.7 + tilt.y * 0.4, 0.06)
    group.current.rotation.y = px
    group.current.rotation.x = py

    // Gentle idle spin + float
    if (!reducedMotion) {
      mesh.current.rotation.y += dt * 0.15
      mesh.current.rotation.z += dt * 0.05
    }
    group.current.position.y = Math.sin(t * 0.8) * 0.25

    // Vertex wobble
    const { pos, base } = wobble
    for (let i = 0; i < pos.count; i++) {
      const ix = base[i * 3], iy = base[i * 3 + 1], iz = base[i * 3 + 2]
      const w = reducedMotion ? 0 :
        Math.sin(ix * 3 + t * 1.4) * Math.cos(iy * 3 + t) * Math.sin(iz * 3 + t * 0.7) * 0.12
      pos.array[i * 3] = ix * (1 + w)
      pos.array[i * 3 + 1] = iy * (1 + w)
      pos.array[i * 3 + 2] = iz * (1 + w)
    }
    pos.needsUpdate = true

    // Lerp material colour toward the active vibe
    targetColor.set(vibe.colors[0])
    mat.current.color.lerp(targetColor, 0.05)
    mat.current.emissive.lerp(targetColor, 0.05)
    if (wire.current) wire.current.material.color.lerp(targetColor, 0.08)
    if (glow.current) {
      glow.current.material.color.lerp(targetColor, 0.08)
      glow.current.material.opacity = 0.22 + Math.sin(t * 1.5) * 0.06
    }
  })

  return (
    <group ref={group} position={[0, 0, 0]}>
      <Float speed={1.4} rotationIntensity={0} floatIntensity={0.6} enabled={!reducedMotion}>
        {/* glossy core */}
        <mesh ref={mesh} geometry={wobble.geo}>
          <meshPhysicalMaterial
            ref={mat}
            color="#8b5cf6"
            emissive="#7c3aed"
            emissiveIntensity={0.35}
            roughness={0.08}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.15}
            transmission={0.35}
            thickness={1.5}
            ior={1.45}
          />
        </mesh>
        {/* inner wireframe shell */}
        <mesh ref={wire} scale={1.28}>
          <icosahedronGeometry args={[1.6, 1]} />
          <meshBasicMaterial wireframe transparent opacity={0.14} color="#a78bfa" />
        </mesh>
      </Float>
      {/* soft additive glow sprite behind the blob */}
      <mesh ref={glow} scale={4.2}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* point lights tinted by vibe */}
      <pointLight position={[3, 2, 2]} intensity={30} distance={12} color={vibe.colors[0]} />
      <pointLight position={[-3, -1, 1]} intensity={20} distance={12} color={vibe.colors[1]} />
      <pointLight position={[0, 3, -2]} intensity={16} distance={12} color={vibe.colors[2]} />
    </group>
  )
}
