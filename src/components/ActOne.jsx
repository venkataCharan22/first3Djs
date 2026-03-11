import { useRef, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import Particles from './Particles'

function FlickeringLight({ position, color = '#ff3300', intensity = 3 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) {
      const t = clock.elapsedTime
      ref.current.intensity = intensity * (0.5 + 0.5 * Math.sin(t * 3 + position[0] * 2))
    }
  })
  return <pointLight ref={ref} position={position} color={color} intensity={intensity} distance={20} />
}

function RustedStation() {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.05
      groupRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.02) * 0.1
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Main torus ring */}
      <mesh>
        <torusGeometry args={[6, 0.8, 24, 80]} />
        <meshStandardMaterial
          color="#6a3030"
          roughness={0.85}
          metalness={0.7}
          emissive="#ff2200"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Second ring - tilted */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[5, 0.4, 20, 64]} />
        <meshStandardMaterial
          color="#5a2525"
          roughness={0.9}
          metalness={0.55}
          emissive="#cc1100"
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Third ring - cross angle */}
      <mesh rotation={[Math.PI / 4, Math.PI / 3, 0]}>
        <torusGeometry args={[4.5, 0.25, 16, 56]} />
        <meshStandardMaterial
          color="#4a1a1a"
          roughness={0.95}
          metalness={0.4}
          emissive="#881100"
          emissiveIntensity={0.08}
        />
      </mesh>

      {/* Central hub - glowing red */}
      <mesh>
        <sphereGeometry args={[1.5, 24, 24]} />
        <meshStandardMaterial
          color="#aa3320"
          roughness={0.5}
          metalness={0.7}
          emissive="#ff3300"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Hub inner glow */}
      <mesh>
        <sphereGeometry args={[1.8, 16, 16]} />
        <meshBasicMaterial color="#ff3300" transparent opacity={0.12} />
      </mesh>

      {/* Outer glow shell */}
      <mesh>
        <sphereGeometry args={[2.5, 16, 16]} />
        <meshBasicMaterial color="#ff2200" transparent opacity={0.04} />
      </mesh>

      {/* Support struts */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
          <cylinderGeometry args={[0.1, 0.1, 12, 8]} />
          <meshStandardMaterial
            color="#5a2828"
            roughness={0.9}
            metalness={0.5}
            emissive="#331100"
            emissiveIntensity={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}

function Debris() {
  const groupRef = useRef()
  const debris = useRef(
    Array.from({ length: 20 }, () => ({
      pos: [(Math.random() - 0.5) * 30, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 30],
      rot: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
      scale: Math.random() * 0.4 + 0.1,
      speed: Math.random() * 0.3 + 0.1,
    }))
  ).current

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.children.forEach((child, i) => {
      if (debris[i]) {
        child.rotation.x += debris[i].speed * 0.005
        child.rotation.y += debris[i].speed * 0.004
      }
    })
  })

  return (
    <group ref={groupRef}>
      {debris.map((d, i) => (
        <mesh key={i} position={d.pos} rotation={d.rot} scale={d.scale}>
          <dodecahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#6a3838"
            roughness={0.95}
            metalness={0.35}
            emissive="#220800"
            emissiveIntensity={0.08}
          />
        </mesh>
      ))}
    </group>
  )
}

function CrackedPlanetInner() {
  const ref = useRef()
  const atmosphereRef = useRef()
  const texture = useTexture('/textures/mars.jpg')

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.015
    }
    if (atmosphereRef.current) {
      atmosphereRef.current.material.opacity = 0.06 + 0.02 * Math.sin(clock.elapsedTime * 0.5)
    }
  })

  return (
    <group position={[15, -8, -25]}>
      <mesh ref={ref}>
        <sphereGeometry args={[12, 64, 64]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.85}
          metalness={0.1}
          emissive="#1a0800"
          emissiveIntensity={0.1}
        />
      </mesh>
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[12.4, 32, 32]} />
        <meshBasicMaterial color="#ff4400" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      <mesh>
        <sphereGeometry args={[13.2, 24, 24]} />
        <meshBasicMaterial color="#ff2200" transparent opacity={0.025} side={THREE.BackSide} />
      </mesh>
      <pointLight position={[0, 2, 8]} intensity={2} color="#ff3300" distance={15} />
    </group>
  )
}

function CrackedPlanet() {
  return (
    <Suspense fallback={null}>
      <CrackedPlanetInner />
    </Suspense>
  )
}

function DustRing() {
  const mesh = useRef()
  const count = 600

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const radius = 14 + Math.random() * 6
      pos[i * 3] = Math.cos(angle) * radius + 15
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1.5 - 8
      pos[i * 3 + 2] = Math.sin(angle) * radius - 25
    }
    return pos
  }, [])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    mesh.current.rotation.y = clock.elapsedTime * 0.02
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#ff6633"
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export default function ActOne() {
  return (
    <group position={[0, 0, 0]}>
      <RustedStation />
      <Debris />
      <CrackedPlanet />
      <DustRing />

      {/* Dusty orange-red particles */}
      <Particles
        count={1500}
        color="#ff4400"
        size={0.04}
        spread={40}
        speed={0.005}
        opacity={0.7}
      />

      {/* Flickering warning lights */}
      <FlickeringLight position={[7, 0, 0]} intensity={4} />
      <FlickeringLight position={[-7, 0, 0]} intensity={4} />
      <FlickeringLight position={[0, 7, 0]} intensity={3} />
      <FlickeringLight position={[0, -7, 0]} intensity={3} />
      <FlickeringLight position={[0, 0, 7]} color="#8b0000" intensity={3} />
      <FlickeringLight position={[0, 0, -7]} color="#8b0000" intensity={3} />

      <ambientLight intensity={0.5} color="#ff4422" />
      <directionalLight position={[5, 8, 20]} intensity={2} color="#ff8866" />
      <directionalLight position={[-5, 5, 15]} intensity={1} color="#ff4422" />
      <pointLight position={[0, 0, 0]} intensity={4} color="#ff3300" distance={25} />
    </group>
  )
}
