import { useEffect, useRef } from 'react'
import type * as maplibregl from 'maplibre-gl'
import type { GeoJSONSource } from 'maplibre-gl'
import type { FeatureCollection, Feature } from 'geojson'
import { useInspectionStore } from '../../store/inspectionStore'
import { useMapStore } from '../../store/mapStore'
import { PIPELINES } from '../../data/pipelines'

interface Props { map: maplibregl.Map }

const SRC_UNINS = 'insp-unins-src'
const SRC_INS   = 'insp-ins-src'
const SRC_CUR   = 'insp-cur-src'
const SRC_ANOM  = 'insp-anom-src'

const ALL_LAYERS  = ['insp-anom', 'insp-cur', 'insp-ins-glow', 'insp-ins', 'insp-unins'] as const
const ALL_SOURCES = [SRC_UNINS, SRC_INS, SRC_CUR, SRC_ANOM] as const

function emptyFC(): FeatureCollection {
  return { type: 'FeatureCollection', features: [] }
}

function lineFC(coords: [number, number][]): FeatureCollection {
  if (coords.length < 2) return emptyFC()
  return {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'LineString', coordinates: coords }, properties: {} }],
  }
}

function addInspectionLayers(map: maplibregl.Map) {
  // Always start clean
  ALL_LAYERS.forEach((id) => { if (map.getLayer(id)) map.removeLayer(id) })
  ALL_SOURCES.forEach((id) => { if (map.getSource(id)) map.removeSource(id) })

  map.addSource(SRC_UNINS, { type: 'geojson', data: emptyFC() })
  map.addSource(SRC_INS,   { type: 'geojson', data: emptyFC() })
  map.addSource(SRC_CUR,   { type: 'geojson', data: emptyFC() })
  map.addSource(SRC_ANOM,  { type: 'geojson', data: emptyFC() })

  map.addLayer({
    id: 'insp-unins', type: 'line', source: SRC_UNINS,
    layout: { 'line-join': 'round', 'line-cap': 'round', visibility: 'none' },
    paint: { 'line-color': '#334155', 'line-width': 4, 'line-opacity': 0.85 },
  })
  map.addLayer({
    id: 'insp-ins', type: 'line', source: SRC_INS,
    layout: { 'line-join': 'round', 'line-cap': 'round', visibility: 'none' },
    paint: { 'line-color': '#22c55e', 'line-width': 4, 'line-opacity': 0.95 },
  })
  map.addLayer({
    id: 'insp-ins-glow', type: 'line', source: SRC_INS,
    layout: { 'line-join': 'round', 'line-cap': 'round', visibility: 'none' },
    paint: { 'line-color': '#22c55e', 'line-width': 10, 'line-opacity': 0.12, 'line-blur': 4 },
  })
  map.addLayer({
    id: 'insp-cur', type: 'line', source: SRC_CUR,
    layout: { 'line-join': 'round', 'line-cap': 'round', visibility: 'none' },
    paint: { 'line-color': '#06b6d4', 'line-width': 5, 'line-opacity': 0.98 },
  })
  map.addLayer({
    id: 'insp-anom', type: 'line', source: SRC_ANOM,
    layout: { 'line-join': 'round', 'line-cap': 'round', visibility: 'none' },
    paint: {
      'line-color': ['match', ['get', 'severity'], 'critical', '#ef4444', '#f59e0b'],
      'line-width': 5,
      'line-opacity': 0.95,
    },
  })
}

function removeInspectionLayers(map: maplibregl.Map) {
  ALL_LAYERS.forEach((id) => { if (map.getLayer(id)) map.removeLayer(id) })
  ALL_SOURCES.forEach((id) => { if (map.getSource(id)) map.removeSource(id) })
}

export function InspectionProgressLayer({ map }: Props) {
  const phase          = useInspectionStore((s) => s.phase)
  const pipelineId     = useInspectionStore((s) => s.pipelineId)
  const currentSegIdx  = useInspectionStore((s) => s.currentSegIdx)
  const segProgress    = useInspectionStore((s) => s.segProgress)
  const segmentStates  = useInspectionStore((s) => s.segmentStates)
  const showInspectionProgress = useMapStore((s) => s.showInspectionProgress)

  // Refs for access inside style.load callback
  const phaseRef         = useRef(phase)
  const pipelineIdRef    = useRef(pipelineId)
  const currentSegIdxRef = useRef(currentSegIdx)
  const segProgressRef   = useRef(segProgress)
  const segmentStatesRef = useRef(segmentStates)
  const showRef          = useRef(showInspectionProgress)
  phaseRef.current         = phase
  pipelineIdRef.current    = pipelineId
  currentSegIdxRef.current = currentSegIdx
  segProgressRef.current   = segProgress
  segmentStatesRef.current = segmentStates
  showRef.current          = showInspectionProgress

  // Setup layers on mount + directly after every style switch
  useEffect(() => {
    addInspectionLayers(map)

    const onStyleLoad = () => addInspectionLayers(map)
    map.on('style.load', onStyleLoad)

    return () => {
      map.off('style.load', onStyleLoad)
      removeInspectionLayers(map)
    }
  }, [map]) // eslint-disable-line react-hooks/exhaustive-deps

  // Update layer data and visibility whenever inspection state changes
  useEffect(() => {
    if (!map.getSource(SRC_UNINS)) return

    const isActive = phase === 'active' || phase === 'paused' || phase === 'completed'
    const vis = (isActive && showInspectionProgress) ? 'visible' : 'none'

    ALL_LAYERS.forEach((id) => { if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', vis) })

    if (!isActive || !pipelineId) {
      ALL_SOURCES.forEach((id) => {
        (map.getSource(id) as GeoJSONSource | undefined)?.setData(emptyFC())
      })
      return
    }

    const pipeline = PIPELINES.find((p) => p.id === pipelineId)
    if (!pipeline) return
    const route = pipeline.coordinates as [number, number][]
    const totalSegs = route.length - 1
    if (totalSegs < 1) return

    const clampedIdx = Math.min(currentSegIdx, totalSegs - 1)
    const unins: [number, number][] = route.slice(clampedIdx) as [number, number][]
    const ins: [number, number][] = currentSegIdx > 0 ? (route.slice(0, clampedIdx + 1) as [number, number][]) : []

    const p0 = route[clampedIdx] as [number, number]
    const p1 = route[Math.min(clampedIdx + 1, route.length - 1)] as [number, number]
    const curLng = p0[0] + (p1[0] - p0[0]) * segProgress
    const curLat = p0[1] + (p1[1] - p0[1]) * segProgress
    const cur: [number, number][] = [p0, [curLng, curLat]]

    const anomFeatures: Feature[] = []
    Object.entries(segmentStates).forEach(([idxStr, state]) => {
      if (state !== 'warning' && state !== 'critical') return
      const i = Number(idxStr)
      if (i >= totalSegs) return
      anomFeatures.push({
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: [route[i], route[i + 1]] },
        properties: { severity: state },
      })
    })

    ;(map.getSource(SRC_UNINS) as GeoJSONSource).setData(lineFC(unins))
    ;(map.getSource(SRC_INS)   as GeoJSONSource).setData(lineFC(ins))
    ;(map.getSource(SRC_CUR)   as GeoJSONSource).setData(lineFC(cur))
    ;(map.getSource(SRC_ANOM)  as GeoJSONSource).setData({ type: 'FeatureCollection', features: anomFeatures })
  }, [map, phase, pipelineId, currentSegIdx, segProgress, segmentStates, showInspectionProgress]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
