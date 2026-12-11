import { useEffect } from 'react'
import * as maplibregl from 'maplibre-gl'
import { TASHKENT_OPERATIONAL_BOUNDARY } from '../../config/geography'

interface Props { map: maplibregl.Map }

const SRC  = 'geofence-source'
const FILL = 'geofence-fill'
const LINE = 'geofence-line'

function addGeofenceLayers(map: maplibregl.Map) {
  // Always start clean so a stale source from the previous style never blocks us
  if (map.getLayer(LINE)) map.removeLayer(LINE)
  if (map.getLayer(FILL)) map.removeLayer(FILL)
  if (map.getSource(SRC))  map.removeSource(SRC)

  map.addSource(SRC, {
    type: 'geojson',
    data: TASHKENT_OPERATIONAL_BOUNDARY as maplibregl.GeoJSONSourceSpecification['data'],
  })

  map.addLayer({
    id: FILL, type: 'fill', source: SRC,
    paint: { 'fill-color': '#3b82f6', 'fill-opacity': 0.04 },
  })

  map.addLayer({
    id: LINE, type: 'line', source: SRC,
    paint: {
      'line-color': '#3b82f6',
      'line-opacity': 0.28,
      'line-width': 1.5,
      'line-dasharray': [5, 7],
    },
  })
}

function removeGeofenceLayers(map: maplibregl.Map) {
  if (map.getLayer(LINE)) map.removeLayer(LINE)
  if (map.getLayer(FILL)) map.removeLayer(FILL)
  if (map.getSource(SRC))  map.removeSource(SRC)
}

export function GeofenceLayer({ map }: Props) {
  useEffect(() => {
    addGeofenceLayers(map)

    // Re-add after every base-map style switch (registered at mount, not at switch time)
    const onStyleLoad = () => addGeofenceLayers(map)
    map.on('style.load', onStyleLoad)

    return () => {
      map.off('style.load', onStyleLoad)
      removeGeofenceLayers(map)
    }
  }, [map]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
