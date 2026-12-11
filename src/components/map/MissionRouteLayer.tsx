import { useEffect, useRef } from 'react'
import type * as maplibregl from 'maplibre-gl'
import type { GeoJSONSource } from 'maplibre-gl'
import type { FeatureCollection } from 'geojson'
import { useMissionStore } from '../../store/missionStore'

interface Props { map: maplibregl.Map }

const PLANNED_SOURCE   = 'mission-planned-src'
const COMPLETED_SOURCE = 'mission-completed-src'

function emptyFC(): FeatureCollection {
  return { type: 'FeatureCollection', features: [] }
}

function lineFeature(coords: [number, number][]): FeatureCollection {
  if (coords.length < 2) return emptyFC()
  return {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'LineString', coordinates: coords }, properties: {} }],
  }
}

function addMissionLayers(map: maplibregl.Map) {
  // Always start clean
  ;['mission-route-completed', 'mission-route-completed-glow', 'mission-route-planned'].forEach((id) => {
    if (map.getLayer(id)) map.removeLayer(id)
  })
  ;[PLANNED_SOURCE, COMPLETED_SOURCE].forEach((id) => {
    if (map.getSource(id)) map.removeSource(id)
  })

  map.addSource(PLANNED_SOURCE,   { type: 'geojson', data: emptyFC() })
  map.addSource(COMPLETED_SOURCE, { type: 'geojson', data: emptyFC() })

  map.addLayer({
    id: 'mission-route-planned',
    type: 'line',
    source: PLANNED_SOURCE,
    layout: { 'line-join': 'round', 'line-cap': 'round' },
    paint: { 'line-color': '#3b82f6', 'line-width': 2, 'line-dasharray': [4, 3], 'line-opacity': 0.85 },
  })
  map.addLayer({
    id: 'mission-route-completed-glow',
    type: 'line',
    source: COMPLETED_SOURCE,
    layout: { 'line-join': 'round', 'line-cap': 'round' },
    paint: { 'line-color': '#06b6d4', 'line-width': 6, 'line-opacity': 0.25, 'line-blur': 4 },
  })
  map.addLayer({
    id: 'mission-route-completed',
    type: 'line',
    source: COMPLETED_SOURCE,
    layout: { 'line-join': 'round', 'line-cap': 'round' },
    paint: { 'line-color': '#06b6d4', 'line-width': 2.5, 'line-opacity': 0.95 },
  })
}

function removeMissionLayers(map: maplibregl.Map) {
  ;['mission-route-completed', 'mission-route-completed-glow', 'mission-route-planned'].forEach((id) => {
    if (map.getLayer(id)) map.removeLayer(id)
  })
  ;[PLANNED_SOURCE, COMPLETED_SOURCE].forEach((id) => {
    if (map.getSource(id)) map.removeSource(id)
  })
}

export function MissionRouteLayer({ map }: Props) {
  const fullRoute      = useMissionStore((s) => s.fullRoute)
  const completedRoute = useMissionStore((s) => s.completedRoute)
  const phase          = useMissionStore((s) => s.phase)

  // Refs for access inside the style.load callback
  const fullRouteRef      = useRef(fullRoute)
  const completedRouteRef = useRef(completedRoute)
  const phaseRef          = useRef(phase)
  fullRouteRef.current      = fullRoute
  completedRouteRef.current = completedRoute
  phaseRef.current          = phase

  // Setup layers on mount + directly after every style switch
  useEffect(() => {
    const reinit = () => {
      addMissionLayers(map)
      // Restore current route data immediately after reinit
      const ph = phaseRef.current
      const visible = ph !== 'idle' && ph !== 'completed' && ph !== 'aborted'
      const plannedSrc = map.getSource(PLANNED_SOURCE) as GeoJSONSource
      const completedSrc = map.getSource(COMPLETED_SOURCE) as GeoJSONSource
      plannedSrc.setData(visible ? lineFeature(fullRouteRef.current) : emptyFC())
      completedSrc.setData(completedRouteRef.current.length >= 2 ? lineFeature(completedRouteRef.current) : emptyFC())
    }

    reinit()
    map.on('style.load', reinit)

    return () => {
      map.off('style.load', reinit)
      removeMissionLayers(map)
    }
  }, [map]) // eslint-disable-line react-hooks/exhaustive-deps

  // Update planned route data when mission state changes
  useEffect(() => {
    const src = map.getSource(PLANNED_SOURCE) as GeoJSONSource | undefined
    if (!src) return
    const visible = phase !== 'idle' && phase !== 'completed' && phase !== 'aborted'
    src.setData(visible ? lineFeature(fullRoute) : emptyFC())
  }, [fullRoute, phase]) // eslint-disable-line react-hooks/exhaustive-deps

  // Update completed route data when it changes
  useEffect(() => {
    const src = map.getSource(COMPLETED_SOURCE) as GeoJSONSource | undefined
    if (!src) return
    src.setData(completedRoute.length >= 2 ? lineFeature(completedRoute) : emptyFC())
  }, [completedRoute]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
