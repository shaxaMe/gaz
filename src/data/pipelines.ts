import type { Pipeline } from '../types/pipeline'

// DEMO — simulated gas pipeline infrastructure within Tashkent operational boundary
export const PIPELINES: Pipeline[] = [
  {
    id: 'pl-001', name: 'Ташкент Северный Магистраль', operator: 'UzTransGaz AJ',
    diameter: 1020, pressure: 55, status: 'operational', totalLengthKm: 22, corridorWidth: 200,
    segments: [
      { id: 'seg-001-1', startKm: 0, endKm: 6, status: 'nominal', lastInspected: '2024-11-15', material: 'Steel X70' },
      { id: 'seg-001-2', startKm: 6, endKm: 13, status: 'warning', lastInspected: '2024-10-28', material: 'Steel X70' },
      { id: 'seg-001-3', startKm: 13, endKm: 18, status: 'nominal', lastInspected: '2024-11-20', material: 'Steel X65' },
      { id: 'seg-001-4', startKm: 18, endKm: 22, status: 'nominal', lastInspected: '2024-11-18', material: 'Steel X65' },
    ],
    // Follows northern route-alpha path
    coordinates: [
      [69.19,41.38],[69.23,41.40],[69.27,41.42],[69.31,41.41],
      [69.37,41.39],[69.40,41.37],[69.39,41.35],[69.35,41.34],
      [69.29,41.35],[69.23,41.36],[69.19,41.37],
    ],
    corridorCoordinates: [[
      [69.19,41.382],[69.23,41.402],[69.27,41.422],[69.31,41.412],
      [69.37,41.392],[69.40,41.372],[69.39,41.352],[69.35,41.342],
      [69.29,41.352],[69.23,41.362],[69.19,41.372],
      [69.19,41.368],[69.23,41.358],[69.29,41.348],[69.35,41.338],
      [69.39,41.348],[69.40,41.368],[69.37,41.388],[69.31,41.408],
      [69.27,41.418],[69.23,41.398],[69.19,41.378],[69.19,41.382],
    ]],
  },
  {
    id: 'pl-002', name: 'Ташкент Центральный Трубопровод', operator: 'UzTransGaz AJ',
    diameter: 630, pressure: 42, status: 'warning', totalLengthKm: 16, corridorWidth: 100,
    segments: [
      { id: 'seg-002-1', startKm: 0, endKm: 5, status: 'nominal', lastInspected: '2024-11-10', material: 'Steel X52' },
      { id: 'seg-002-2', startKm: 5, endKm: 11, status: 'warning', lastInspected: '2024-10-15', material: 'Steel X52' },
      { id: 'seg-002-3', startKm: 11, endKm: 16, status: 'nominal', lastInspected: '2024-11-05', material: 'Steel X52' },
    ],
    // Follows central route-beta path
    coordinates: [
      [69.18,41.31],[69.22,41.30],[69.26,41.30],[69.30,41.30],
      [69.34,41.30],[69.38,41.30],[69.40,41.32],[69.38,41.34],
    ],
    corridorCoordinates: [[
      [69.18,41.319],[69.22,41.309],[69.26,41.309],[69.30,41.309],
      [69.34,41.309],[69.38,41.309],[69.40,41.329],[69.38,41.349],
      [69.38,41.331],[69.40,41.311],[69.38,41.291],[69.34,41.291],
      [69.30,41.291],[69.26,41.291],[69.22,41.291],[69.18,41.301],[69.18,41.319],
    ]],
  },
]
