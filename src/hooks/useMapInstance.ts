import { useEffect, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useMapStore } from '../store/mapStore'
import { TASHKENT_CENTER, TASHKENT_INITIAL_ZOOM } from '../config/geography'

maplibregl.setWorkerUrl('/maplibre-gl-worker.mjs')

const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'

export function useMapInstance(containerRef: React.RefObject<HTMLDivElement | null>) {
  const mapRef = useRef<maplibregl.Map | null>(null)
  const setMapReady = useMapStore((s) => s.setMapReady)
  const setMapInstance = useMapStore((s) => s.setMapInstance)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const mapOptions: maplibregl.MapOptions & { antialias?: boolean } = {
      container: containerRef.current,
      style: MAP_STYLE,
      center: TASHKENT_CENTER,
      zoom: TASHKENT_INITIAL_ZOOM,
      pitch: 0,
      bearing: 0,
      antialias: true,
    }
    const map = new maplibregl.Map(mapOptions)

    map.addControl(new maplibregl.ScaleControl({ maxWidth: 100, unit: 'metric' }), 'bottom-right')

    map.on('load', () => {
      map.getCanvas().style.filter = 'brightness(1.3)'
      mapRef.current = map
      setMapInstance(map)
      setMapReady(true)
    })

    return () => {
      setMapReady(false)
      setMapInstance(null)
      map.remove()
      mapRef.current = null
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return mapRef
}
