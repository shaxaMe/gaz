// Centralized geographic configuration for the Tashkent UAV monitoring platform
// All coordinates use [longitude, latitude] (WGS84 / EPSG:4326) per MapLibre convention

export const TASHKENT_CENTER: [number, number] = [69.2797, 41.3111]
export const TASHKENT_INITIAL_ZOOM = 12

// Bounding box for map fitBounds / camera clamping
export const TASHKENT_MAP_BOUNDS: [[number, number], [number, number]] = [
  [69.13, 41.19],
  [69.43, 41.43],
]

// DEMO operational geofence — approximate Tashkent urban monitoring area
// NOT an official administrative boundary
export const TASHKENT_OPERATIONAL_BOUNDARY = {
  type: 'Feature' as const,
  properties: { name: 'Tashkent UAV Operational Area', type: 'DEMO_GEOFENCE' },
  geometry: {
    type: 'Polygon' as const,
    coordinates: [[
      [69.1450, 41.4050],
      [69.1750, 41.4200],
      [69.2250, 41.4250],
      [69.2850, 41.4200],
      [69.3350, 41.4150],
      [69.3850, 41.4000],
      [69.4150, 41.3700],
      [69.4250, 41.3350],
      [69.4200, 41.2950],
      [69.4100, 41.2600],
      [69.3850, 41.2300],
      [69.3550, 41.2050],
      [69.3150, 41.1950],
      [69.2700, 41.1950],
      [69.2300, 41.2050],
      [69.1950, 41.2200],
      [69.1650, 41.2450],
      [69.1450, 41.2750],
      [69.1350, 41.3150],
      [69.1400, 41.3500],
      [69.1450, 41.3850],
      [69.1450, 41.4050],
    ]] as [number, number][][],
  },
}

// Geographic anchor zones for DEMO simulation placement
export const TASHKENT_DEMO_ZONES = {
  central:     { name: 'Центральный Ташкент',  center: [69.2797, 41.3111] as [number, number] },
  yunusabad:   { name: 'Yunusobod',           center: [69.2840, 41.3650] as [number, number] },
  mirzoUlugbek:{ name: 'Mirzo Ulug\'bek',     center: [69.3300, 41.3400] as [number, number] },
  yashnabad:   { name: 'Yashnobod',           center: [69.3300, 41.2800] as [number, number] },
  chilanzar:   { name: 'Chilonzor',           center: [69.2050, 41.2750] as [number, number] },
  uchtepa:     { name: 'Uchtepa',             center: [69.1800, 41.2900] as [number, number] },
  sergeli:     { name: 'Sergeli',             center: [69.2200, 41.2300] as [number, number] },
  bektemir:    { name: 'Bektemir',            center: [69.3300, 41.2200] as [number, number] },
}
