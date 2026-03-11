import { Suspense, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import CameraRig from './CameraRig'
import ActOne from './ActOne'
import ActTwo from './ActTwo'
import ActThree from './ActThree'
import ActFour from './ActFour'
import { GalaxyParticles } from './Particles'
import { useStore } from '../store'

function BackgroundStars() {
  return <GalaxyParticles count={4000} />
}

function PlanetScreenTracker() {
  const { camera, size } = useThree()

  useFrame(() => {
    const { selectedPlanet, focusPosition } = useStore.getState()
    if (!selectedPlanet || !focusPosition) return

    const vec = new THREE.Vector3(...focusPosition)
    vec.project(camera)
    const x = (vec.x * 0.5 + 0.5) * size.width
    const y = (-vec.y * 0.5 + 0.5) * size.height

    useStore.getState().setPlanetScreenPos({ x, y })
  })

  return null
}

function SolarSystemOrbitControls() {
  const controlsRef = useRef()
  const orbitMode = useStore((s) => s.orbitMode)
  const { camera } = useThree()

  useEffect(() => {
    if (controlsRef.current && orbitMode) {
      // Point controls at the solar system center
      controlsRef.current.target.set(0, 0, -130)
      controlsRef.current.update()
    }
  }, [orbitMode])

  if (!orbitMode) return null

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      rotateSpeed={0.5}
      zoomSpeed={0.8}
      panSpeed={0.5}
      minDistance={8}
      maxDistance={80}
      target={[0, 0, -130]}
    />
  )
}

function SceneContent() {
  return (
    <>
      <CameraRig />
      <SolarSystemOrbitControls />
      <PlanetScreenTracker />
      <BackgroundStars />

      <ActOne />
      <Suspense fallback={null}><ActTwo /></Suspense>
      <Suspense fallback={null}><ActThree /></Suspense>
      <Suspense fallback={null}><ActFour /></Suspense>

      <fog attach="fog" args={['#000008', 80, 250]} />
    </>
  )
}

export default function Scene() {
  return (
    <Canvas
      camera={{ fov: 60, near: 0.1, far: 500, position: [0, 2, 20] }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      }}
      dpr={[1, 2]}
      style={{ width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#000008']} />
      <SceneContent />
    </Canvas>
  )
}
