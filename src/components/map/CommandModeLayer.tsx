import { useEffect, useRef } from 'react'
import type * as maplibregl from 'maplibre-gl'
import { useMissionStore } from '../../store/missionStore'

interface Props { map: maplibregl.Map }

export function CommandModeLayer({ map }: Props) {
  const phase       = useMissionStore((s) => s.phase)
  const addWaypoint = useMissionStore((s) => s.addWaypoint)
  const addWaypointRef = useRef(addWaypoint)
  addWaypointRef.current = addWaypoint

  const isPlanning = phase === 'planning'

  // Cursor feedback
  useEffect(() => {
    const canvas = map.getCanvas()
    canvas.style.cursor = isPlanning ? 'crosshair' : ''
    return () => { canvas.style.cursor = '' }
  }, [map, isPlanning])

  // Click-to-add waypoint
  useEffect(() => {
    if (!isPlanning) return

    const onClick = (e: maplibregl.MapMouseEvent) => {
      addWaypointRef.current(e.lngLat.lng, e.lngLat.lat)
    }

    map.on('click', onClick)
    return () => { map.off('click', onClick) }
  }, [map, isPlanning])

  return null
}
