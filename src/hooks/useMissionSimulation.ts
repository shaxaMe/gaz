import { useEffect, useRef } from 'react'
import { useMissionStore } from '../store/missionStore'
import { useUAVStore } from '../store/uavStore'
import { useMapStore } from '../store/mapStore'

// deg per millisecond at targetSpeed (m/s), 1 deg ≈ 111_320 m at equator
function degPerMs(speedMs: number): number {
  return speedMs / 111_320 / 1000
}

export function useMissionSimulation() {
  const rafRef      = useRef<number>(0)
  const lastTimeRef = useRef<number>(0)

  // Segment tracking within fullRoute
  const segIdxRef  = useRef<number>(0)
  const segProgRef = useRef<number>(0)

  useEffect(() => {
    function animate(timestamp: number) {
      rafRef.current = requestAnimationFrame(animate)

      const store = useMissionStore.getState()
      const { phase, fullRoute, completedRoute, commandUAVId, targetSpeed, followMode } = store
      if (phase !== 'active' || !commandUAVId || fullRoute.length < 2) {
        lastTimeRef.current = 0
        return
      }

      const deltaMs = lastTimeRef.current
        ? Math.min(timestamp - lastTimeRef.current, 100)
        : 16
      lastTimeRef.current = timestamp

      const spd = degPerMs(targetSpeed)

      let idx  = segIdxRef.current
      let prog = segProgRef.current

      // Clamp idx to valid range
      if (idx >= fullRoute.length - 1) {
        store.completeMission()
        segIdxRef.current  = 0
        segProgRef.current = 0
        return
      }

      const wp0 = fullRoute[idx]
      const wp1 = fullRoute[idx + 1]
      const dLng = wp1[0] - wp0[0]
      const dLat = wp1[1] - wp0[1]
      const segLen = Math.sqrt(dLng * dLng + dLat * dLat)

      if (segLen < 0.00001) {
        segIdxRef.current = idx + 1
        segProgRef.current = 0
        return
      }

      prog += (spd * deltaMs) / segLen
      if (prog >= 1.0) {
        prog -= 1.0
        idx  += 1
        segIdxRef.current = idx
        if (idx >= fullRoute.length - 1) {
          // Arrived at final waypoint
          const last = fullRoute[fullRoute.length - 1]
          useUAVStore.getState().updateUAVPosition(commandUAVId, {
            lng: last[0], lat: last[1], heading: 0,
          })
          store.completeMission()
          segIdxRef.current  = 0
          segProgRef.current = 0
          return
        }
      }
      segProgRef.current = prog

      const p0 = fullRoute[idx]
      const p1 = fullRoute[idx + 1]
      const lng = p0[0] + (p1[0] - p0[0]) * prog
      const lat = p0[1] + (p1[1] - p0[1]) * prog

      const dxLng = p1[0] - p0[0]
      const dxLat = p1[1] - p0[1]
      const heading = ((Math.atan2(dxLng, dxLat) * 180) / Math.PI + 360) % 360

      useUAVStore.getState().updateUAVPosition(commandUAVId, { lng, lat, heading })

      // Progress 0–1
      const totalSegs = fullRoute.length - 1
      const progress = (idx + prog) / totalSegs
      store.setMissionProgress(progress)

      // Grow completed route
      const updated: [number, number][] = [...completedRoute]
      if (updated.length === 0 && fullRoute[0]) updated.push(fullRoute[0])
      updated.push([lng, lat])
      store.setCompletedRoute(updated)

      // Follow mode: smooth camera pan
      if (followMode) {
        const mapInstance = useMapStore.getState().mapInstance
        if (mapInstance) {
          mapInstance.easeTo({ center: [lng, lat], duration: 100 })
        }
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => { cancelAnimationFrame(rafRef.current) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Reset segment tracking when a new mission starts
  useEffect(() => {
    return useMissionStore.subscribe((s) => {
      if (s.phase === 'active' && segIdxRef.current === 0 && segProgRef.current === 0) {
        // fresh start — already reset
      }
      if (s.phase === 'planning' || s.phase === 'idle') {
        segIdxRef.current  = 0
        segProgRef.current = 0
        lastTimeRef.current = 0
      }
    })
  }, [])
}
