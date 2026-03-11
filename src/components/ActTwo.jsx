import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { WarpParticles } from './Particles'
import { GlowTitle } from './GlowLabel'
import { useStore } from '../store'

function WarpTunnel() {
  const ref = useRef()
  const lineCount = 300

  const lines = useMemo(() => {
    return Array.from({ length: lineCount }, () => {
      const angle = Math.random() * Math.PI * 2
      const radius = Math.random() * 7 + 1.5
      const length = Math.random() * 20 + 5
      const z = (Math.random() - 0.5) * 100
      return {
        start: [Math.cos(angle) * radius, Math.sin(angle) * radius, z],
        end: [Math.cos(angle) * radius, Math.sin(angle) * radius, z - length],
        color: new THREE.Color().setHSL(0.55 + Math.random() * 0.12, 0.85, 0.5 + Math.random() * 0.5),
      }
    })
  }, [])

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.z = clock.elapsedTime * 0.08
    }
  })

  return (
    <group ref={ref}>
      {lines.map((line, i) => {
        const points = [new THREE.Vector3(...line.start), new THREE.Vector3(...line.end)]
        const geometry = new THREE.BufferGeometry().setFromPoints(points)
        return (
          <line key={i} geometry={geometry}>
            <lineBasicMaterial color={line.color} transparent opacity={0.5} />
          </line>
        )
      })}
    </group>
  )
}

function GlowingRings() {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    groupRef.current.children.forEach((ring, i) => {
      ring.rotation.z = clock.elapsedTime * 0.5 + i * 0.5
      const scale = 1 + 0.12 * Math.sin(clock.elapsedTime * 2.5 + i)
      ring.scale.setScalar(scale)
    })
  })

  return (
    <group ref={groupRef} position={[0, 0, -50]}>
      {[-25, -15, -5, 5, 15, 25].map((z, i) => (
        <mesh key={i} position={[0, 0, z]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[4 + i * 0.4, 0.04, 8, 80]} />
          <meshBasicMaterial
            color={new THREE.Color().setHSL(0.55 + i * 0.015, 1, 0.7)}
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}
    </group>
  )
}

function ConvergingParticles({ count = 600 }) {
  const mesh = useRef()

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = Math.random() * 14 + 3
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = Math.sin(angle) * radius
      positions[i * 3 + 2] = (Math.random() - 0.5) * 70 - 30
      speeds[i] = Math.random() * 0.03 + 0.008
    }
    return { positions, speeds }
  }, [count])

  useFrame(() => {
    if (!mesh.current) return
    const pos = mesh.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3] *= (1 - speeds[i])
      pos[i * 3 + 1] *= (1 - speeds[i])
      if (Math.abs(pos[i * 3]) < 0.08 && Math.abs(pos[i * 3 + 1]) < 0.08) {
        const angle = Math.random() * Math.PI * 2
        const radius = Math.random() * 14 + 3
        pos[i * 3] = Math.cos(angle) * radius
        pos[i * 3 + 1] = Math.sin(angle) * radius
      }
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#aaddff"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function EnergyCore() {
  const ref = useRef()
  const glowRef = useRef()

  useFrame(({ clock }) => {
    if (ref.current) {
      const s = 0.8 + 0.3 * Math.sin(clock.elapsedTime * 3)
      ref.current.scale.setScalar(s)
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.08 + 0.06 * Math.sin(clock.elapsedTime * 4)
    }
  })

  return (
    <group position={[0, 0, -50]}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[2, 16, 16]} />
        <meshBasicMaterial color="#00aaff" transparent opacity={0.1} />
      </mesh>
      <pointLight color="#00ccff" intensity={6} distance={30} />
    </group>
  )
}

function ShiftTitle() {
  const progress = useStore((s) => s.progress)
  if (progress < 0.22 || progress > 0.52) return null
  return <GlowTitle position={[0, 0, -20]} text="THE SHIFT" color="#00ccff" />
}

export default function ActTwo() {
  return (
    <group position={[0, 0, -50]}>
      <WarpTunnel />
      <GlowingRings />
      <EnergyCore />
      <WarpParticles count={2500} speed={0.3} />
      <ConvergingParticles count={500} />

      <ShiftTitle />

      <ambientLight intensity={0.3} color="#0044aa" />
      <pointLight position={[0, 0, -30]} intensity={5} color="#00aaff" distance={50} />
      <pointLight position={[0, 0, -70]} intensity={3} color="#ffffff" distance={40} />

      <mesh position={[0, 0, -40]}>
        <cylinderGeometry args={[15, 15, 120, 40, 1, true]} />
        <meshBasicMaterial color="#000022" transparent opacity={0.4} side={THREE.BackSide} />
      </mesh>
    </group>
  )
}
