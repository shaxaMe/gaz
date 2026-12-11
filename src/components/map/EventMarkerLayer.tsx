import { useEffect, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import { useIncidentStore } from '../../store/incidentStore'
import { useUIStore } from '../../store/uiStore'
import { useMapStore } from '../../store/mapStore'

interface Props { map: maplibregl.Map }

const SEVERITY_COLOR: Record<string, string> = {
  critical: '#ef4444',
  high: '#f59e0b',
  medium: '#06b6d4',
  low: '#94a3b8',
}

export function EventMarkerLayer({ map }: Props) {
  const incidents = useIncidentStore((s) => s.incidents)
  const openPanel = useUIStore((s) => s.openPanel)
  const showEvents = useMapStore((s) => s.showEvents)
  const markersRef = useRef<maplibregl.Marker[]>([])

  useEffect(() => {
    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []
    if (!showEvents) return

    const currentZoom = map.getZoom()

    incidents
      .filter((inc) => inc.status !== 'dismissed' && inc.status !== 'resolved')
      .forEach((inc) => {
        const color = SEVERITY_COLOR[inc.severity] ?? '#94a3b8'
        const el = document.createElement('div')
        el.style.cssText = `width:28px;height:28px;cursor:pointer;filter:drop-shadow(0 0 4px ${color}66);display:${currentZoom < 9 ? 'none' : 'block'};`
        el.innerHTML = `<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
          <circle cx="14" cy="14" r="12" fill="${color}15" stroke="${color}" stroke-width="1.5"/>
          <circle cx="14" cy="14" r="4.5" fill="${color}" opacity="0.9"/>
        </svg>`

        el.addEventListener('click', () => {
          openPanel('incident', inc.id)
          map.flyTo({ center: [inc.lng, inc.lat], zoom: Math.max(map.getZoom(), 14), speed: 1.5 })
        })

        const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
          .setLngLat([inc.lng, inc.lat])
          .addTo(map)
        markersRef.current.push(marker)
      })

    const onZoom = () => {
      const z = map.getZoom()
      markersRef.current.forEach((m) => {
        const el = (m as unknown as { _element: HTMLDivElement })._element
        if (el) el.style.display = z < 9 ? 'none' : 'block'
      })
    }
    map.on('zoom', onZoom)

    return () => {
      map.off('zoom', onZoom)
      markersRef.current.forEach((m) => m.remove())
      markersRef.current = []
    }
  }, [map, incidents, showEvents, openPanel])

  return null
}
