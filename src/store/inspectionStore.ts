import { create } from 'zustand'

export type InspectionPhase = 'idle' | 'active' | 'paused' | 'completed' | 'aborted'
export type AnomalyType = 'gas_leak' | 'temperature' | 'pressure' | 'damage' | 'thermal' | 'defect'
export type AnomalySeverity = 'warning' | 'critical'

export interface SimAnomaly {
  id: string
  pipelineId: string
  lng: number
  lat: number
  type: AnomalyType
  severity: AnomalySeverity
  confidence: number
  detectedAt: number
  tempDelta: number
  ppmLevel: number
  status: 'active' | 'investigating' | 'dismissed'
  description: string
}

export interface InspectionEvent {
  id: string
  type: 'started' | 'checkpoint' | 'anomaly' | 'completed' | 'paused' | 'aborted'
  message: string
  timestamp: number
  lng?: number
  lat?: number
  anomalyId?: string
  severity?: AnomalySeverity
}

export interface SensorData {
  thermalTemp: number
  thermalBaseline: number
  gasConcentration: number
  windSpeed: number
  altitude: number
  cameraMode: 'RGB' | 'THERMAL' | 'INSPECTION'
}

interface InspectionState {
  phase: InspectionPhase
  pipelineId: string | null
  uavId: string | null
  currentSegIdx: number
  segProgress: number
  overallProgress: number
  segmentStates: Record<number, 'inspected' | 'warning' | 'critical'>
  anomalies: SimAnomaly[]
  events: InspectionEvent[]
  sensorData: SensorData
  startInspection(pipelineId: string, uavId: string): void
  pauseInspection(): void
  resumeInspection(): void
  abortInspection(): void
  completeInspection(): void
  resetInspection(): void
  updateAnomalyStatus(id: string, status: SimAnomaly['status']): void
  _updateProgress(segIdx: number, segProg: number, overall: number): void
  _markSegment(segIdx: number, state: 'inspected' | 'warning' | 'critical'): void
  _addAnomaly(a: SimAnomaly): void
  _addEvent(e: InspectionEvent): void
  _updateSensor(d: Partial<SensorData>): void
}

const DEFAULT_SENSOR: SensorData = {
  thermalTemp: 22.4,
  thermalBaseline: 22.0,
  gasConcentration: 0.8,
  windSpeed: 3.2,
  altitude: 80,
  cameraMode: 'INSPECTION',
}

export const useInspectionStore = create<InspectionState>((set) => ({
  phase: 'idle',
  pipelineId: null,
  uavId: null,
  currentSegIdx: 0,
  segProgress: 0,
  overallProgress: 0,
  segmentStates: {},
  anomalies: [],
  events: [],
  sensorData: { ...DEFAULT_SENSOR },

  startInspection: (pipelineId, uavId) => set({
    phase: 'active',
    pipelineId,
    uavId,
    currentSegIdx: 0,
    segProgress: 0,
    overallProgress: 0,
    segmentStates: {},
    anomalies: [],
    events: [{ id: `ev-${Date.now()}`, type: 'started', message: 'Инспекция трубопровода начата', timestamp: Date.now() }],
    sensorData: { ...DEFAULT_SENSOR },
  }),

  pauseInspection: () => set((s) => ({
    phase: 'paused',
    events: [...s.events, { id: `ev-${Date.now()}`, type: 'paused' as const, message: 'Инспекция приостановлена', timestamp: Date.now() }],
  })),

  resumeInspection: () => set({ phase: 'active' }),

  abortInspection: () => set((s) => ({
    phase: 'aborted',
    events: [...s.events, { id: `ev-${Date.now()}`, type: 'aborted' as const, message: 'Инспекция прервана', timestamp: Date.now() }],
  })),

  completeInspection: () => set((s) => ({
    phase: 'completed',
    overallProgress: 1,
    events: [...s.events, { id: `ev-${Date.now()}`, type: 'completed' as const, message: 'Инспекция успешно завершена', timestamp: Date.now() }],
  })),

  resetInspection: () => set({
    phase: 'idle',
    pipelineId: null,
    uavId: null,
    currentSegIdx: 0,
    segProgress: 0,
    overallProgress: 0,
    segmentStates: {},
    anomalies: [],
    events: [],
    sensorData: { ...DEFAULT_SENSOR },
  }),

  updateAnomalyStatus: (id, status) => set((s) => ({
    anomalies: s.anomalies.map((a) => a.id === id ? { ...a, status } : a),
  })),

  _updateProgress: (segIdx, segProg, overall) => set({ currentSegIdx: segIdx, segProgress: segProg, overallProgress: overall }),
  _markSegment: (segIdx, state) => set((s) => ({ segmentStates: { ...s.segmentStates, [segIdx]: state } })),
  _addAnomaly: (a) => set((s) => ({ anomalies: [...s.anomalies, a] })),
  _addEvent: (e) => set((s) => ({ events: [...s.events, e] })),
  _updateSensor: (d) => set((s) => ({ sensorData: { ...s.sensorData, ...d } })),
}))
