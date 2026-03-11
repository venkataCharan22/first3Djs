import { useRef, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { GalaxyParticles } from './Particles'
import { useStore } from '../store'

const futureNodes = [
  { pos: [8, 3, -5], label: 'HR Domain' },
  { pos: [-10, 5, -8], label: 'Finance Domain' },
  { pos: [12, -2, -12], label: 'Claims Domain' },
  { pos: [-7, -4, -15], label: 'Prevention Domain' },
  { pos: [5, 7, -20], label: 'Compliance Domain' },
  { pos: [-12, 2, -10], label: 'Analytics Domain' },
  { pos: [3, -6, -8], label: 'Operations Domain' },
]

function CentralStarInner() {
  const ref = useRef()
  const glowRef = useRef()
  const texture = useTexture('/textures/sun.jpg')

  useFrame(({ clock }) => {
    if (ref.current) {
      const pulse = 1 + 0.06 * Math.sin(clock.elapsedTime * 1.5)
      ref.current.scale.setScalar(pulse)
      ref.current.rotation.y = clock.elapsedTime * 0.08
    }
    if (glowRef.current) {
      glowRef.current.material.opacity = 0.1 + 0.04 * Math.sin(clock.elapsedTime * 1.2)
    }
  })

  return (
    <group position={[0, 0, 0]}>
      <mesh ref={ref}>
        <sphereGeometry args={[1.5, 48, 48]} />
        <meshBasicMaterial map={texture} />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[3, 24, 24]} />
        <meshBasicMaterial color="#ffd700" transparent opacity={0.1} />
      </mesh>
      <mesh>
        <sphereGeometry args={[5, 16, 16]} />
        <meshBasicMaterial color="#ffaa00" transparent opacity={0.03} />
      </mesh>
      <pointLight color="#ffd700" intensity={10} distance={60} />
      <pointLight color="#ffaa44" intensity={3} distance={30} />
    </group>
  )
}

function CentralStar() {
  return (
    <Suspense fallback={null}>
      <CentralStarInner />
    </Suspense>
  )
}

function FutureNode({ pos, label, delay }) {
  const ref = useRef()
  const lightRef = useRef()
  const progress = useStore((s) => s.progress)
  const showLabel = progress >= 0.78

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.elapsedTime - delay
    const brightness = Math.max(0, Math.min(1, t * 0.5))
    ref.current.material.opacity = brightness * 0.8
    ref.current.scale.setScalar(brightness * 0.5 + 0.1)
    // Gentle float
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.8 + delay) * 0.3
    if (lightRef.current) {
      lightRef.current.intensity = brightness * 2.5
    }
  })

  return (
    <group position={pos}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.5, 20, 20]} />
        <meshBasicMaterial color="#aaddff" transparent opacity={0} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.8, 12, 12]} />
        <meshBasicMaterial color="#aaddff" transparent opacity={0.04} />
      </mesh>
      <pointLight ref={lightRef} color="#aaddff" intensity={0} distance={8} />
      {showLabel && (
        <Html position={[0, 1.2, 0]} center distanceFactor={15} style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          <div className="font-body font-semibold text-xs" style={{ color: '#aaddff', textShadow: '0 0 10px #aaddff' }}>
            {label}
          </div>
        </Html>
      )}
    </group>
  )
}

function ConstellationLines() {
  const ref = useRef()

  const lines = useMemo(() => {
    const center = new THREE.Vector3(0, 0, 0)
    return futureNodes.map(({ pos }) => ({
      points: [center, new THREE.Vector3(...pos)],
    }))
  }, [])

  useFrame(({ clock }) => {
    if (!ref.current) return
    ref.current.children.forEach((child, i) => {
      const t = clock.elapsedTime - i * 0.8
      const opacity = Math.max(0, Math.min(0.25, t * 0.12))
      if (child.material) {
        child.material.opacity = opacity
      }
    })
  })

  return (
    <group ref={ref}>
      {lines.map((line, i) => {
        const geometry = new THREE.BufferGeometry().setFromPoints(line.points)
        return (
          <line key={i} geometry={geometry}>
            <lineBasicMaterial color="#ffd700" transparent opacity={0} />
          </line>
        )
      })}
    </group>
  )
}

function NebulaGlow() {
  const ref1 = useRef()
  const ref2 = useRef()

  useFrame(({ clock }) => {
    if (ref1.current) ref1.current.material.opacity = 0.04 + 0.02 * Math.sin(clock.elapsedTime * 0.4)
    if (ref2.current) ref2.current.material.opacity = 0.04 + 0.015 * Math.sin(clock.elapsedTime * 0.6 + 1)
  })

  return (
    <group>
      <mesh position={[10, 5, -15]} ref={ref1}>
        <sphereGeometry args={[8, 20, 20]} />
        <meshBasicMaterial color="#330066" transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>
      <mesh position={[-8, -3, -10]} ref={ref2}>
        <sphereGeometry args={[6, 20, 20]} />
        <meshBasicMaterial color="#003366" transparent opacity={0.05} side={THREE.BackSide} />
      </mesh>
      <mesh position={[0, 0, -5]}>
        <sphereGeometry args={[15, 20, 20]} />
        <meshBasicMaterial color="#110022" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
    </group>
  )
}

function CelebrationBurst() {
  const mesh = useRef()
  const count = 400

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = Math.random() * 5
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pos[i * 3 + 2] = r * Math.cos(phi)
    }
    return pos
  }, [])

  useFrame(() => {
    if (!mesh.current) return
    const pos = mesh.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      const idx = i * 3
      pos[idx] *= 1.018
      pos[idx + 1] *= 1.018
      pos[idx + 2] *= 1.018
      if (Math.abs(pos[idx]) > 22) {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = Math.random() * 2
        pos[idx] = r * Math.sin(phi) * Math.cos(theta)
        pos[idx + 1] = r * Math.sin(phi) * Math.sin(theta)
        pos[idx + 2] = r * Math.cos(phi)
      }
    }
    mesh.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#ffd700" transparent opacity={0.7} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

function TitleCard() {
  const progress = useStore((s) => s.progress)
  if (progress < 0.85) return null
  return (
    <Html position={[0, -10, 5]} center distanceFactor={10} style={{ pointerEvents: 'none', textAlign: 'center' }}>
      <div>
        <div className="font-orbitron font-black text-4xl" style={{ color: '#ffd700', textShadow: '0 0 30px #ffd70060, 0 0 60px #ffd70030' }}>
          WorkSafe DMP
        </div>
        <div className="font-body text-lg mt-2 tracking-widest text-white/60">
          Built for the Future. Delivered Today.
        </div>
      </div>
    </Html>
  )
}

export default function ActFour() {
  return (
    <group position={[0, 30, -170]}>
      <CentralStar />
      <GalaxyParticles count={5000} />
      <ConstellationLines />
      <NebulaGlow />
      <CelebrationBurst />

      {futureNodes.map((node, i) => (
        <FutureNode key={i} {...node} delay={2 + i * 0.8} />
      ))}

      <TitleCard />

      <ambientLight intensity={0.25} color="#110033" />
      <directionalLight position={[5, 10, 5]} intensity={0.6} color="#ffd700" />
    </group>
  )
}
