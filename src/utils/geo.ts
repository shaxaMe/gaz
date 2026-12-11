// Geospatial utility functions — WGS84 / EPSG:4326
// Coordinates: [longitude, latitude]

type Coord = [number, number]
type Ring = Coord[]

/** Ray-casting point-in-polygon test */
export function isPointInsideGeofence(point: Coord, polygon: { geometry: { coordinates: Ring[] } }): boolean {
  const [px, py] = point
  const ring = polygon.geometry.coordinates[0]
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    const intersect = ((yi > py) !== (yj > py)) &&
      (px < (xj - xi) * (py - yi) / (yj - yi) + xi)
    if (intersect) inside = !inside
  }
  return inside
}

/** Check all waypoints of a route are inside the geofence */
export function isRouteInsideGeofence(route: Coord[], polygon: { geometry: { coordinates: Ring[] } }): boolean {
  return route.every((pt) => isPointInsideGeofence(pt, polygon))
}

/** Haversine distance in meters */
export function distanceBetweenCoordinates(a: Coord, b: Coord): number {
  const R = 6371000
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(b[1] - a[1])
  const dLng = toRad(b[0] - a[0])
  const h = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

/** Bearing in degrees (0 = north, 90 = east) */
export function calculateBearing(a: Coord, b: Coord): number {
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLng = toRad(b[0] - a[0])
  const lat1 = toRad(a[1])
  const lat2 = toRad(b[1])
  const y = Math.sin(dLng) * Math.cos(lat2)
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng)
  return normalizeHeading((Math.atan2(y, x) * 180) / Math.PI)
}

/** Linear interpolation between two coordinates */
export function interpolateCoordinates(a: Coord, b: Coord, t: number): Coord {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}

/** Total route length in meters */
export function getRouteLength(route: Coord[]): number {
  let len = 0
  for (let i = 1; i < route.length; i++) len += distanceBetweenCoordinates(route[i - 1], route[i])
  return len
}

/** Point-in-polygon test for a simple ring of [lng, lat] pairs */
export function isPointInPolygon(point: Coord, ring: Coord[]): boolean {
  const [px, py] = point
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i]
    const [xj, yj] = ring[j]
    const intersect = ((yi > py) !== (yj > py)) &&
      (px < (xj - xi) * (py - yi) / (yj - yi) + xi)
    if (intersect) inside = !inside
  }
  return inside
}

/** Find which airports have waypoints inside their polygon */
export function findAirportConflicts<W extends { id: string; lat: number; lng: number; label: string }, A extends { id: string; nameEn: string; polygon: Coord[] }>(
  waypoints: W[],
  airports: A[],
): Array<{ waypoint: W; airport: A }> {
  const conflicts: Array<{ waypoint: W; airport: A }> = []
  for (const wp of waypoints) {
    for (const apt of airports) {
      if (isPointInPolygon([wp.lng, wp.lat], apt.polygon)) {
        conflicts.push({ waypoint: wp, airport: apt })
      }
    }
  }
  return conflicts
}

/** Normalize angle to 0–360 */
export function normalizeHeading(angle: number): number {
  return ((angle % 360) + 360) % 360
}

/** Find nearest point on a route to a given position */
export function getNearestPointOnRoute(position: Coord, route: Coord[]): { index: number; progress: number; point: Coord } {
  let minDist = Infinity
  let bestIndex = 0
  let bestProgress = 0
  let bestPoint: Coord = route[0]

  for (let i = 0; i < route.length - 1; i++) {
    const a = route[i]
    const b = route[i + 1]
    const ab = [b[0] - a[0], b[1] - a[1]]
    const ap = [position[0] - a[0], position[1] - a[1]]
    const abLen2 = ab[0] ** 2 + ab[1] ** 2
    const t = abLen2 > 0 ? Math.max(0, Math.min(1, (ap[0] * ab[0] + ap[1] * ab[1]) / abLen2)) : 0
    const proj: Coord = [a[0] + ab[0] * t, a[1] + ab[1] * t]
    const d = distanceBetweenCoordinates(position, proj)
    if (d < minDist) {
      minDist = d
      bestIndex = i
      bestProgress = t
      bestPoint = proj
    }
  }
  return { index: bestIndex, progress: bestProgress, point: bestPoint }
}
