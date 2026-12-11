import type { Incident } from '../types/incident'

// DEMO — simulated incident events within Tashkent operational boundary
export const INCIDENTS: Incident[] = [
  {
    id: 'inc-001', type: 'unauthorized-excavation', severity: 'critical', status: 'under-review',
    title: 'Обнаружены несанкционированные раскопки',
    description: 'Датчик БПЛА зафиксировал механизированные земляные работы в охранной зоне трубопровода.',
    lat: 41.40, lng: 69.23, detectedAt: '2024-11-30T08:14:22Z', updatedAt: '2024-11-30T08:14:22Z',
    pipelineId: 'pl-001', facilityId: null, uavId: 'uav-001', assignedTo: null,
    distanceFromPipeline: 45, confidence: 0.91, imageUrl: null,
  },
  {
    id: 'inc-002', type: 'potential-gas-anomaly', severity: 'high', status: 'under-review',
    title: 'Потенциальная газовая аномалия',
    description: 'Газовый датчик зафиксировал повышенную концентрацию CH4 вдоль трассы трубопровода.',
    lat: 41.30, lng: 69.34, detectedAt: '2024-11-30T07:52:10Z', updatedAt: '2024-11-30T07:52:10Z',
    pipelineId: 'pl-002', facilityId: null, uavId: 'uav-004', assignedTo: null,
    distanceFromPipeline: 12, confidence: 0.78, imageUrl: null,
  },
  {
    id: 'inc-003', type: 'vehicle-detected', severity: 'medium', status: 'detected',
    title: 'Обнаружено транспортное средство',
    description: 'В охранной зоне трубопровода обнаружено неизвестное транспортное средство.',
    lat: 41.38, lng: 69.26, detectedAt: '2024-11-30T06:30:00Z', updatedAt: '2024-11-30T06:30:00Z',
    pipelineId: 'pl-001', facilityId: null, uavId: 'uav-001', assignedTo: null,
    distanceFromPipeline: 78, confidence: 0.85, imageUrl: null,
  },
  {
    id: 'inc-004', type: 'thermal-anomaly', severity: 'medium', status: 'under-review',
    title: 'Тепловая аномалия — КС-1 Ташкент',
    description: 'Тепловизор выявил горячие точки в блоке компрессора.',
    lat: 41.355, lng: 69.395, detectedAt: '2024-11-29T14:22:00Z', updatedAt: '2024-11-30T09:00:00Z',
    pipelineId: null, facilityId: 'fac-001', uavId: 'uav-005', assignedTo: 'operator-02',
    distanceFromPipeline: null, confidence: 0.88, imageUrl: null,
  },
  {
    id: 'inc-005', type: 'construction-activity', severity: 'high', status: 'confirmed',
    title: 'Строительные работы вблизи трубопровода',
    description: 'В районе охранной зоны трубопровода ведутся масштабные строительные работы.',
    lat: 41.29, lng: 69.38, detectedAt: '2024-11-28T10:15:00Z', updatedAt: '2024-11-29T16:00:00Z',
    pipelineId: 'pl-002', facilityId: null, uavId: 'uav-002', assignedTo: 'operator-01',
    distanceFromPipeline: 92, confidence: 0.96, imageUrl: null,
  },
  {
    id: 'inc-006', type: 'pipeline-corridor-activity', severity: 'low', status: 'dismissed',
    title: 'Дополнительная активность — прогон скота',
    description: 'В охранной зоне трубопровода был осуществлён прогон скота.',
    lat: 41.37, lng: 69.21, detectedAt: '2024-11-28T07:45:00Z', updatedAt: '2024-11-28T11:20:00Z',
    pipelineId: 'pl-001', facilityId: null, uavId: 'uav-001', assignedTo: 'operator-01',
    distanceFromPipeline: 120, confidence: 0.42, imageUrl: null,
  },
]
