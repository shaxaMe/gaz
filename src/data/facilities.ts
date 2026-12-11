import type { Facility } from '../types/facility'

// DEMO — simulated industrial monitoring objects within Tashkent operational boundary
export const FACILITIES: Facility[] = [
  {
    id: 'fac-001', name: 'Ташкент КС-1', type: 'compressor-station', status: 'operational',
    lat: 41.355, lng: 69.395, operator: 'UzTransGaz AJ',
    commissionDate: '1982-01-01', lastInspection: '2024-11-12',
    description: 'Северная компрессорная станция Ташкента — промышленный район Юнусабад',
    inspectionPoints: [
      { id: 'ip-001-1', name: 'Компрессорный блок A', type: 'compressor', lat: 41.356, lng: 69.393, lastInspected: '2024-11-12', status: 'operational' },
      { id: 'ip-001-2', name: 'Компрессорный блок B', type: 'compressor', lat: 41.357, lng: 69.397, lastInspected: '2024-11-12', status: 'warning' },
      { id: 'ip-001-3', name: 'Резервуар 1', type: 'tank', lat: 41.354, lng: 69.398, lastInspected: '2024-11-10', status: 'operational' },
      { id: 'ip-001-4', name: 'Резервуар 2', type: 'tank', lat: 41.353, lng: 69.395, lastInspected: '2024-11-10', status: 'operational' },
    ],
  },
  {
    id: 'fac-002', name: 'Ташкент ГРС-1', type: 'distribution-hub', status: 'operational',
    lat: 41.310, lng: 69.245, operator: 'Ташкентгаз',
    commissionDate: '1975-01-01', lastInspection: '2024-11-18',
    description: 'Ташкентский газораспределительный узел — центр города',
    inspectionPoints: [
      { id: 'ip-002-1', name: 'Регуляторный блок A', type: 'regulator', lat: 41.311, lng: 69.247, lastInspected: '2024-11-18', status: 'operational' },
      { id: 'ip-002-2', name: 'Узел учёта', type: 'meter', lat: 41.309, lng: 69.244, lastInspected: '2024-11-15', status: 'operational' },
    ],
  },
  {
    id: 'fac-003', name: 'Мирзо-Улугбекский промышленный комплекс', type: 'processing-plant', status: 'operational',
    lat: 41.370, lng: 69.335, operator: 'Ташкентсаноат',
    commissionDate: '1968-01-01', lastInspection: '2024-11-08',
    description: 'Промышленный комплекс в районе Мирзо-Улугбек',
    inspectionPoints: [
      { id: 'ip-003-1', name: 'Главный корпус', type: 'compressor', lat: 41.371, lng: 69.337, lastInspected: '2024-11-08', status: 'operational' },
      { id: 'ip-003-2', name: 'Паровой котёл', type: 'boiler', lat: 41.369, lng: 69.333, lastInspected: '2024-11-08', status: 'operational' },
    ],
  },
  {
    id: 'fac-004', name: 'Насосная станция Сергели', type: 'pumping-station', status: 'warning',
    lat: 41.230, lng: 69.235, operator: 'UzTransGaz AJ',
    commissionDate: '1991-01-01', lastInspection: '2024-10-30',
    description: 'Насосная станция района Сергели — южная промышленная зона',
    inspectionPoints: [
      { id: 'ip-004-1', name: 'Насосный агрегат №1', type: 'compressor', lat: 41.231, lng: 69.237, lastInspected: '2024-10-30', status: 'warning' },
      { id: 'ip-004-2', name: 'Насосный агрегат №2', type: 'compressor', lat: 41.229, lng: 69.233, lastInspected: '2024-10-30', status: 'operational' },
    ],
  },
]
