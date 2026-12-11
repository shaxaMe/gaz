export type IncidentSeverity = 'critical' | 'high' | 'medium' | 'low'
export type IncidentStatus = 'detected' | 'under-review' | 'confirmed' | 'dismissed' | 'resolved'
export type IncidentType = 'unauthorized-excavation' | 'pipeline-corridor-activity' | 'potential-gas-anomaly' | 'thermal-anomaly' | 'infrastructure-change' | 'uav-inspection-event' | 'vehicle-detected' | 'construction-activity'

export interface Incident {
  id: string
  type: IncidentType
  severity: IncidentSeverity
  status: IncidentStatus
  title: string
  description: string
  lat: number
  lng: number
  detectedAt: string
  updatedAt: string
  pipelineId: string | null
  facilityId: string | null
  uavId: string
  assignedTo: string | null
  distanceFromPipeline: number | null
  confidence: number
  imageUrl: string | null
}
