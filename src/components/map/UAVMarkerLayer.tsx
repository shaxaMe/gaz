import { useEffect, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import { useUAVStore } from '../../store/uavStore'
import { useUIStore } from '../../store/uiStore'
import { useMapStore } from '../../store/mapStore'
import { useMissionStore } from '../../store/missionStore'
import type { UAV } from '../../types/uav'
import { createUAVIconHTML, UAV_STATUS_COLOR } from './icons/UAVIcon'

interface Props { map: maplibregl.Map }

function getMarkerSize(zoom: number): number {
  if (zoom < 10) return 20
  if (zoom < 11.5) return 26
  if (zoom < 13) return 34
  return 40
}
function shouldShowLabel(zoom: number): boolean { return zoom >= 11 }

function buildMarkerHTML(uav: UAV, size: number, showLabel: boolean, selected: boolean): string {
  const color = UAV_STATUS_COLOR[uav.status] ?? '#3b82f6'
  const icon = createUAVIconHTML(size, color, selected, uav.status)
  const labelOffset = -(size * 0.6 + 2)
  const label = showLabel ? `<div style="
    position:absolute;top:${labelOffset}px;left:50%;transform:translateX(-50%);
    background:rgba(6,8,16,0.88);border:1px solid ${selected ? color : '#263050'};
    border-radius:3px;padding:1px 5px;font-size:${size < 28 ? 8 : 9}px;
    font-family:'JetBrains Mono',monospace;color:${selected ? color : '#94a3b8'};
    white-space:nowrap;pointer-events:none;letter-spacing:0.04em;
    ${selected ? `box-shadow:0 0 5px ${color}44;font-weight:600;` : ''}
  ">${uav.callsign}</div>` : ''
  return icon + label
}

export function UAVMarkerLayer({ map }: Props) {
  const uavs = useUAVStore((s) => s.uavs)
  const openPanel = useUIStore((s) => s.openPanel)
  const selectedUAVId = useUIStore((s) => s.selectedUAVId)
  const showUAVs = useMapStore((s) => s.showUAVs)
  const commandUAVId = useMissionStore((s) => s.commandUAVId)
  const missionPhase = useMissionStore((s) => s.phase)

  const commandMode = missionPhase !== 'idle'

  const markersRef = useRef<Map<string, { marker: maplibregl.Marker; el: HTMLDivElement }>>(new Map())
  const zoomRef = useRef<number>(map.getZoom())
  const uavsRef = useRef(uavs)
  const selectedRef = useRef(selectedUAVId)
  const showRef = useRef(showUAVs)
  const commandUAVIdRef = useRef(commandUAVId)
  const commandModeRef = useRef(commandMode)
  uavsRef.current = uavs
  selectedRef.current = selectedUAVId
  showRef.current = showUAVs
  commandUAVIdRef.current = commandUAVId
  commandModeRef.current = commandMode

  // Effect 1: Create / destroy markers
  useEffect(() => {
    markersRef.current.forEach(({ marker }) => marker.remove())
    markersRef.current.clear()
    if (!showUAVs) return

    const zoom = zoomRef.current
    const size = getMarkerSize(zoom)
    const showLbl = shouldShowLabel(zoom)

    uavs.forEach((uav) => {
      if (uav.status === 'offline') return
      const selected = uav.id === selectedUAVId
      const el = document.createElement('div')
      el.style.cssText = `position:relative;display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;cursor:pointer;`
      el.innerHTML = buildMarkerHTML(uav, size, showLbl, selected)

      el.addEventListener('click', () => {
        openPanel('uav', uav.id)
        const target = uavsRef.current.find((u) => u.id === uav.id)
        if (target) map.flyTo({ center: [target.lng, target.lat], zoom: Math.max(map.getZoom(), 14), speed: 1.8, curve: 1.2 })
      })

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat([uav.lng, uav.lat])
        .addTo(map)
      markersRef.current.set(uav.id, { marker, el })
    })

    return () => {
      markersRef.current.forEach(({ marker }) => marker.remove())
      markersRef.current.clear()
    }
  }, [map, showUAVs]) // eslint-disable-line react-hooks/exhaustive-deps

  // Effect 2: Per-frame position + SVG rotation (no innerHTML)
  useEffect(() => {
    if (!showUAVs) return
    uavs.forEach((uav) => {
      const entry = markersRef.current.get(uav.id)
      if (!entry) return
      entry.marker.setLngLat([uav.lng, uav.lat])
      const svg = entry.el.querySelector('svg')
      if (svg) svg.style.transform = `rotate(${uav.heading}deg)`
      // Dim markers that are not the command UAV in command mode
      const isDimmed = commandModeRef.current && uav.id !== commandUAVIdRef.current
      entry.el.style.opacity = isDimmed ? '0.3' : '1'
    })
  }, [uavs, showUAVs])

  // Effect 3: Zoom → rebuild marker sizes (event listener, stable reference)
  useEffect(() => {
    const onZoom = () => {
      const zoom = map.getZoom()
      zoomRef.current = zoom
      if (!showRef.current) return
      const size = getMarkerSize(zoom)
      const showLbl = shouldShowLabel(zoom)
      const freshUAVs = useUAVStore.getState().uavs
      markersRef.current.forEach((entry, id) => {
        const uav = freshUAVs.find((u) => u.id === id)
        if (!uav) return
        const selected = selectedRef.current === id
        entry.el.style.width = `${size}px`
        entry.el.style.height = `${size}px`
        entry.el.innerHTML = buildMarkerHTML(uav, size, showLbl, selected)
        const svg = entry.el.querySelector('svg')
        if (svg) svg.style.transform = `rotate(${uav.heading}deg)`
        const isDimmed = commandModeRef.current && id !== commandUAVIdRef.current
        entry.el.style.opacity = isDimmed ? '0.3' : '1'
        // After changing element dimensions, force MapLibre to recalculate the
        // anchor offset immediately (Marker._update reads offsetWidth/Height).
        // Without this, MapLibre may use the stale size for one frame because
        // its own zoom handler fires before ours, producing visible drift.
        entry.marker.setLngLat(entry.marker.getLngLat())
      })
    }
    map.on('zoom', onZoom)
    return () => { map.off('zoom', onZoom) }
  }, [map])

  // Effect 4: Selection change → rebuild visuals + flyTo
  useEffect(() => {
    if (!showRef.current) return
    const zoom = zoomRef.current
    const size = getMarkerSize(zoom)
    const showLbl = shouldShowLabel(zoom)
    markersRef.current.forEach((entry, id) => {
      const uav = uavsRef.current.find((u) => u.id === id)
      if (!uav) return
      const selected = id === selectedUAVId
      entry.el.innerHTML = buildMarkerHTML(uav, size, showLbl, selected)
      const svg = entry.el.querySelector('svg')
      if (svg) svg.style.transform = `rotate(${uav.heading}deg)`
      const isDimmed = commandModeRef.current && id !== commandUAVIdRef.current
      entry.el.style.opacity = isDimmed ? '0.3' : '1'
      // Re-anchor after innerHTML rebuild (size unchanged but selection ring changes SVG overflow)
      entry.marker.setLngLat(entry.marker.getLngLat())
    })
    if (selectedUAVId) {
      const uav = uavsRef.current.find((u) => u.id === selectedUAVId)
      if (uav && map.getZoom() < 13) {
        map.flyTo({ center: [uav.lng, uav.lat], zoom: 14, speed: 1.8, curve: 1.2 })
      }
    }
  }, [selectedUAVId]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
