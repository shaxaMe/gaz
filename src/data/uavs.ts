import type { UAV } from '../types/uav'
import { WAYPOINTS } from './waypoints'

export const INITIAL_UAVS: UAV[] = [
  {
    id: 'uav-001', callsign: 'ALPHA-1', model: 'DJI Matrice 400',
    routeId: 'route-alpha', missionType: 'pipeline-patrol', status: 'active',
    lat: WAYPOINTS['route-alpha'][0][1], lng: WAYPOINTS['route-alpha'][0][0],
    heading: 85, nominalAltitude: 150, speedMultiplier: 1.0, phaseOffset: 0, startOffset: 0,
    assignedMissionId: 'mission-001',
    telemetry: { battery: 87, altitude: 150, speed: 14.2, heading: 85, signalQuality: 94, motorTemp: 44, gpsAccuracy: 1.2, windSpeed: 3.4, flightTime: 1240, distanceTraveled: 18420 },
  },
  {
    id: 'uav-002', callsign: 'ALPHA-2', model: 'DJI Matrice 400',
    routeId: 'route-alpha', missionType: 'gas-survey', status: 'active',
    lat: WAYPOINTS['route-alpha'][7][1], lng: WAYPOINTS['route-alpha'][7][0],
    heading: 110, nominalAltitude: 80, speedMultiplier: 0.8, phaseOffset: 1.2, startOffset: 7,
    assignedMissionId: 'mission-002',
    telemetry: { battery: 73, altitude: 80, speed: 11.6, heading: 110, signalQuality: 88, motorTemp: 47, gpsAccuracy: 1.4, windSpeed: 3.4, flightTime: 2180, distanceTraveled: 29300 },
  },
  {
    id: 'uav-003', callsign: 'BETA-1', model: 'DJI Matrice 400',
    routeId: 'route-beta', missionType: 'pipeline-patrol', status: 'active',
    lat: WAYPOINTS['route-beta'][0][1], lng: WAYPOINTS['route-beta'][0][0],
    heading: 155, nominalAltitude: 120, speedMultiplier: 1.1, phaseOffset: 2.4, startOffset: 0,
    assignedMissionId: 'mission-003',
    telemetry: { battery: 91, altitude: 120, speed: 15.8, heading: 155, signalQuality: 97, motorTemp: 42, gpsAccuracy: 1.1, windSpeed: 2.8, flightTime: 740, distanceTraveled: 11200 },
  },
  {
    id: 'uav-004', callsign: 'BETA-2', model: 'DJI Matrice 400',
    routeId: 'route-beta', missionType: 'gas-survey', status: 'active',
    lat: WAYPOINTS['route-beta'][3][1], lng: WAYPOINTS['route-beta'][3][0],
    heading: 175, nominalAltitude: 60, speedMultiplier: 0.7, phaseOffset: 0.8, startOffset: 3,
    assignedMissionId: 'mission-004',
    telemetry: { battery: 65, altitude: 60, speed: 9.8, heading: 175, signalQuality: 82, motorTemp: 51, gpsAccuracy: 1.6, windSpeed: 2.8, flightTime: 3240, distanceTraveled: 42100 },
  },
  {
    id: 'uav-005', callsign: 'GAMMA-1', model: 'DJI Matrice 400',
    routeId: 'route-gamma', missionType: 'thermal-inspection', status: 'active',
    lat: WAYPOINTS['route-gamma'][0][1], lng: WAYPOINTS['route-gamma'][0][0],
    heading: 50, nominalAltitude: 50, speedMultiplier: 0.6, phaseOffset: 1.6, startOffset: 0,
    assignedMissionId: 'mission-005',
    telemetry: { battery: 54, altitude: 50, speed: 8.4, heading: 50, signalQuality: 76, motorTemp: 55, gpsAccuracy: 1.8, windSpeed: 1.9, flightTime: 4680, distanceTraveled: 58900 },
  },
  {
    id: 'uav-006', callsign: 'GAMMA-2', model: 'DJI Matrice 400',
    routeId: 'route-gamma', missionType: 'rgb-survey', status: 'standby',
    lat: WAYPOINTS['route-gamma'][3][1], lng: WAYPOINTS['route-gamma'][3][0],
    heading: 220, nominalAltitude: 40, speedMultiplier: 0.65, phaseOffset: 3.0, startOffset: 3,
    assignedMissionId: 'mission-006',
    telemetry: { battery: 100, altitude: 0, speed: 0, heading: 220, signalQuality: 99, motorTemp: 28, gpsAccuracy: 0.8, windSpeed: 1.9, flightTime: 0, distanceTraveled: 0 },
  },
]
