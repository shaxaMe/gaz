import type { StyleSpecification } from 'maplibre-gl'

export type MapStyleId = 'dark' | 'street' | 'satellite'

export interface MapStyleConfig {
  id: MapStyleId
  label: string
  shortLabel: string
  style: string | StyleSpecification
  /** CSS brightness filter applied to the map canvas */
  brightness: number
}

// ESRI World Imagery — free, no API key required
// MapLibre fills {z}/{y}/{x} by name, matching ESRI's z/y/x URL format
const SATELLITE_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    'esri-imagery': {
      type: 'raster',
      tiles: [
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      attribution:
        'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
      maxzoom: 19,
    },
    'esri-labels': {
      type: 'raster',
      tiles: [
        'https://services.arcgisonline.com/arcgis/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      ],
      tileSize: 256,
      maxzoom: 19,
    },
  },
  layers: [
    {
      id: 'sat-imagery',
      type: 'raster',
      source: 'esri-imagery',
    },
    {
      id: 'sat-labels',
      type: 'raster',
      source: 'esri-labels',
      paint: { 'raster-opacity': 0.72 },
    },
  ],
}

export const MAP_STYLES: Record<MapStyleId, MapStyleConfig> = {
  dark: {
    id: 'dark',
    label: 'Dark GIS',
    shortLabel: 'GIS',
    style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
    brightness: 1.3,
  },
  street: {
    id: 'street',
    label: 'Street',
    shortLabel: 'MAP',
    style: 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json',
    brightness: 1.0,
  },
  satellite: {
    id: 'satellite',
    label: 'Satellite',
    shortLabel: 'SAT',
    style: SATELLITE_STYLE,
    brightness: 1.05,
  },
}

export const DEFAULT_MAP_STYLE: MapStyleId = 'dark'
