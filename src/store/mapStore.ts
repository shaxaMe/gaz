import { create } from 'zustand'
import type * as maplibregl from 'maplibre-gl'
import type { MapStyleId } from '../data/mapStyles'

interface MapState {
  mapReady: boolean
  is3D: boolean
  showPipelines: boolean
  showCorridors: boolean
  showUAVs: boolean
  showEvents: boolean
  showGasHeatmap: boolean
  showFacilities: boolean
  showMissionRoutes: boolean
  showAirports: boolean
  showAirportZones: boolean
  showInspectionProgress: boolean
  showAnomalies: boolean
  mapInstance: maplibregl.Map | null
  /** Active base map style */
  mapStyleId: MapStyleId
  /** Incremented after each successful style.load — signals layers to re-add sources */
  styleVersion: number

  setMapReady: (ready: boolean) => void
  toggle3D: () => void
  toggleLayer: (layer: string) => void
  setMapInstance: (map: maplibregl.Map | null) => void
  setMapStyle: (id: MapStyleId) => void
  incrementStyleVersion: () => void
}

export const useMapStore = create<MapState>((set) => ({
  mapReady: false,
  is3D: false,
  showPipelines: true,
  showCorridors: true,
  showUAVs: true,
  showEvents: true,
  showGasHeatmap: false,
  showFacilities: true,
  showMissionRoutes: true,
  showAirports: true,
  showAirportZones: true,
  showInspectionProgress: true,
  showAnomalies: true,
  mapInstance: null,
  mapStyleId: 'dark',
  styleVersion: 0,

  setMapReady: (ready) => set({ mapReady: ready }),
  toggle3D: () => set((s) => ({ is3D: !s.is3D })),
  toggleLayer: (layer) => set((s) => ({ [layer]: !s[layer as keyof MapState] })),
  setMapInstance: (map) => set({ mapInstance: map }),
  setMapStyle: (id) => set({ mapStyleId: id }),
  incrementStyleVersion: () => set((s) => ({ styleVersion: s.styleVersion + 1 })),
}))
