export type FacilityType = 'compressor-station' | 'distribution-hub' | 'pumping-station' | 'storage-tank' | 'processing-plant'
export type FacilityStatus = 'operational' | 'warning' | 'critical' | 'maintenance' | 'offline'

export interface InspectionPoint {
  id: string
  name: string
  type: string
  lat: number
  lng: number
  lastInspected: string
  status: FacilityStatus
}

export interface Facility {
  id: string
  name: string
  type: FacilityType
  status: FacilityStatus
  lat: number
  lng: number
  operator: string
  commissionDate: string
  lastInspection: string
  inspectionPoints: InspectionPoint[]
  description: string
}
