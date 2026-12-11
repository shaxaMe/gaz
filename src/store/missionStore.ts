import { create } from 'zustand'

export type MissionPhase =
  | 'idle'
  | 'planning'
  | 'active'
  | 'paused'
  | 'completed'
  | 'aborted'
  | 'returning'

export interface Waypoint {
  id: string
  lng: number
  lat: number
  label: string
}

interface MissionState {
  phase: MissionPhase
  commandUAVId: string | null
  originPosition: [number, number] | null   // UAV home position for RTH
  missionName: string
  targetAltitude: number
  targetSpeed: number
  waypoints: Waypoint[]
  fullRoute: [number, number][]             // computed from origin + waypoints
  completedRoute: [number, number][]        // grows as UAV moves
  missionProgress: number                   // 0–1
  followMode: boolean

  enterCommandMode: (uavId: string, origin: [number, number]) => void
  exitCommandMode: () => void
  addWaypoint: (lng: number, lat: number) => void
  removeWaypoint: (id: string) => void
  moveWaypoint: (id: string, lng: number, lat: number) => void
  reorderWaypoints: (fromIdx: number, toIdx: number) => void
  setMissionName: (name: string) => void
  setTargetAltitude: (alt: number) => void
  setTargetSpeed: (spd: number) => void
  executeMission: () => void
  pauseMission: () => void
  resumeMission: () => void
  abortMission: () => void
  returnToHome: () => void
  setCompletedRoute: (pts: [number, number][]) => void
  setMissionProgress: (p: number) => void
  completeMission: () => void
  toggleFollowMode: () => void
}

function buildRoute(
  origin: [number, number] | null,
  waypoints: Waypoint[],
): [number, number][] {
  if (!origin || waypoints.length === 0) return []
  return [origin, ...waypoints.map((w) => [w.lng, w.lat] as [number, number])]
}

let _wpCounter = 1

export const useMissionStore = create<MissionState>((set, get) => ({
  phase: 'idle',
  commandUAVId: null,
  originPosition: null,
  missionName: 'Missiya-001',
  targetAltitude: 100,
  targetSpeed: 12,
  waypoints: [],
  fullRoute: [],
  completedRoute: [],
  missionProgress: 0,
  followMode: false,

  enterCommandMode: (uavId, origin) => {
    _wpCounter = 1
    set({
      phase: 'planning',
      commandUAVId: uavId,
      originPosition: origin,
      waypoints: [],
      fullRoute: [],
      completedRoute: [],
      missionProgress: 0,
      followMode: false,
    })
  },

  exitCommandMode: () => {
    set({
      phase: 'idle',
      commandUAVId: null,
      originPosition: null,
      waypoints: [],
      fullRoute: [],
      completedRoute: [],
      missionProgress: 0,
      followMode: false,
    })
  },

  addWaypoint: (lng, lat) => {
    const label = `WP-${String(_wpCounter++).padStart(2, '0')}`
    const id = `wp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    set((s) => {
      const waypoints = [...s.waypoints, { id, lng, lat, label }]
      return { waypoints, fullRoute: buildRoute(s.originPosition, waypoints) }
    })
  },

  removeWaypoint: (id) => {
    set((s) => {
      const waypoints = s.waypoints.filter((w) => w.id !== id)
      return { waypoints, fullRoute: buildRoute(s.originPosition, waypoints) }
    })
  },

  moveWaypoint: (id, lng, lat) => {
    set((s) => {
      const waypoints = s.waypoints.map((w) => w.id === id ? { ...w, lng, lat } : w)
      return { waypoints, fullRoute: buildRoute(s.originPosition, waypoints) }
    })
  },

  reorderWaypoints: (fromIdx, toIdx) => {
    set((s) => {
      const waypoints = [...s.waypoints]
      const [moved] = waypoints.splice(fromIdx, 1)
      waypoints.splice(toIdx, 0, moved)
      return { waypoints, fullRoute: buildRoute(s.originPosition, waypoints) }
    })
  },

  setMissionName: (name) => set({ missionName: name }),
  setTargetAltitude: (alt) => set({ targetAltitude: alt }),
  setTargetSpeed: (spd) => set({ targetSpeed: spd }),

  executeMission: () => {
    const { waypoints, originPosition } = get()
    if (waypoints.length === 0 || !originPosition) return
    set({
      phase: 'active',
      completedRoute: [originPosition],
      missionProgress: 0,
    })
  },

  pauseMission: () => set({ phase: 'paused' }),
  resumeMission: () => set({ phase: 'active' }),

  abortMission: () => {
    set({ phase: 'aborted', followMode: false })
    setTimeout(() => set({ phase: 'idle', commandUAVId: null, waypoints: [], fullRoute: [], completedRoute: [], missionProgress: 0 }), 3000)
  },

  returnToHome: () => set({ phase: 'returning', followMode: false }),

  setCompletedRoute: (pts) => set({ completedRoute: pts }),

  setMissionProgress: (p) => set({ missionProgress: p }),

  completeMission: () => {
    set({ phase: 'completed', missionProgress: 1, followMode: false })
  },

  toggleFollowMode: () => set((s) => ({ followMode: !s.followMode })),
}))
