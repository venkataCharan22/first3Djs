import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Scene from './components/Scene'
import OverlayUI from './components/OverlayUI'
import PlanetInfoPanel from './components/PlanetInfoPanel'

function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + Math.random() * 8 + 2
      })
    }, 100)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.h1
        className="font-orbitron text-3xl font-bold tracking-widest"
        style={{ color: '#00aaff', textShadow: '0 0 30px rgba(0,170,255,0.5)' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        SPACE ODYSSEY
      </motion.h1>
      <motion.p
        className="font-body text-gray-500 text-sm tracking-[0.3em] mt-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        DATA PLATFORM MIGRATION
      </motion.p>
      <div className="loading-bar-track">
        <div className="loading-bar-fill" style={{ width: `${Math.min(progress, 100)}%` }} />
      </div>
      <motion.p
        className="font-body text-gray-600 text-xs mt-3 tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {Math.min(Math.round(progress), 100)}%
      </motion.p>
    </motion.div>
  )
}

function App() {
  const [loaded, setLoaded] = useState(false)
  const [showScene, setShowScene] = useState(false)

  useEffect(() => {
    // Pre-warm the scene
    const timer = setTimeout(() => setShowScene(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {showScene && (
        <div style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1s ease', position: 'fixed', inset: 0 }}>
          <Scene />
          <OverlayUI />
          <PlanetInfoPanel />
        </div>
      )}
    </>
  )
}

export default App
