import { create } from 'zustand'
import type { UAV } from '../types/uav'
import { INITIAL_UAVS } from '../data/uavs'

interface UAVState {
  uavs: UAV[]
  updateUAVPosition: (id: string, pos: { lng: number; lat: number; heading: number }) => void
  updateUAVTelemetry: (id: string, telemetry: Partial<UAV['telemetry']>) => void
}

export const useUAVStore = create<UAVState>((set) => ({
  uavs: INITIAL_UAVS,
  updateUAVPosition: (id, pos) =>
    set((s) => ({ uavs: s.uavs.map((u) => u.id === id ? { ...u, ...pos } : u) })),
  updateUAVTelemetry: (id, telemetry) =>
    set((s) => ({ uavs: s.uavs.map((u) => u.id === id ? { ...u, telemetry: { ...u.telemetry, ...telemetry } } : u) })),
}))
