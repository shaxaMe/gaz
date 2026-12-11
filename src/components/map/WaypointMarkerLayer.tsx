import { useEffect, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import { useMissionStore } from '../../store/missionStore'
import type { Waypoint } from '../../store/missionStore'

interface Props { map: maplibregl.Map }

function buildWaypointEl(wp: Waypoint, index: number, total: number): HTMLDivElement {
  const isDestination = index === total - 1
  const el = document.createElement('div')
  el.style.cssText = `
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: grab;
    user-select: none;
  `

  if (isDestination) {
    el.innerHTML = `
      <div style="
        width: 28px; height: 28px; border-radius: 50%;
        background: rgba(239,68,68,0.15);
        border: 2px solid #ef4444;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 0 10px rgba(239,68,68,0.5);
      ">
        <div style="width:8px;height:8px;border-radius:50%;background:#ef4444;"></div>
      </div>
      <div style="
        position: absolute; top: -20px; left: 50%; transform: translateX(-50%);
        background: rgba(6,8,16,0.9); border: 1px solid #ef4444;
        border-radius: 3px; padding: 1px 5px;
        font-size: 9px; font-family: 'JetBrains Mono', monospace;
        color: #ef4444; white-space: nowrap; letter-spacing: 0.04em;
      ">${wp.label}</div>
    `
  } else {
    el.innerHTML = `
      <div style="
        width: 22px; height: 22px; border-radius: 50%;
        background: rgba(59,130,246,0.15);
        border: 1.5px solid #3b82f6;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 0 6px rgba(59,130,246,0.4);
        font-family: 'JetBrains Mono', monospace;
        font-size: 9px; font-weight: 700; color: #3b82f6;
      ">${index + 1}</div>
      <div style="
        position: absolute; top: -18px; left: 50%; transform: translateX(-50%);
        background: rgba(6,8,16,0.9); border: 1px solid #263050;
        border-radius: 3px; padding: 1px 5px;
        font-size: 8px; font-family: 'JetBrains Mono', monospace;
        color: #94a3b8; white-space: nowrap; letter-spacing: 0.04em;
      ">${wp.label}</div>
    `
  }
  return el
}

function buildOriginEl(): HTMLDivElement {
  const el = document.createElement('div')
  el.innerHTML = `
    <div style="
      width: 20px; height: 20px; border-radius: 50%;
      background: rgba(16,185,129,0.15);
      border: 2px solid #10b981;
      display: flex; align-items: center; justify-content: center;
    ">
      <div style="width:6px;height:6px;border-radius:50%;background:#10b981;"></div>
    </div>
    <div style="
      position: absolute; top: -18px; left: 50%; transform: translateX(-50%);
      background: rgba(6,8,16,0.9); border: 1px solid #10b981;
      border-radius: 3px; padding: 1px 5px;
      font-size: 8px; font-family: 'JetBrains Mono', monospace;
      color: #10b981; white-space: nowrap; letter-spacing: 0.04em;
    ">BAZA</div>
  `
  el.style.cssText = `position:relative;display:flex;align-items:center;justify-content:center;`
  return el
}

export function WaypointMarkerLayer({ map }: Props) {
  const waypoints      = useMissionStore((s) => s.waypoints)
  const originPosition = useMissionStore((s) => s.originPosition)
  const phase          = useMissionStore((s) => s.phase)
  const moveWaypoint   = useMissionStore((s) => s.moveWaypoint)

  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map())
  const originRef  = useRef<maplibregl.Marker | null>(null)

  // Update origin marker
  useEffect(() => {
    if (originRef.current) { originRef.current.remove(); originRef.current = null }
    if (!originPosition || phase === 'idle') return
    const el = buildOriginEl()
    originRef.current = new maplibregl.Marker({ element: el, anchor: 'center' })
      .setLngLat(originPosition)
      .addTo(map)
    return () => { originRef.current?.remove(); originRef.current = null }
  }, [map, originPosition, phase]) // eslint-disable-line react-hooks/exhaustive-deps

  // Rebuild waypoint markers when list changes
  useEffect(() => {
    // Remove all existing
    markersRef.current.forEach((m) => m.remove())
    markersRef.current.clear()

    if (phase === 'idle' || phase === 'completed' || phase === 'aborted') return
    if (phase === 'active' || phase === 'returning') return // hide during mission

    waypoints.forEach((wp, index) => {
      const el = buildWaypointEl(wp, index, waypoints.length)

      const marker = new maplibregl.Marker({ element: el, anchor: 'center', draggable: true })
        .setLngLat([wp.lng, wp.lat])
        .addTo(map)

      marker.on('dragend', () => {
        const lngLat = marker.getLngLat()
        moveWaypoint(wp.id, lngLat.lng, lngLat.lat)
      })

      markersRef.current.set(wp.id, marker)
    })

    return () => {
      markersRef.current.forEach((m) => m.remove())
      markersRef.current.clear()
    }
  }, [map, waypoints, phase]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
