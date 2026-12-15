import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { input } from '../input.js'

// Scroll-driven camera: dollies through the scene as the page scrolls,
// with gentle pointer parallax. Depths match Floaters' z positions.
const DEPTH = 26 // total scroll distance in world units

export default function CameraRig({ reducedMotion }) {
  const { camera } = useThree()
  const lookAt = useRef(new THREE.Vector3(0, 0, 0))

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const p = input.scroll // 0..1

    // move forward through the scene, slight vertical drift
    const targetZ = -p * DEPTH
    const targetY = Math.sin(p * Math.PI) * 0.6 + (reducedMotion ? 0 : input.pointer.y * 0.4)
    const targetX = (reducedMotion ? 0 : input.pointer.x * 0.8)

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.06)
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06)
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08)

    // keep looking roughly at the scene centre, drifting with scroll
    lookAt.current.set(
      Math.sin(p * Math.PI * 2) * 1.2,
      Math.cos(p * Math.PI) * 0.4,
      camera.position.z - 8
    )
    camera.lookAt(lookAt.current)

    // subtle handheld sway (skipped for reduced motion)
    if (!reducedMotion) {
      camera.rotation.z += Math.sin(t * 0.5) * 0.002
    }
  })

  return null
}
