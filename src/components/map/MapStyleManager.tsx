import { useEffect, useRef } from 'react'
import type * as maplibregl from 'maplibre-gl'
import { useMapStore } from '../../store/mapStore'
import { MAP_STYLES } from '../../data/mapStyles'

interface Props { map: maplibregl.Map }

/**
 * Handles base map style switching while preserving camera state and
 * signalling all GeoJSON layer components to re-add their sources/layers
 * after the new style finishes loading.
 *
 * HTML markers (UAVs, incidents, facilities) live in the DOM and survive
 * setStyle() automatically — they don't need re-initialization.
 */
export function MapStyleManager({ map }: Props) {
  const mapStyleId            = useMapStore((s) => s.mapStyleId)
  const incrementStyleVersion = useMapStore((s) => s.incrementStyleVersion)

  const isFirstRender  = useRef(true)
  const pendingHandler = useRef<(() => void) | null>(null)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const config = MAP_STYLES[mapStyleId]

    // Cancel any stale handler from a previous (superseded) style switch
    if (pendingHandler.current) {
      map.off('style.load', pendingHandler.current)
      pendingHandler.current = null
    }

    // Snapshot camera BEFORE setStyle so we can restore it exactly
    const center  = map.getCenter()
    const zoom    = map.getZoom()
    const bearing = map.getBearing()
    const pitch   = map.getPitch()

    const handler = () => {
      pendingHandler.current = null
      map.jumpTo({ center, zoom, bearing, pitch })
      map.getCanvas().style.filter = `brightness(${config.brightness})`
      // Keep styleVersion for components that still use it
      incrementStyleVersion()
    }

    pendingHandler.current = handler

    // CRITICAL: register BEFORE setStyle so the event cannot fire before our
    // handler is attached. For inline style objects (satellite), MapLibre may
    // fire style.load in the same tick as setStyle().
    map.once('style.load', handler)
    map.setStyle(config.style as maplibregl.StyleSpecification | string)

    return () => {
      if (pendingHandler.current) {
        map.off('style.load', pendingHandler.current)
        pendingHandler.current = null
      }
    }
  }, [mapStyleId]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}
