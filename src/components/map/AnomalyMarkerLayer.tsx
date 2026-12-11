import { useEffect, useRef } from 'react'
import type * as maplibregl from 'maplibre-gl'
import { Marker } from 'maplibre-gl'
import { useInspectionStore } from '../../store/inspectionStore'
import { useMapStore } from '../../store/mapStore'
import { useUIStore } from '../../store/uiStore'

interface Props { map: maplibregl.Map }

let pulseCSSInjected = false

function injectPulseCSS() {
  if (pulseCSSInjected) return
  pulseCSSInjected = true
  const style = document.createElement('style')
  style.textContent = `
    @keyframes anomaly-pulse {
      0%,100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.15); opacity: 0.82; }
    }
  `
  document.head.appendChild(style)
}

function buildAnomalyHTML(severity: 'warning' | 'critical'): string {
  const color = severity === 'critical' ? '#ef4444' : '#f59e0b'
  return `
    <div style="cursor:pointer;position:relative;">
      <div style="
        width:26px;height:26px;border-radius:50%;
        background:${color}22;border:2px solid ${color};
        display:flex;align-items:center;justify-content:center;
        animation:anomaly-pulse 2s ease-in-out infinite;
      ">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
            fill="${color}22" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>
          <line x1="12" y1="9" x2="12" y2="13" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
          <line x1="12" y1="17" x2="12.01" y2="17" stroke="${color}" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </div>
    </div>
  `
}

export function AnomalyMarkerLayer({ map }: Props) {
  const anomalies     = useInspectionStore((s) => s.anomalies)
  const showAnomalies = useMapStore((s) => s.showAnomalies)
  const styleVersion  = useMapStore((s) => s.styleVersion)
  const openPanel     = useUIStore((s) => s.openPanel)
  const markersRef    = useRef<Map<string, Marker>>(new Map())

  useEffect(() => {
    injectPulseCSS()
  }, [])

  useEffect(() => {
    markersRef.current.forEach((m) => m.remove())
    markersRef.current.clear()

    if (!showAnomalies) return

    anomalies.forEach((anomaly) => {
      const el = document.createElement('div')
      el.innerHTML = buildAnomalyHTML(anomaly.severity)
      el.style.cssText = 'position:relative;'
      el.addEventListener('click', (e) => {
        e.stopPropagation()
        openPanel('anomaly', anomaly.id)
      })
      const marker = new Marker({ element: el, anchor: 'center' })
        .setLngLat([anomaly.lng, anomaly.lat])
        .addTo(map)
      markersRef.current.set(anomaly.id, marker)
    })

    return () => {
      markersRef.current.forEach((m) => m.remove())
      markersRef.current.clear()
    }
  }, [map, showAnomalies, anomalies, styleVersion, openPanel])

  return null
}
