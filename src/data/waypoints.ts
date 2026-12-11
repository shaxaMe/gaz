// All routes validated against TASHKENT_OPERATIONAL_BOUNDARY geofence
// Coordinates: [longitude, latitude] (WGS84)
export type RouteId = 'route-alpha' | 'route-beta' | 'route-gamma'

export const WAYPOINTS: Record<RouteId, [number, number][]> = {
  // Northern monitoring loop — Yunusabad → Mirzo Ulugbek corridor
  'route-alpha': [
    [69.19, 41.38], [69.23, 41.40], [69.27, 41.42], [69.31, 41.41],
    [69.37, 41.39], [69.40, 41.37], [69.39, 41.35], [69.35, 41.34],
    [69.29, 41.35], [69.23, 41.36], [69.19, 41.37], [69.19, 41.38],
  ],
  // Central corridor — Chilanzar → Yashnabad
  'route-beta': [
    [69.18, 41.31], [69.22, 41.30], [69.26, 41.30], [69.30, 41.30],
    [69.34, 41.30], [69.38, 41.30], [69.40, 41.32], [69.38, 41.34],
  ],
  // Southern inspection loop — Sergeli / Bektemir industrial zone
  'route-gamma': [
    [69.23, 41.24], [69.27, 41.22], [69.31, 41.21], [69.35, 41.22],
    [69.37, 41.24], [69.37, 41.27], [69.34, 41.28], [69.29, 41.27],
    [69.25, 41.26], [69.23, 41.24],
  ],
}
