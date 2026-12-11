import { create } from 'zustand'

export type PanelType = 'uav' | 'incident' | 'facility' | 'pipeline' | 'gas' | 'mission' | 'airport' | 'anomaly' | null

interface UIState {
  sidebarCollapsed: boolean
  activePanel: PanelType
  selectedUAVId: string | null
  selectedIncidentId: string | null
  selectedFacilityId: string | null
  selectedPipelineId: string | null
  selectedAirportId: string | null
  selectedAnomalyId: string | null
  toggleSidebar: () => void
  openPanel: (panel: PanelType, id?: string) => void
  closePanel: () => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  activePanel: null,
  selectedUAVId: null,
  selectedIncidentId: null,
  selectedFacilityId: null,
  selectedPipelineId: null,
  selectedAirportId: null,
  selectedAnomalyId: null,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  openPanel: (panel, id) => set((s) => ({
    activePanel: panel,
    selectedUAVId: panel === 'uav' ? (id ?? s.selectedUAVId) : s.selectedUAVId,
    selectedIncidentId: panel === 'incident' ? (id ?? s.selectedIncidentId) : s.selectedIncidentId,
    selectedFacilityId: panel === 'facility' ? (id ?? s.selectedFacilityId) : s.selectedFacilityId,
    selectedPipelineId: panel === 'pipeline' ? (id ?? s.selectedPipelineId) : s.selectedPipelineId,
    selectedAirportId: panel === 'airport' ? (id ?? s.selectedAirportId) : s.selectedAirportId,
    selectedAnomalyId: panel === 'anomaly' ? (id ?? s.selectedAnomalyId) : s.selectedAnomalyId,
  })),
  closePanel: () => set({ activePanel: null }),
}))
