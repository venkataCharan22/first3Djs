import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../store'

const cameraPath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 2, 20),      // Act 1 start - viewing station
  new THREE.Vector3(0, 3, 12),      // Act 1 - closer
  new THREE.Vector3(0, 2, 5),       // Act 1 - pull back begins
  new THREE.Vector3(0, 0, -10),     // Transition to warp
  new THREE.Vector3(0, 0, -30),     // Act 2 - warp tunnel
  new THREE.Vector3(0, 0, -60),     // Act 2 - deep in tunnel
  new THREE.Vector3(0, 0, -85),     // Act 2 - emerging from warp
  new THREE.Vector3(0, 3, -95),     // Transition - rising above warp plane
  new THREE.Vector3(2, 8, -100),    // Act 3 - approach solar system
  new THREE.Vector3(0, 12, -105),   // Act 3 - overhead view of system
  new THREE.Vector3(-5, 10, -115),  // Act 3 - side angle
  new THREE.Vector3(0, 15, -160),   // Act 4 - pulling up
  new THREE.Vector3(0, 40, -170),   // Act 4 - galaxy view
  new THREE.Vector3(0, 60, -175),   // Act 4 - wide shot
])

const lookAtPath = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0, 0),       // Act 1 - looking at station
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(0, 0, -20),     // Starting to look forward
  new THREE.Vector3(0, 0, -40),     // Warp direction
  new THREE.Vector3(0, 0, -70),
  new THREE.Vector3(0, 0, -100),
  new THREE.Vector3(0, 0, -110),    // Emerging - looking at solar system
  new THREE.Vector3(0, 0, -125),    // Transition - gaze shifting to system center
  new THREE.Vector3(0, 0, -130),    // Act 3 - looking at solar system center
  new THREE.Vector3(0, 0, -130),
  new THREE.Vector3(0, 0, -135),
  new THREE.Vector3(0, 10, -170),   // Act 4 - looking down at galaxy
  new THREE.Vector3(0, 20, -175),
  new THREE.Vector3(0, 30, -180),
])

const viewOffset = new THREE.Vector3(5, 3, 8)

export default function CameraRig() {
  const { camera } = useThree()
  const currentPos = useRef(new THREE.Vector3(0, 2, 20))
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0))

  useFrame((_, delta) => {
    const store = useStore.getState()
    const { cameraOverride, focusPosition, orbitMode, orbitPending } = store

    if (orbitMode) {
      // OrbitControls is handling the camera — just sync our refs
      currentPos.current.copy(camera.position)
      camera.getWorldDirection(currentLookAt.current)
      currentLookAt.current.multiplyScalar(10).add(camera.position)
      return
    }

    if (orbitPending) {
      // Camera is transitioning to Act III before handing off to OrbitControls
      const targetPos = cameraPath.getPointAt(0.52)
      const targetLookAt = lookAtPath.getPointAt(0.52)
      currentPos.current.lerp(targetPos, 0.06)
      currentLookAt.current.lerp(targetLookAt, 0.06)
      camera.position.copy(currentPos.current)
      camera.lookAt(currentLookAt.current)
      // Once close enough, enable orbit mode
      if (currentPos.current.distanceTo(targetPos) < 2) {
        useStore.setState({ orbitPending: false, orbitMode: true })
      }
      return
    }

    if (cameraOverride && focusPosition) {
      const targetCamPos = new THREE.Vector3(...focusPosition).add(viewOffset)
      const targetLookAt = new THREE.Vector3(...focusPosition)

      currentPos.current.lerp(targetCamPos, 0.04)
      currentLookAt.current.lerp(targetLookAt, 0.04)
    } else {
      store.tick(delta)
      const offset = store.progress
      const targetPos = cameraPath.getPointAt(Math.min(offset, 0.999))
      const targetLookAt = lookAtPath.getPointAt(Math.min(offset, 0.999))

      // Faster lerp near Act III transition for smoother arrival
      const lerpSpeed = (offset > 0.46 && offset < 0.56) ? 0.06 : 0.03
      currentPos.current.lerp(targetPos, lerpSpeed)
      currentLookAt.current.lerp(targetLookAt, lerpSpeed)
    }

    camera.position.copy(currentPos.current)
    camera.lookAt(currentLookAt.current)
  })

  return null
}
