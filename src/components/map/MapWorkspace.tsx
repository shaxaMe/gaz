import { useRef, useEffect, useState } from 'react'
import { useMapInstance } from '../../hooks/useMapInstance'
import { useUAVSimulation } from '../../hooks/useUAVSimulation'
import { useMissionSimulation } from '../../hooks/useMissionSimulation'
import { useInspectionSimulation } from '../../hooks/useInspectionSimulation'
import { useMapStore } from '../../store/mapStore'
import { GeofenceLayer } from './GeofenceLayer'
import { PipelineLayer } from './PipelineLayer'
import { EventMarkerLayer } from './EventMarkerLayer'
import { FacilityMarkerLayer } from './FacilityMarkerLayer'
import { UAVMarkerLayer } from './UAVMarkerLayer'
import { CommandModeLayer } from './CommandModeLayer'
import { MissionRouteLayer } from './MissionRouteLayer'
import { WaypointMarkerLayer } from './WaypointMarkerLayer'
import { MapControls } from './MapControls'
import { MapStyleManager } from './MapStyleManager'
import { AirportLayer } from './AirportLayer'
import { InspectionProgressLayer } from './InspectionProgressLayer'
import { AnomalyMarkerLayer } from './AnomalyMarkerLayer'
import type * as maplibregl from 'maplibre-gl'

interface Props {
  children?: React.ReactNode
}


export function MapWorkspace({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useMapInstance(containerRef)
  const mapReady = useMapStore((s) => s.mapReady)
  const [mapInstance, setMapInstance] = useState<maplibregl.Map | null>(null)

  useUAVSimulation()
  useMissionSimulation()
  useInspectionSimulation()

  useEffect(() => {
    if (mapReady && mapRef.current) {
      setMapInstance(mapRef.current)
    }
  }, [mapReady])

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      {mapInstance && mapReady && (
        <>
          <MapStyleManager map={mapInstance} />
          <GeofenceLayer map={mapInstance} />
          <PipelineLayer map={mapInstance} />
          <EventMarkerLayer map={mapInstance} />
          <FacilityMarkerLayer map={mapInstance} />
          <UAVMarkerLayer map={mapInstance} />
          <CommandModeLayer map={mapInstance} />
          <MissionRouteLayer map={mapInstance} />
          <WaypointMarkerLayer map={mapInstance} />
          <AirportLayer map={mapInstance} />
          <InspectionProgressLayer map={mapInstance} />
          <AnomalyMarkerLayer map={mapInstance} />
          <MapControls map={mapInstance} />
        </>
      )}

      {!mapReady && (
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center',
          justifyContent: 'center', background: 'var(--color-bg-900)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 36, height: 36, border: '2px solid var(--color-mission)', borderTopColor: 'transparent', borderRadius: '50%', margin: '0 auto 12px', animation: 'spin-slow 1s linear infinite' }} />
            <div style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>Xarita yuklanmoqda...</div>
          </div>
        </div>
      )}

      {children}
    </div>
  )
}
