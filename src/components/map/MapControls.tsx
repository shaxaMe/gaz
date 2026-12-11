import { Layers, Mountain, AlertTriangle, Building2, Plane, Wind, Plus, Minus, PlaneLanding, Shield, Activity, Zap } from 'lucide-react'
import { useMapStore } from '../../store/mapStore'
import type { MapStyleId } from '../../data/mapStyles'
import type * as maplibregl from 'maplibre-gl'

interface Props { map: maplibregl.Map }

// SVG icons for map styles
const IconMap = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 3.5L5.5 1.5L10.5 4.5L15 2.5V12.5L10.5 14.5L5.5 11.5L1 13.5V3.5Z"
      stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" fill="none"/>
    <path d="M5.5 1.5V11.5M10.5 4.5V14.5" stroke="currentColor" strokeWidth="1.2"/>
  </svg>
)

const IconSatellite = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.2" fill="none"/>
    <circle cx="8" cy="8" r="1" fill="currentColor"/>
    <path d="M8 1.5V4M8 12V14.5M1.5 8H4M12 8H14.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M3.5 3.5L5.5 5.5M10.5 10.5L12.5 12.5M3.5 12.5L5.5 10.5M10.5 5.5L12.5 3.5"
      stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
  </svg>
)

const IconDark = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.5 10A6 6 0 015.5 2.5a6 6 0 108 7.5z"
      fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
  </svg>
)

const STYLE_BUTTONS: { id: MapStyleId; label: string; icon: React.ReactNode }[] = [
  { id: 'dark',      label: 'Dark GIS',  icon: <IconDark /> },
  { id: 'street',    label: 'Street',    icon: <IconMap /> },
  { id: 'satellite', label: 'Satellite', icon: <IconSatellite /> },
]

export function MapControls({ map }: Props) {
  const is3D         = useMapStore((s) => s.is3D)
  const toggle3D     = useMapStore((s) => s.toggle3D)
  const mapStyleId   = useMapStore((s) => s.mapStyleId)
  const setMapStyle  = useMapStore((s) => s.setMapStyle)
  const showPipelines  = useMapStore((s) => s.showPipelines)
  const showCorridors  = useMapStore((s) => s.showCorridors)
  const showEvents     = useMapStore((s) => s.showEvents)
  const showFacilities = useMapStore((s) => s.showFacilities)
  const showUAVs       = useMapStore((s) => s.showUAVs)
  const showGasHeatmap   = useMapStore((s) => s.showGasHeatmap)
  const showAirports           = useMapStore((s) => s.showAirports)
  const showAirportZones       = useMapStore((s) => s.showAirportZones)
  const showInspectionProgress = useMapStore((s) => s.showInspectionProgress)
  const showAnomalies          = useMapStore((s) => s.showAnomalies)
  const toggleLayer            = useMapStore((s) => s.toggleLayer)

  const handle3DToggle = (enable3D: boolean) => {
    if (enable3D === is3D) return
    toggle3D()
    map.easeTo({ pitch: enable3D ? 45 : 0, duration: 800 })
  }

  const ToolBtn = ({
    active, onClick, title, icon,
  }: { active: boolean; onClick: () => void; title: string; icon: React.ReactNode }) => (
    <button
      onClick={onClick}
      title={title}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: 30, height: 30, border: 'none', cursor: 'pointer',
        background: active ? 'rgba(59,130,246,0.18)' : 'transparent',
        color: active ? 'var(--color-mission)' : 'var(--color-text-muted)',
        borderRadius: 4, transition: 'all 0.15s ease',
      }}
    >
      {icon}
    </button>
  )

  const DividerH = () => (
    <div style={{ height: 1, background: 'var(--color-border-subtle)', margin: '2px 4px' }} />
  )

  return (
    <>
      {/* Camera mode (2D / 3D) — top-left */}
      <div style={{
        position: 'absolute', top: 12, left: 12, zIndex: 10,
        background: 'var(--color-bg-700)',
        border: '1px solid var(--color-border-default)',
        borderRadius: 5, overflow: 'hidden', display: 'flex',
        boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
      }}>
        {(['2D', '3D'] as const).map((mode) => {
          const active = mode === '2D' ? !is3D : is3D
          return (
            <button
              key={mode}
              onClick={() => handle3DToggle(mode === '3D')}
              style={{
                padding: '5px 13px', border: 'none', cursor: 'pointer',
                fontSize: 11, fontWeight: 700, letterSpacing: '0.06em',
                background: active ? 'var(--color-mission)' : 'transparent',
                color: active ? 'white' : 'var(--color-text-muted)',
                fontFamily: 'var(--font-sans)', transition: 'all 0.15s',
              }}
            >
              {mode}
            </button>
          )
        })}
      </div>

      {/* Map style switcher — top-left, below 2D/3D */}
      <div style={{
        position: 'absolute', top: 52, left: 12, zIndex: 10,
        background: 'var(--color-bg-700)',
        border: '1px solid var(--color-border-default)',
        borderRadius: 5, overflow: 'hidden', display: 'flex',
        boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
      }}>
        {STYLE_BUTTONS.map(({ id, label, icon }) => {
          const active = mapStyleId === id
          return (
            <button
              key={id}
              onClick={() => setMapStyle(id)}
              title={label}
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '5px 10px', border: 'none', cursor: 'pointer',
                background: active ? 'rgba(59,130,246,0.22)' : 'transparent',
                color: active ? 'var(--color-mission)' : 'var(--color-text-muted)',
                fontSize: 10, fontWeight: active ? 700 : 400,
                letterSpacing: '0.05em', fontFamily: 'var(--font-sans)',
                transition: 'all 0.15s',
                borderRight: id !== 'satellite' ? '1px solid var(--color-border-subtle)' : 'none',
              }}
            >
              {icon}
              <span>{label === 'Dark GIS' ? 'GIS' : label === 'Street' ? 'MAP' : 'SAT'}</span>
            </button>
          )
        })}
      </div>

      {/* Layer + zoom toolbar — left side, above scale bar */}
      <div style={{
        position: 'absolute', bottom: 36, left: 12, zIndex: 10,
        background: 'var(--color-bg-700)',
        border: '1px solid var(--color-border-default)',
        borderRadius: 6, padding: 3,
        display: 'flex', flexDirection: 'column', gap: 1,
        boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
      }}>
        <ToolBtn active={showPipelines}   onClick={() => toggleLayer('showPipelines')}  title="Трубопроводы"       icon={<Layers size={13} />} />
        <ToolBtn active={showCorridors}   onClick={() => toggleLayer('showCorridors')}  title="Охранные зоны" icon={<Mountain size={13} />} />
        <ToolBtn active={showEvents}      onClick={() => toggleLayer('showEvents')}     title="События"       icon={<AlertTriangle size={13} />} />
        <ToolBtn active={showFacilities}  onClick={() => toggleLayer('showFacilities')} title="Объекты"      icon={<Building2 size={13} />} />
        <ToolBtn active={showUAVs}        onClick={() => toggleLayer('showUAVs')}       title="БПЛА"         icon={<Plane size={13} />} />
        <ToolBtn active={showGasHeatmap}   onClick={() => toggleLayer('showGasHeatmap')}   title="Газовая карта"       icon={<Wind size={13} />} />
        <ToolBtn active={showAirports}     onClick={() => toggleLayer('showAirports')}     title="Аэропорты"        icon={<PlaneLanding size={13} />} />
        <ToolBtn active={showAirportZones} onClick={() => toggleLayer('showAirportZones')} title="Зоны аэропортов" icon={<Shield size={13} />} />
        <ToolBtn active={showInspectionProgress} onClick={() => toggleLayer('showInspectionProgress')} title="Ход инспекции" icon={<Activity size={13} />} />
        <ToolBtn active={showAnomalies}          onClick={() => toggleLayer('showAnomalies')}          title="Аномалии"       icon={<Zap size={13} />} />

        <DividerH />

        <ToolBtn active={false} onClick={() => map.zoomIn({ duration: 300 })}  title="Приблизить" icon={<Plus size={13} />} />
        <ToolBtn active={false} onClick={() => map.zoomOut({ duration: 300 })} title="Отдалить"  icon={<Minus size={13} />} />
      </div>
    </>
  )
}
