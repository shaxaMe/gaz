export type MissionStatus = 'planned' | 'active' | 'completed' | 'aborted' | 'paused'
export type MissionPhase = 'preflight' | 'transit' | 'inspection' | 'return' | 'landed'

export interface Waypoint {
  id: string
  lat: number
  lng: number
  altitude: number
  action: 'fly' | 'hover' | 'capture' | 'scan'
  completed: boolean
}

export interface Mission {
  id: string
  name: string
  uavId: string
  status: MissionStatus
  phase: MissionPhase
  type: string
  pipelineId: string | null
  facilityId: string | null
  startTime: string
  endTime: string | null
  plannedDurationMin: number
  waypoints: Waypoint[]
  distanceKm: number
  findings: number
  notes: string
}
