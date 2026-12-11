import { useEffect, useRef } from 'react'
import { useUAVStore } from '../store/uavStore'
import { useMissionStore } from '../store/missionStore'
import { useInspectionStore } from '../store/inspectionStore'
import { WAYPOINTS, type RouteId } from '../data/waypoints'
import { isPointInsideGeofence } from '../utils/geo'
import { TASHKENT_OPERATIONAL_BOUNDARY } from '../config/geography'

const SPEED_DEG_PER_MS = 0.0000028

interface Progress {
  waypointIndex: number
  segmentProgress: number
}

export function useUAVSimulation() {
  const uavs = useUAVStore((s) => s.uavs)
  const updatePosition = useUAVStore((s) => s.updateUAVPosition)
  const updateTelemetry = useUAVStore((s) => s.updateUAVTelemetry)
  const progressRef = useRef<Map<string, Progress>>(new Map())
  const lastTimeRef = useRef<number>(0)
  const rafRef = useRef<number>(0)
  const frameCountRef = useRef<number>(0)

  useEffect(() => {
    uavs.forEach((uav) => {
      if (!progressRef.current.has(uav.id)) {
        const route = WAYPOINTS[uav.routeId as RouteId]
        const startIdx = Math.min(uav.startOffset, route.length - 2)
        progressRef.current.set(uav.id, { waypointIndex: startIdx, segmentProgress: 0 })
      }
    })

    function animate(timestamp: number) {
      const deltaMs = lastTimeRef.current ? Math.min(timestamp - lastTimeRef.current, 100) : 16
      lastTimeRef.current = timestamp
      frameCountRef.current++

      const missionState = useMissionStore.getState()
      const missionUAVId = missionState.commandUAVId
      const missionActive = missionState.phase === 'active' || missionState.phase === 'returning'

      uavs.forEach((uav) => {
        if (uav.status !== 'active') return
        // Skip UAV under mission control
        if (missionActive && uav.id === missionUAVId) return
        // Skip UAV under inspection control
        const inspState = useInspectionStore.getState()
        const inspActive = inspState.phase === 'active' || inspState.phase === 'paused'
        if (inspActive && uav.id === inspState.uavId) return
        const route = WAYPOINTS[uav.routeId as RouteId]
        if (!route || route.length < 2) return

        const progress = progressRef.current.get(uav.id)
        if (!progress) return

        const wp0 = route[progress.waypointIndex]
        const nextIdx = (progress.waypointIndex + 1) % route.length
        const wp1 = route[nextIdx]

        const segLng = wp1[0] - wp0[0]
        const segLat = wp1[1] - wp0[1]
        const segLenDeg = Math.sqrt(segLng * segLng + segLat * segLat)
        if (segLenDeg < 0.00001) {
          progress.waypointIndex = nextIdx
          return
        }

        const advancement = (SPEED_DEG_PER_MS * deltaMs * uav.speedMultiplier) / segLenDeg
        progress.segmentProgress += advancement

        if (progress.segmentProgress >= 1.0) {
          progress.segmentProgress -= 1.0
          progress.waypointIndex = (progress.waypointIndex + 1) % (route.length - 1)
        }

        const t = progress.segmentProgress
        const lng = wp0[0] + segLng * t
        const lat = wp0[1] + segLat * t

        if (!isPointInsideGeofence([lng, lat] as [number, number], TASHKENT_OPERATIONAL_BOUNDARY)) {
          progress.waypointIndex = progress.waypointIndex === 0
            ? route.length - 2
            : (progress.waypointIndex - 1 + route.length) % route.length
          progress.segmentProgress = 0
          return
        }

        const heading = ((Math.atan2(segLng, segLat) * 180) / Math.PI + 360) % 360

        updatePosition(uav.id, { lng, lat, heading })

        // Update telemetry every 120 frames (~2s at 60fps)
        if (frameCountRef.current % 120 === 0) {
          const elapsed = timestamp * 0.001
          const battery = Math.max(5, uav.telemetry.battery - 0.008)
          const altVariation = Math.sin(elapsed * 0.001 + uav.phaseOffset) * 15
          const altitude = uav.nominalAltitude + altVariation
          const signalQuality = Math.max(40, Math.min(99, 85 + Math.sin(elapsed * 0.0003 + uav.phaseOffset) * 14))
          updateTelemetry(uav.id, { battery, altitude: Math.round(altitude), signalQuality: Math.round(signalQuality), flightTime: uav.telemetry.flightTime + 2 })
        }
      })

      rafRef.current = requestAnimationFrame(animate)
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
}
