export type UAVStatus = 'active' | 'returning' | 'standby' | 'offline' | 'emergency'
export type MissionType = 'pipeline-patrol' | 'gas-survey' | 'thermal-inspection' | 'rgb-survey'

export interface UAVTelemetry {
  battery: number
  altitude: number
  speed: number
  heading: number
  signalQuality: number
  motorTemp: number
  gpsAccuracy: number
  windSpeed: number
  flightTime: number
  distanceTraveled: number
}

export interface UAV {
  id: string
  callsign: string
  model: string
  routeId: string
  missionType: MissionType
  status: UAVStatus
  lat: number
  lng: number
  heading: number
  nominalAltitude: number
  speedMultiplier: number
  phaseOffset: number
  startOffset: number
  telemetry: UAVTelemetry
  assignedMissionId: string | null
}
