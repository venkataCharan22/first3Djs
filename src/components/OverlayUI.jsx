import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
  exit: { opacity: 0, y: -15, transition: { duration: 0.3 } },
}

const cardFlip = {
  hidden: { opacity: 0, rotateY: 90, scale: 0.8 },
  visible: (i) => ({
    opacity: 1,
    rotateY: 0,
    scale: 1,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
  exit: { opacity: 0, scale: 0.8, transition: { duration: 0.3 } },
}

function ActOneOverlay({ visible }) {
  const items = [
    { label: 'Architecture', value: 'Medallion (Bronze → Silver → Gold)' },
    { label: 'Storage', value: 'ADLS Gen2 + Delta Lake' },
    { label: 'Source', value: 'Dataverse (Parquet Export)' },
    { label: 'Engine', value: 'Azure Synapse Mapping Dataflows' },
    { label: 'Orchestration', value: 'Azure Data Factory' },
    { label: 'Problem', value: 'Tight coupling, slow iteration, monolithic pipelines' },
  ]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="act1"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.5 }}
          className="fixed left-6 bottom-24 w-80 glass-card-red rounded-2xl p-6 z-10"
        >
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-orbitron text-lg font-bold mb-4"
            style={{ color: '#ff3300', textShadow: '0 0 20px rgba(255,51,0,0.5)' }}
          >
            THE OLD PLAN
          </motion.h2>
          <div className="space-y-2">
            {items.map((item, i) => (
              <motion.div
                key={item.label}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="border-b border-red-900/20 pb-1.5"
              >
                <span className="font-body text-red-400 text-xs font-semibold uppercase tracking-wider">
                  {item.label}
                </span>
                <p className="font-exo text-gray-200 text-sm mt-0.5">
                  {item.value}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ActTwoOverlay({ visible }) {
  const items = [
    'Removed Delta Lake dependency → External Tables on Serverless SQL',
    'Replaced ADLS staging → Curated zone with OPENROWSET',
    'SCD2 column renames: Key→SK_ID, IsDelete→IS_DELETED, RowIsCurrent→IS_CURRENT',
    'Dataflow sources rebuilt: Parquet → Serverless SQL views',
    'DevOps pipelines restructured with new deployment ordering',
    'Row-count validation framework introduced',
  ]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="act2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5 }}
          className="fixed right-6 bottom-24 w-[420px] glass-card-white rounded-2xl p-6 z-10"
        >
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-orbitron text-lg font-bold mb-4"
            style={{ color: '#00aaff', textShadow: '0 0 20px rgba(0,170,255,0.5)' }}
          >
            WHAT CHANGED
          </motion.h2>
          <div className="space-y-2.5">
            {items.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex items-start gap-2.5"
              >
                <span className="text-blue-400 mt-0.5 text-sm">›</span>
                <p className="font-exo text-gray-200 text-sm leading-relaxed">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ActThreeOverlay({ visible }) {
  const comparisons = [
    { before: 'Delta STAGING', after: 'Serverless SQL External Tables' },
    { before: 'Monolithic Dataflows', after: 'Domain-scoped Dataflow Sets' },
    { before: 'Manual Validation', after: 'Automated Row-Count Framework' },
    { before: 'Coupled Pipelines', after: 'Decoupled Data Mesh Domains' },
  ]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="act3"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.5 }}
          className="fixed right-6 top-20 w-[380px] glass-card-blue rounded-2xl p-6 z-10"
        >
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-orbitron text-base font-bold mb-5"
            style={{ color: '#00ccff', textShadow: '0 0 20px rgba(0,204,255,0.5)' }}
          >
            THE NEW ARCHITECTURE
          </motion.h2>
          <div className="space-y-3">
            {comparisons.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={cardFlip}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="rounded-lg overflow-hidden"
                style={{ perspective: '1000px' }}
              >
                <div className="flex">
                  <div className="flex-1 bg-red-900/15 p-2.5 border-r border-white/5">
                    <span className="text-red-400 text-[10px] font-semibold uppercase tracking-wider font-body">Before</span>
                    <p className="text-gray-300 text-xs mt-0.5 font-exo">{item.before}</p>
                  </div>
                  <div className="flex-1 bg-cyan-900/15 p-2.5">
                    <span className="text-cyan-400 text-[10px] font-semibold uppercase tracking-wider font-body">After</span>
                    <p className="text-gray-100 text-xs mt-0.5 font-exo">{item.after}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ActFourOverlay({ visible }) {
  const achievements = [
    { icon: '🏗️', title: 'Fully Decoupled Data Mesh', desc: 'Each domain owns its data' },
    { icon: '⚡', title: 'Real-time Validated Pipelines', desc: 'Zero silent failures' },
    { icon: '🔍', title: 'Self-serve Analytics', desc: 'BAs querying without engineering help' },
    { icon: '🌐', title: 'Scalable Platform', desc: 'New domains onboard in days, not weeks' },
  ]

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="act4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="fixed left-1/2 -translate-x-1/2 bottom-20 w-[85vw] max-w-4xl glass-card-gold rounded-2xl p-6 z-10"
        >
          <motion.h2
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-orbitron text-xl font-bold mb-6 text-center"
            style={{ color: '#ffd700', textShadow: '0 0 20px rgba(255,215,0,0.5)' }}
          >
            WHAT WE WILL BECOME
          </motion.h2>
          <div className="grid grid-cols-4 gap-3">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="text-center p-3 rounded-xl"
                style={{ background: 'rgba(255,215,0,0.04)', border: '1px solid rgba(255,215,0,0.12)' }}
              >
                <div className="text-2xl mb-2">{item.icon}</div>
                <h3 className="font-orbitron text-xs font-bold text-amber-300 mb-1">{item.title}</h3>
                <p className="font-exo text-gray-400 text-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-center mt-6 pt-5 border-t border-amber-900/25"
          >
            <h1 className="font-orbitron text-2xl font-black" style={{ color: '#ffd700', textShadow: '0 0 30px rgba(255,215,0,0.4)' }}>
              WorkSafe Data Management Platform
            </h1>
            <p className="font-body text-base text-gray-300 mt-1.5 tracking-widest">
              Built for the Future. Delivered Today.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function NavigationControls() {
  const progress = useStore((s) => s.progress)
  const playing = useStore((s) => s.playing)
  const nextAct = useStore((s) => s.nextAct)
  const prevAct = useStore((s) => s.prevAct)
  const setPlaying = useStore((s) => s.setPlaying)
  const goToAct = useStore((s) => s.goToAct)

  if (progress < 0.01 && !playing) return null

  const currentAct = progress >= 0.8 ? 3 : progress >= 0.5 ? 2 : progress >= 0.25 ? 1 : 0
  const actColors = ['#ff3300', '#00aaff', '#00ccff', '#ffd700']

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-50">
      <button className="nav-btn" onClick={prevAct}>
        ← Prev
      </button>

      <div className="flex items-center gap-3 px-3">
        {[0, 1, 2, 3].map((i) => (
          <button
            key={i}
            className={`act-dot ${currentAct === i ? 'active' : ''}`}
            style={{ color: actColors[i], borderColor: actColors[i] + '66' }}
            onClick={() => goToAct(i)}
          />
        ))}
      </div>

      <button
        className="nav-btn"
        onClick={() => {
          if (!playing) {
            // Disable orbit mode and resume playback
            useStore.getState().orbitMode && useStore.setState({ orbitMode: false })
            setPlaying(true)
          } else {
            nextAct()
          }
        }}
      >
        Next →
      </button>
    </div>
  )
}

export default function OverlayUI() {
  const progress = useStore((s) => s.progress)
  const playing = useStore((s) => s.playing)
  const setPlaying = useStore((s) => s.setPlaying)
  const selectedPlanet = useStore((s) => s.selectedPlanet)

  const act1 = progress >= 0.03 && progress < 0.22
  const act2 = progress >= 0.27 && progress < 0.47
  const act3 = progress >= 0.52 && progress < 0.77 && !selectedPlanet
  const act4 = progress >= 0.82

  return (
    <div className="pointer-events-none" style={{ position: 'fixed', inset: 0, zIndex: 50 }}>
      <ActOneOverlay visible={act1} />
      <ActTwoOverlay visible={act2} />
      <ActThreeOverlay visible={act3} />
      <ActFourOverlay visible={act4} />

      {/* Planet explore hint */}
      <AnimatePresence>
        {act3 && !playing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="fixed left-6 bottom-24"
          >
            <motion.p
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="font-body text-xs tracking-wider"
              style={{ color: '#00ccff' }}
            >
              Drag to orbit · Scroll to zoom · Click a planet to explore
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Play button */}
      <AnimatePresence>
        {!playing && progress < 0.01 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-16 left-1/2 -translate-x-1/2 text-center pointer-events-auto cursor-pointer"
            onClick={() => setPlaying(true)}
          >
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="px-10 py-4 rounded-full"
              style={{
                background: 'rgba(0,170,255,0.1)',
                border: '1px solid rgba(0,170,255,0.35)',
                boxShadow: '0 0 40px rgba(0,170,255,0.15)',
              }}
            >
              <p className="font-orbitron text-sm tracking-[0.3em] uppercase" style={{ color: '#00aaff' }}>
                ▶ Begin Journey
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50" style={{ background: 'rgba(255,255,255,0.04)' }}>
        <motion.div
          className="h-full"
          style={{
            width: `${progress * 100}%`,
            background: `linear-gradient(90deg, #ff3300 0%, #00aaff 33%, #00ccff 66%, #ffd700 100%)`,
            boxShadow: '0 0 12px rgba(0,170,255,0.4)',
          }}
        />
      </div>

      {/* Act label */}
      <div className="fixed top-5 left-1/2 -translate-x-1/2">
        <AnimatePresence mode="wait">
          {progress < 0.25 && progress > 0.01 && (
            <motion.p key="a1" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 0.5, y: 0 }} exit={{ opacity: 0, y: 10 }}
              className="font-orbitron text-[11px] tracking-[0.5em] uppercase" style={{ color: '#ff3300' }}>
              Act I — The Old World
            </motion.p>
          )}
          {progress >= 0.25 && progress < 0.5 && (
            <motion.p key="a2" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 0.5, y: 0 }} exit={{ opacity: 0, y: 10 }}
              className="font-orbitron text-[11px] tracking-[0.5em] uppercase" style={{ color: '#00aaff' }}>
              Act II — The Migration Warp
            </motion.p>
          )}
          {progress >= 0.5 && progress < 0.8 && (
            <motion.p key="a3" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 0.5, y: 0 }} exit={{ opacity: 0, y: 10 }}
              className="font-orbitron text-[11px] tracking-[0.5em] uppercase" style={{ color: '#00ccff' }}>
              Act III — The New World
            </motion.p>
          )}
          {progress >= 0.8 && (
            <motion.p key="a4" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 0.5, y: 0 }} exit={{ opacity: 0, y: 10 }}
              className="font-orbitron text-[11px] tracking-[0.5em] uppercase" style={{ color: '#ffd700' }}>
              Act IV — What We Become
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <NavigationControls />
    </div>
  )
}
