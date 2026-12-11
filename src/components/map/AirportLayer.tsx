import { useEffect, useRef } from 'react'
import type * as maplibregl from 'maplibre-gl'
import { Marker } from 'maplibre-gl'
import { AIRPORTS } from '../../data/airports'
import { useMapStore } from '../../store/mapStore'
import { useUIStore } from '../../store/uiStore'

interface Props { map: maplibregl.Map }

const ZONE_SOURCE  = 'airport-zones-src'
const ZONE_FILL    = 'airport-zone-fill'
const ZONE_OUTLINE = 'airport-zone-outline'

function buildAirportIconHTML(type: string, verified: boolean): string {
  const color = type === 'international'
    ? '#3b82f6'
    : type === 'military_aerodrome'
    ? '#ef4444'
    : '#f59e0b'

  const badge = verified
    ? `<div style="position:absolute;top:-3px;right:-3px;width:7px;height:7px;border-radius:50%;background:#22c55e;border:1px solid #0d1120;"></div>`
    : ''

  return `
    <div style="position:relative;cursor:pointer;">
      <div style="
        width:28px;height:28px;border-radius:50%;
        background:${color}22;
        border:1.5px solid ${color};
        display:flex;align-items:center;justify-content:center;
        box-shadow:0 0 8px ${color}44;
      ">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="${color}"/>
        </svg>
      </div>
      ${badge}
    </div>
  `
}

function addZoneLayers(map: maplibregl.Map, showAirportZones: boolean) {
  // Start clean — avoids stale-source guard issue in MapLibre 6.x
  if (map.getLayer(ZONE_OUTLINE)) map.removeLayer(ZONE_OUTLINE)
  if (map.getLayer(ZONE_FILL))    map.removeLayer(ZONE_FILL)
  if (map.getSource(ZONE_SOURCE)) map.removeSource(ZONE_SOURCE)

  const features = AIRPORTS.map((apt) => ({
    type: 'Feature' as const,
    properties: { id: apt.id, type: apt.type },
    geometry: { type: 'Polygon' as const, coordinates: [apt.polygon] },
  }))

  map.addSource(ZONE_SOURCE, {
    type: 'geojson',
    data: { type: 'FeatureCollection', features },
  })

  map.addLayer({
    id: ZONE_FILL,
    type: 'fill',
    source: ZONE_SOURCE,
    layout: { visibility: showAirportZones ? 'visible' : 'none' },
    paint: {
      'fill-color': ['match', ['get', 'type'], 'international', '#3b82f6', 'military_aerodrome', '#ef4444', '#f59e0b'],
      'fill-opacity': 0.08,
    },
  })

  map.addLayer({
    id: ZONE_OUTLINE,
    type: 'line',
    source: ZONE_SOURCE,
    layout: { visibility: showAirportZones ? 'visible' : 'none' },
    paint: {
      'line-color': ['match', ['get', 'type'], 'international', '#3b82f6', 'military_aerodrome', '#ef4444', '#f59e0b'],
      'line-width': 1.5,
      'line-opacity': 0.55,
      'line-dasharray': [5, 3],
    },
  })
}

function removeZoneLayers(map: maplibregl.Map) {
  if (map.getLayer(ZONE_OUTLINE)) map.removeLayer(ZONE_OUTLINE)
  if (map.getLayer(ZONE_FILL))    map.removeLayer(ZONE_FILL)
  if (map.getSource(ZONE_SOURCE)) map.removeSource(ZONE_SOURCE)
}

export function AirportLayer({ map }: Props) {
  const showAirports     = useMapStore((s) => s.showAirports)
  const showAirportZones = useMapStore((s) => s.showAirportZones)
  const openPanel        = useUIStore((s) => s.openPanel)

  const showAirportZonesRef = useRef(showAirportZones)
  showAirportZonesRef.current = showAirportZones

  const markersRef = useRef<Map<string, Marker>>(new Map())

  // ── GeoJSON zone polygons — re-added directly on each style.load ──────────
  useEffect(() => {
    addZoneLayers(map, showAirportZonesRef.current)

    const onStyleLoad = () => addZoneLayers(map, showAirportZonesRef.current)
    map.on('style.load', onStyleLoad)

    return () => {
      map.off('style.load', onStyleLoad)
      removeZoneLayers(map)
    }
  }, [map]) // eslint-disable-line react-hooks/exhaustive-deps

  // Sync zone visibility when the toggle changes
  useEffect(() => {
    if (!map.getLayer(ZONE_FILL)) return
    const v = showAirportZones ? 'visible' : 'none'
    map.setLayoutProperty(ZONE_FILL,    'visibility', v)
    map.setLayoutProperty(ZONE_OUTLINE, 'visibility', v)
  }, [map, showAirportZones])

  // ── HTML markers (survive setStyle natively, no style.load handling needed) ─
  useEffect(() => {
    markersRef.current.forEach((m) => m.remove())
    markersRef.current.clear()

    if (!showAirports) return

    AIRPORTS.forEach((apt) => {
      const el = document.createElement('div')
      el.innerHTML = buildAirportIconHTML(apt.type, apt.verificationStatus === 'verified')
      el.style.cssText = 'position:relative;'
      el.addEventListener('click', (e) => {
        e.stopPropagation()
        openPanel('airport', apt.id)
      })

      const marker = new Marker({ element: el, anchor: 'center' })
        .setLngLat([apt.lng, apt.lat])
        .addTo(map)

      markersRef.current.set(apt.id, marker)
    })

    return () => {
      markersRef.current.forEach((m) => m.remove())
      markersRef.current.clear()
    }
  }, [map, showAirports, openPanel]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
