import { create } from 'zustand'

const ACT_POINTS = [0, 0.25, 0.5, 0.8]

export const useStore = create((set, get) => ({
  progress: 0,
  playing: false,
  duration: 90,

  // Planet focus state
  selectedPlanet: null,
  focusPosition: null,
  cameraOverride: false,
  wasPlayingBeforeFocus: false,
  planetScreenPos: null,
  orbitMode: false,
  orbitPending: false,

  setProgress: (p) => set({ progress: Math.min(1, Math.max(0, p)) }),
  setPlaying: (p) => set({ playing: p }),

  tick: (delta) => {
    const { playing, progress, duration } = get()
    if (playing && progress < 1) {
      // Decelerate as we approach Act III pause point (0.52)
      let speed = 1
      if (progress > 0.46 && progress < 0.52) {
        // Gradually slow down from full speed to 0.2x over the 0.46-0.52 range
        const t = (progress - 0.46) / 0.06
        speed = 1 - t * 0.8
      }
      const newProgress = Math.min(1, progress + (delta / duration) * speed)
      // Auto-pause at Act III so user can explore planets
      if (progress < 0.52 && newProgress >= 0.52) {
        set({ progress: 0.52, playing: false, orbitMode: true })
        return
      }
      set({ progress: newProgress })
    }
  },

  goToAct: (actIndex) => {
    const p = ACT_POINTS[actIndex] || 0
    if (actIndex === 2) {
      // Jump to Act III: set progress to auto-pause point, enable orbit after camera arrives
      set({ progress: 0.52, playing: false, orbitMode: false, orbitPending: true, selectedPlanet: null, focusPosition: null, cameraOverride: false })
    } else {
      set({ progress: p, playing: true, orbitMode: false, orbitPending: false, selectedPlanet: null, focusPosition: null, cameraOverride: false })
    }
  },

  nextAct: () => {
    const { progress } = get()
    const next = ACT_POINTS.find((p) => p > progress + 0.01)
    if (next !== undefined) {
      set({ progress: next, playing: true, orbitMode: false, selectedPlanet: null, focusPosition: null, cameraOverride: false })
    }
  },

  prevAct: () => {
    const { progress } = get()
    const prev = [...ACT_POINTS].reverse().find((p) => p < progress - 0.01)
    if (prev !== undefined) {
      set({ progress: prev, playing: true, orbitMode: false, selectedPlanet: null, focusPosition: null, cameraOverride: false })
    }
  },

  selectPlanet: (planetId, worldPos) => {
    const { playing, selectedPlanet } = get()
    if (selectedPlanet === planetId) return
    const updates = {
      selectedPlanet: planetId,
      focusPosition: worldPos,
      cameraOverride: true,
      orbitMode: false,
    }
    if (!get().cameraOverride) {
      updates.wasPlayingBeforeFocus = playing
      updates.playing = false
    }
    set(updates)
  },

  deselectPlanet: () => {
    set({
      selectedPlanet: null,
      focusPosition: null,
      cameraOverride: false,
      playing: false,
      planetScreenPos: null,
      orbitMode: true,
    })
  },

  setPlanetScreenPos: (pos) => set({ planetScreenPos: pos }),
}))
