import { useEffect, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import { FACILITIES } from '../../data/facilities'
import { useUIStore } from '../../store/uiStore'
import { useMapStore } from '../../store/mapStore'

interface Props { map: maplibregl.Map }

const STATUS_COLOR: Record<string, string> = {
  operational: '#22c55e',
  warning: '#f59e0b',
  critical: '#ef4444',
  maintenance: '#06b6d4',
  offline: '#475569',
}

export function FacilityMarkerLayer({ map }: Props) {
  const openPanel = useUIStore((s) => s.openPanel)
  const showFacilities = useMapStore((s) => s.showFacilities)
  const markersRef = useRef<maplibregl.Marker[]>([])

  useEffect(() => {
    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []
    if (!showFacilities) return

    FACILITIES.forEach((fac) => {
      const color = STATUS_COLOR[fac.status] ?? '#94a3b8'
      const el = document.createElement('div')
      el.style.cssText = `
        width:30px;height:30px;border-radius:6px;
        background:#0d1120;border:1.5px solid ${color};
        display:flex;align-items:center;justify-content:center;
        cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.5);
      `
      el.innerHTML = `<svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <polygon points="1,9 10,2 19,9" fill="${color}25" stroke="${color}" stroke-width="1.2"/>
        <rect x="2" y="9" width="16" height="9" rx="1" fill="${color}20" stroke="${color}" stroke-width="1.2"/>
        <rect x="8" y="12" width="4" height="6" rx="0.5" fill="${color}60"/>
      </svg>`
      el.title = fac.name

      el.addEventListener('click', () => {
        openPanel('facility', fac.id)
        map.flyTo({ center: [fac.lng, fac.lat], zoom: Math.max(map.getZoom(), 14), speed: 1.5 })
      })

      const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat([fac.lng, fac.lat])
        .addTo(map)
      markersRef.current.push(marker)
    })

    return () => {
      markersRef.current.forEach((m) => m.remove())
      markersRef.current = []
    }
  }, [map, showFacilities, openPanel])

  return null
}
