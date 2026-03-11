import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

// Only renders Html when camera is within maxDistance
function DistanceHtml({ position, maxDistance = 40, children, ...props }) {
  const ref = useRef()
  const { camera } = useThree()
  const worldPos = useRef(new THREE.Vector3())

  useFrame(() => {
    if (!ref.current) return
    ref.current.getWorldPosition(worldPos.current)
    const dist = camera.position.distanceTo(worldPos.current)
    // Hide Html elements when too far away
    const el = ref.current.children?.[0]
    if (el) {
      ref.current.visible = dist < maxDistance
    }
  })

  return (
    <group ref={ref} position={position}>
      <Html center {...props}>
        {children}
      </Html>
    </group>
  )
}

export default function GlowLabel({ position = [0, 0, 0], text, color = '#00ccff', fontSize = '1rem', className = '' }) {
  return (
    <DistanceHtml position={position} maxDistance={30} distanceFactor={10} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
      <div
        className={`font-orbitron font-bold ${className}`}
        style={{
          color,
          fontSize,
          textShadow: `0 0 20px ${color}, 0 0 40px ${color}40`,
          userSelect: 'none',
        }}
      >
        {text}
      </div>
    </DistanceHtml>
  )
}

export function GlowTitle({ position = [0, 0, 0], text, color = '#00ccff' }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.5) * 0.3
    }
  })

  return (
    <group ref={ref} position={position}>
      <DistanceHtml position={[0, 0, 0]} maxDistance={35} distanceFactor={8} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
        <div
          className="font-orbitron font-black"
          style={{
            color,
            fontSize: '3rem',
            textShadow: `0 0 30px ${color}, 0 0 60px ${color}40, 0 0 90px ${color}20`,
            letterSpacing: '0.2em',
            userSelect: 'none',
          }}
        >
          {text}
        </div>
      </DistanceHtml>
    </group>
  )
}
