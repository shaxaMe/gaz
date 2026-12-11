import type { GasReading } from '../types/gas'

function lerp(a: number, b: number, t: number) { return a + (b - a) * t }

// Beta route (Central Tashkent corridor) — BETA-2 flight path
const betaCoords: [number, number][] = [
  [69.18, 41.31], [69.22, 41.30], [69.26, 41.30],
  [69.30, 41.30], [69.34, 41.30], [69.38, 41.30], [69.40, 41.32],
]

// Alpha route (Northern Tashkent corridor) — ALPHA-2 flight path
const alphaCoords: [number, number][] = [
  [69.19, 41.38], [69.23, 41.40], [69.27, 41.42],
  [69.37, 41.39], [69.40, 41.37], [69.35, 41.34], [69.23, 41.36],
]

function generateReadings(
  coords: [number, number][],
  uavId: string,
  count: number,
  baseDate: string,
  anomalyRange?: [number, number],
): GasReading[] {
  return Array.from({ length: count }, (_, i) => {
    const segIdx = Math.min(Math.floor(i / count * (coords.length - 1)), coords.length - 2)
    const t = (i / count * (coords.length - 1)) - segIdx
    const lng = lerp(coords[segIdx][0], coords[segIdx + 1][0], t)
    const lat = lerp(coords[segIdx][1], coords[segIdx + 1][1], t)
    const isAnomaly = anomalyRange ? (i >= anomalyRange[0] && i <= anomalyRange[1]) : false
    const baseCh4 = isAnomaly ? 2.8 + Math.random() * 4.2 : 1.6 + Math.random() * 0.8
    return {
      id: `gr-${uavId}-${i.toString().padStart(3, '0')}`,
      timestamp: new Date(new Date(baseDate).getTime() + i * 90000).toISOString(),
      lat, lng,
      ch4Ppm: parseFloat(baseCh4.toFixed(2)),
      h2sPpm: parseFloat((0.1 + Math.random() * 0.3).toFixed(3)),
      co2Ppm: parseFloat((380 + Math.random() * 20).toFixed(1)),
      uavId, anomalyDetected: isAnomaly,
      anomalyConfidence: isAnomaly ? 0.7 + Math.random() * 0.25 : Math.random() * 0.2,
    }
  })
}

// DEMO data — gas sensor readings along Tashkent pipeline routes
export const GAS_READINGS: GasReading[] = [
  ...generateReadings(alphaCoords, 'uav-002', 40, '2024-11-30T05:30:00Z'),
  ...generateReadings(betaCoords, 'uav-004', 30, '2024-11-30T05:00:00Z', [12, 20]),
]
