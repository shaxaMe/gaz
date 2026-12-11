import { create } from 'zustand'
import type { Incident, IncidentStatus } from '../types/incident'
import { INCIDENTS } from '../data/incidents'

interface IncidentState {
  incidents: Incident[]
  addIncident: (incident: Incident) => void
  updateStatus: (id: string, status: IncidentStatus) => void
}

export const useIncidentStore = create<IncidentState>((set) => ({
  incidents: INCIDENTS,
  addIncident: (incident) => set((s) => ({ incidents: [incident, ...s.incidents] })),
  updateStatus: (id, status) =>
    set((s) => ({
      incidents: s.incidents.map((inc) =>
        inc.id === id ? { ...inc, status, updatedAt: new Date().toISOString() } : inc
      ),
    })),
}))
