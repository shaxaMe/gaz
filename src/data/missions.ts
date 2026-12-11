import type { Mission } from '../types/mission'

export const MISSIONS: Mission[] = [
  {
    id: 'mission-001', name: 'Ташкент Северный трубопровод — Дневной патруль', uavId: 'uav-001',
    status: 'active', phase: 'inspection', type: 'Pipeline Patrol',
    pipelineId: 'pl-001', facilityId: null,
    startTime: '2024-11-30T06:00:00Z', endTime: null, plannedDurationMin: 180,
    distanceKm: 48, findings: 2, notes: 'Плановая ежедневная инспекция.', waypoints: [],
  },
  {
    id: 'mission-002', name: 'Ташкент Северный трубопровод — Газовый обзор', uavId: 'uav-002',
    status: 'active', phase: 'inspection', type: 'Gas Survey',
    pipelineId: 'pl-001', facilityId: null,
    startTime: '2024-11-30T05:30:00Z', endTime: null, plannedDurationMin: 240,
    distanceKm: 48, findings: 1, notes: 'Измерения CH4, H2S и CO2.', waypoints: [],
  },
  {
    id: 'mission-003', name: 'Ташкент Центральный трубопровод — Патруль', uavId: 'uav-003',
    status: 'active', phase: 'inspection', type: 'Pipeline Patrol',
    pipelineId: 'pl-002', facilityId: null,
    startTime: '2024-11-30T07:00:00Z', endTime: null, plannedDurationMin: 120,
    distanceKm: 32, findings: 0, notes: 'Плановая инспекция.', waypoints: [],
  },
  {
    id: 'mission-004', name: 'Ташкент Центральный трубопровод — Газовый мониторинг', uavId: 'uav-004',
    status: 'active', phase: 'inspection', type: 'Gas Survey',
    pipelineId: 'pl-002', facilityId: null,
    startTime: '2024-11-30T05:00:00Z', endTime: null, plannedDurationMin: 300,
    distanceKm: 32, findings: 1, notes: 'Обнаружены признаки аномалии.', waypoints: [],
  },
  {
    id: 'mission-005', name: 'КС-1 Ташкент — Термальная инспекция', uavId: 'uav-005',
    status: 'active', phase: 'inspection', type: 'Thermal Inspection',
    pipelineId: null, facilityId: 'fac-001',
    startTime: '2024-11-30T04:00:00Z', endTime: null, plannedDurationMin: 480,
    distanceKm: 8, findings: 2, notes: 'Тепловизор и RGB камера.', waypoints: [],
  },
  {
    id: 'mission-006', name: 'КС-1 Ташкент — RGB-съёмка', uavId: 'uav-006',
    status: 'planned', phase: 'preflight', type: 'RGB Survey',
    pipelineId: null, facilityId: 'fac-001',
    startTime: '2024-11-30T10:00:00Z', endTime: null, plannedDurationMin: 180,
    distanceKm: 8, findings: 0, notes: 'Плановая сессия.', waypoints: [],
  },
]
