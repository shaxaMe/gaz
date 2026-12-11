import { useEffect, useRef } from 'react'
import type * as maplibregl from 'maplibre-gl'
import { PIPELINES } from '../../data/pipelines'
import { useMapStore } from '../../store/mapStore'

interface Props { map: maplibregl.Map }

const PIPELINE_LAYERS  = ['pipeline-glow', 'pipeline-line'] as const
const CORRIDOR_LAYERS  = ['corridor-outline', 'corridor-fill'] as const
const ALL_LAYERS       = [...PIPELINE_LAYERS, ...CORRIDOR_LAYERS]
const ALL_SOURCES      = ['pipelines', 'pipeline-corridors'] as const

function addPipelineLayers(
  map: maplibregl.Map,
  showPipelines: boolean,
  showCorridors: boolean,
) {
  // Always start clean — stale source objects from previous style must not block us
  ALL_LAYERS.forEach((id) => { if (map.getLayer(id)) map.removeLayer(id) })
  ALL_SOURCES.forEach((id) => { if (map.getSource(id)) map.removeSource(id) })

  const pipelineFeatures = PIPELINES.map((pl) => ({
    type: 'Feature' as const,
    properties: { id: pl.id, name: pl.name, status: pl.status, operator: pl.operator },
    geometry: { type: 'LineString' as const, coordinates: pl.coordinates },
  }))

  const corridorFeatures = PIPELINES.flatMap((pl) =>
    pl.corridorCoordinates.map((ring, i) => ({
      type: 'Feature' as const,
      properties: { id: `${pl.id}-corridor-${i}`, pipelineId: pl.id },
      geometry: { type: 'Polygon' as const, coordinates: [ring] },
    }))
  )

  map.addSource('pipelines', {
    type: 'geojson',
    data: { type: 'FeatureCollection', features: pipelineFeatures },
  })
  map.addSource('pipeline-corridors', {
    type: 'geojson',
    data: { type: 'FeatureCollection', features: corridorFeatures },
  })

  map.addLayer({
    id: 'corridor-fill',
    type: 'fill',
    source: 'pipeline-corridors',
    layout: { visibility: showCorridors ? 'visible' : 'none' },
    paint: { 'fill-color': '#3b82f6', 'fill-opacity': 0.07 },
  })
  map.addLayer({
    id: 'corridor-outline',
    type: 'line',
    source: 'pipeline-corridors',
    layout: { visibility: showCorridors ? 'visible' : 'none' },
    paint: { 'line-color': '#3b82f6', 'line-opacity': 0.25, 'line-width': 1, 'line-dasharray': [4, 4] },
  })
  map.addLayer({
    id: 'pipeline-line',
    type: 'line',
    source: 'pipelines',
    layout: { visibility: showPipelines ? 'visible' : 'none' },
    paint: {
      'line-color': ['match', ['get', 'status'], 'operational', '#22c55e', 'warning', '#f59e0b', 'critical', '#ef4444', '#94a3b8'],
      'line-width': 3,
      'line-opacity': 0.9,
    },
  })
  map.addLayer({
    id: 'pipeline-glow',
    type: 'line',
    source: 'pipelines',
    layout: { visibility: showPipelines ? 'visible' : 'none' },
    paint: {
      'line-color': ['match', ['get', 'status'], 'operational', '#22c55e', 'warning', '#f59e0b', 'critical', '#ef4444', '#94a3b8'],
      'line-width': 8,
      'line-opacity': 0.12,
      'line-blur': 4,
    },
  })
}

function removePipelineLayers(map: maplibregl.Map) {
  ALL_LAYERS.forEach((id) => { if (map.getLayer(id)) map.removeLayer(id) })
  ALL_SOURCES.forEach((id) => { if (map.getSource(id)) map.removeSource(id) })
}

export function PipelineLayer({ map }: Props) {
  const showPipelines = useMapStore((s) => s.showPipelines)
  const showCorridors = useMapStore((s) => s.showCorridors)

  // Refs so the style.load callback always reads current visibility state
  const showPipelinesRef = useRef(showPipelines)
  const showCorridorsRef = useRef(showCorridors)
  showPipelinesRef.current = showPipelines
  showCorridorsRef.current = showCorridors

  // Setup layers on mount + directly after every style switch
  useEffect(() => {
    addPipelineLayers(map, showPipelinesRef.current, showCorridorsRef.current)

    const onStyleLoad = () =>
      addPipelineLayers(map, showPipelinesRef.current, showCorridorsRef.current)
    map.on('style.load', onStyleLoad)

    return () => {
      map.off('style.load', onStyleLoad)
      removePipelineLayers(map)
    }
  }, [map]) // eslint-disable-line react-hooks/exhaustive-deps

  // Sync pipeline visibility whenever the toggle changes
  useEffect(() => {
    if (!map.getLayer('pipeline-line')) return
    const v = showPipelines ? 'visible' : 'none'
    map.setLayoutProperty('pipeline-line', 'visibility', v)
    map.setLayoutProperty('pipeline-glow',  'visibility', v)
  }, [map, showPipelines])

  // Sync corridor visibility whenever the toggle changes
  useEffect(() => {
    if (!map.getLayer('corridor-fill')) return
    const v = showCorridors ? 'visible' : 'none'
    map.setLayoutProperty('corridor-fill',    'visibility', v)
    map.setLayoutProperty('corridor-outline', 'visibility', v)
  }, [map, showCorridors])

  return null
}
