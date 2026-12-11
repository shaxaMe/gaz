export interface SystemAlert {
  id: string
  type: 'info' | 'warning' | 'critical'
  message: string
  timestamp: string
  read: boolean
}

export const SYSTEM_ALERTS: SystemAlert[] = [
  { id: 'alert-001', type: 'critical', message: 'Inc-001: Ruxsatsiz qazish aniqlandi', timestamp: '2024-11-30T08:14:22Z', read: false },
  { id: 'alert-002', type: 'warning', message: 'Inc-002: Potentsial gaz anomaliyasi', timestamp: '2024-11-30T07:52:10Z', read: false },
  { id: 'alert-003', type: 'warning', message: 'UAV-005 batareyasi 54%', timestamp: '2024-11-30T09:00:00Z', read: false },
  { id: 'alert-004', type: 'info', message: 'Mission-003 faoliyati boshlanmoqda', timestamp: '2024-11-30T07:00:00Z', read: true },
]
