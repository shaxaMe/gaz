export type PipelineStatus = 'operational' | 'warning' | 'critical' | 'maintenance'
export type SegmentStatus = 'nominal' | 'warning' | 'critical'

export interface PipelineSegment {
  id: string
  startKm: number
  endKm: number
  status: SegmentStatus
  lastInspected: string
  material: string
}

export interface Pipeline {
  id: string
  name: string
  operator: string
  diameter: number
  pressure: number
  status: PipelineStatus
  segments: PipelineSegment[]
  corridorWidth: number
  totalLengthKm: number
  coordinates: [number, number][]
  corridorCoordinates: [number, number][][]
}
