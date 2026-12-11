import { create } from 'zustand'
import { SYSTEM_ALERTS, type SystemAlert } from '../data/alerts'

interface AlertState {
  alerts: SystemAlert[]
  unreadCount: number
  addAlert: (alert: SystemAlert) => void
  markAllRead: () => void
}

export const useAlertStore = create<AlertState>((set) => ({
  alerts: SYSTEM_ALERTS,
  unreadCount: SYSTEM_ALERTS.filter((a) => !a.read).length,
  addAlert: (alert) =>
    set((s) => ({ alerts: [alert, ...s.alerts], unreadCount: s.unreadCount + (alert.read ? 0 : 1) })),
  markAllRead: () =>
    set((s) => ({ alerts: s.alerts.map((a) => ({ ...a, read: true })), unreadCount: 0 })),
}))
