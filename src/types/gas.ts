export type GasAnomalyStatus = 'investigating' | 'confirmed' | 'resolved' | 'false-positive'
export type GasAnomalySeverity = 'low' | 'medium' | 'high' | 'critical'

export interface GasReading {
  id: string
  timestamp: string
  lat: number
  lng: number
  ch4Ppm: number
  h2sPpm: number
  co2Ppm: number
  uavId: string
  anomalyDetected: boolean
  anomalyConfidence: number
}

export interface GasAnomaly {
  id: string
  detectedAt: string
  lat: number
  lng: number
  peakConcentration: number
  spread: number
  pipelineId: string
  status: GasAnomalyStatus
  severity: GasAnomalySeverity
  requiresInspection: boolean
}
