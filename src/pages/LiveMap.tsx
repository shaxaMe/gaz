import { useState } from 'react'
import { MapWorkspace } from '../components/map/MapWorkspace'
import { UAVDetailPanel } from '../components/panels/UAVDetailPanel'
import { IncidentPanel } from '../components/panels/IncidentPanel'
import { FacilityPanel } from '../components/panels/FacilityPanel'
import { AirportPanel } from '../components/panels/AirportPanel'
import { InspectionPanel } from '../components/panels/InspectionPanel'
import { AnomalyPanel } from '../components/panels/AnomalyPanel'
import { UAVCommandPanel } from '../components/panels/UAVCommandPanel'
import { useUIStore } from '../store/uiStore'
import { useMissionStore } from '../store/missionStore'
import {
  Scenario1Pipeline,
  Scenario2Gas,
  Scenario3Facility,
} from '../components/scenarios'

type ScenarioId = 'map' | 'inspection' | 'scenario1' | 'scenario2' | 'scenario3'

const SCENARIO_BUTTONS: { id: ScenarioId; label: string }[] = [
  { id: 'map', label: 'Карта' },
  { id: 'inspection', label: 'Инспекция трубопровода' },
  { id: 'scenario1', label: 'Сценарий 1' },
  { id: 'scenario2', label: 'Сценарий 2' },
  { id: 'scenario3', label: 'Сценарий 3' },
]

export function LiveMap() {
  const activePanel    = useUIStore((s) => s.activePanel)
  const missionPhase   = useMissionStore((s) => s.phase)
  const commandMode    = missionPhase !== 'idle'
  const [activeScenario, setActiveScenario] = useState<ScenarioId>('map')

  const showPanel = commandMode || !!activePanel || activeScenario === 'inspection'

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* Map area — expands/shrinks with panel */}
      <div style={{ flex: 1, position: 'relative', minWidth: 0, overflow: 'hidden' }}>
        <MapWorkspace />

        {/* Scenario selector — top-right inside map area */}
        <div style={{
          position: 'absolute', top: 12, right: 12, zIndex: 20,
          display: 'flex', gap: 2,
          background: 'rgba(13,17,32,0.92)',
          border: '1px solid var(--color-border-default)',
          borderRadius: 6, padding: 3,
        }}>
          {SCENARIO_BUTTONS.map((btn) => {
            const isActive = activeScenario === btn.id
            return (
              <button
                key={btn.id}
                onClick={() => setActiveScenario(btn.id)}
                style={{
                  padding: '4px 10px', borderRadius: 4, border: 'none',
                  background: isActive ? 'var(--color-mission)' : 'transparent',
                  color: isActive ? '#fff' : 'var(--color-text-muted)',
                  fontSize: 11, fontWeight: isActive ? 600 : 400,
                  cursor: 'pointer', fontFamily: 'inherit',
                  transition: 'all 0.15s ease', letterSpacing: '0.02em',
                }}
              >
                {btn.label}
              </button>
            )
          })}
        </div>

        {/* Scenario overlays */}
        {activeScenario === 'scenario1' && <Scenario1Pipeline />}
        {activeScenario === 'scenario2' && <Scenario2Gas />}
        {activeScenario === 'scenario3' && <Scenario3Facility />}
      </div>

      {/* Right panel — proper flex child, pushes map, never overlays it */}
      {showPanel && (
        <div
          className="animate-panel-in"
          style={{
            width: 360,
            flexShrink: 0,
            borderLeft: '1px solid var(--color-border-subtle)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {commandMode && <UAVCommandPanel />}
          {!commandMode && activePanel === 'uav' && <UAVDetailPanel />}
          {!commandMode && activePanel === 'incident' && <IncidentPanel />}
          {!commandMode && activePanel === 'facility' && <FacilityPanel />}
          {!commandMode && activePanel === 'airport' && <AirportPanel />}
          {!commandMode && activePanel === 'anomaly' && <AnomalyPanel />}
          {!commandMode && activePanel !== 'anomaly' && activeScenario === 'inspection' && <InspectionPanel />}
        </div>
      )}
    </div>
  )
}
