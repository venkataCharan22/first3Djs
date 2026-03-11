import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store'
import { PLANETS } from './ActThree'

export default function PlanetInfoPanel() {
  const selectedPlanet = useStore((s) => s.selectedPlanet)
  const deselectPlanet = useStore((s) => s.deselectPlanet)
  const planetScreenPos = useStore((s) => s.planetScreenPos)

  const planet = PLANETS.find((p) => p.id === selectedPlanet)

  // Escape key to close
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') deselectPlanet()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [deselectPlanet])

  return (
    <AnimatePresence mode="wait">
      {planet && (
        <motion.div
          key={planet.id}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 60 }}
          transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' }}
          className="fixed right-5 top-14 bottom-20 w-[400px] z-[60] pointer-events-auto"
        >
          {/* Connector line */}
          {planetScreenPos && (
            <svg
              className="fixed inset-0 pointer-events-none z-[59]"
              style={{ width: '100%', height: '100%' }}
            >
              <line
                x1={planetScreenPos.x}
                y1={planetScreenPos.y}
                x2={typeof window !== 'undefined' ? window.innerWidth - 405 : 0}
                y2={Math.max(200, Math.min(planetScreenPos.y, typeof window !== 'undefined' ? window.innerHeight - 100 : 400))}
                stroke={planet.color}
                strokeWidth="1"
                strokeDasharray="6 4"
                opacity="0.4"
              />
              <circle
                cx={planetScreenPos.x}
                cy={planetScreenPos.y}
                r="4"
                fill={planet.color}
                opacity="0.6"
              />
            </svg>
          )}

          {/* Glass card */}
          <div
            className="glass-card-planet h-full rounded-2xl flex flex-col overflow-hidden relative"
            style={{ borderColor: planet.color + '30' }}
          >
            {/* Close button */}
            <button
              onClick={deselectPlanet}
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center z-10 transition-all hover:scale-110"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              <span className="text-sm">✕</span>
            </button>

            {/* Scrollable content */}
            <div className="overflow-y-auto flex-1 px-6 pt-10 pb-6 custom-scrollbar">
              {/* Color indicator */}
              <div
                className="w-10 h-10 rounded-full mb-4"
                style={{
                  background: `radial-gradient(circle, ${planet.color}, ${planet.color}88)`,
                  boxShadow: `0 0 20px ${planet.color}40`,
                }}
              />

              {/* Title */}
              <h2
                className="font-orbitron text-xl font-bold"
                style={{ color: planet.color, textShadow: `0 0 15px ${planet.color}40` }}
              >
                {planet.name}
              </h2>
              <p className="font-body text-gray-400 text-sm mt-1">{planet.subtitle}</p>

              {/* Video area */}
              <div
                className="mt-5 rounded-xl overflow-hidden aspect-video border relative"
                style={{
                  background: `linear-gradient(135deg, rgba(0,0,0,0.6), ${planet.color}08)`,
                  borderColor: planet.color + '20',
                }}
              >
                {planet.videoUrl ? (
                  <iframe
                    src={planet.videoUrl}
                    className="w-full h-full"
                    allowFullScreen
                    title={planet.name}
                    style={{ border: 'none' }}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full gap-3 relative">
                    {/* Animated background rings */}
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
                      transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                      className="absolute w-24 h-24 rounded-full"
                      style={{ border: `1px solid ${planet.color}` }}
                    />
                    <motion.div
                      animate={{ scale: [1, 1.4, 1], opacity: [0.05, 0.1, 0.05] }}
                      transition={{ repeat: Infinity, duration: 3, delay: 0.5, ease: 'easeInOut' }}
                      className="absolute w-32 h-32 rounded-full"
                      style={{ border: `1px solid ${planet.color}` }}
                    />
                    <motion.div
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                      className="w-14 h-14 rounded-full flex items-center justify-center z-10"
                      style={{
                        background: `radial-gradient(circle, ${planet.color}25, transparent)`,
                        border: `1.5px solid ${planet.color}40`,
                        boxShadow: `0 0 20px ${planet.color}15`,
                      }}
                    >
                      <span className="text-xl ml-0.5" style={{ color: planet.color }}>▶</span>
                    </motion.div>
                    <span className="font-body text-[11px] tracking-wider z-10" style={{ color: planet.color + '90' }}>
                      Demo Coming Soon
                    </span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="mt-5 font-exo text-gray-300 text-sm leading-relaxed">
                {planet.description}
              </p>

              {/* Detail points */}
              <div className="mt-4 space-y-2">
                <h3
                  className="font-body text-xs font-semibold uppercase tracking-wider mb-2"
                  style={{ color: planet.color + 'aa' }}
                >
                  Key Capabilities
                </h3>
                {planet.details.map((detail, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.06, duration: 0.3 }}
                    className="flex items-start gap-2"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: planet.color }}
                    />
                    <p className="font-exo text-gray-300 text-sm">{detail}</p>
                  </motion.div>
                ))}
              </div>

              {/* Bottom spacer */}
              <div className="h-4" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
