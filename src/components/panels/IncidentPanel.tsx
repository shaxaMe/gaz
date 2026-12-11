import { AlertTriangle, MapPin, Clock, Radio } from 'lucide-react'
import { PanelContainer } from './PanelContainer'
import { StatusBadge } from '../ui/StatusBadge'
import { DataRow } from '../ui/DataRow'
import { useUIStore } from '../../store/uiStore'
import { useIncidentStore } from '../../store/incidentStore'
import type { IncidentStatus } from '../../types/incident'

const SEVERITY_COLOR: Record<string, string> = {
  critical: 'var(--color-critical)',
  high:     'var(--color-warning)',
  medium:   'var(--color-analytics)',
  low:      'var(--color-standby)',
}
const SEVERITY_LABEL: Record<string, string> = {
  critical: 'КРИТИЧНО', high: 'ВЫСОКИЙ', medium: 'СРЕДНИЙ', low: 'НИЗКИЙ',
}
const TYPE_LABEL: Record<string, string> = {
  'unauthorized-excavation':   'Несанкционированные раскопки',
  'pipeline-corridor-activity':'Активность в зоне трубопровода',
  'potential-gas-anomaly':     'Потенциальная газовая аномалия',
  'thermal-anomaly':           'Тепловая аномалия',
  'infrastructure-change':     'Изменение инфраструктуры',
  'vehicle-detected':          'Транспортное средство',
  'construction-activity':     'Строительные работы',
  'uav-inspection-event':      'Событие инспекции БПЛА',
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: 9, fontWeight: 700, letterSpacing: '0.1em',
      color: 'var(--color-text-muted)', textTransform: 'uppercase',
      marginBottom: 6, marginTop: 14,
    }}>
      {children}
    </div>
  )
}

export function IncidentPanel() {
  const selectedId   = useUIStore((s) => s.selectedIncidentId)
  const incidents    = useIncidentStore((s) => s.incidents)
  const updateStatus = useIncidentStore((s) => s.updateStatus)
  const incident     = incidents.find((i) => i.id === selectedId)

  if (!incident) return null

  const color = SEVERITY_COLOR[incident.severity] ?? 'var(--color-standby)'

  const ActionBtn = ({ label, status, accent }: { label: string; status: IncidentStatus; accent: string }) => (
    <button
      onClick={() => updateStatus(incident.id, status)}
      style={{
        flex: 1, padding: '7px 4px',
        border: `1px solid ${accent}44`,
        background: `${accent}0d`,
        color: accent, borderRadius: 4,
        fontSize: 10, fontWeight: 700,
        letterSpacing: '0.06em',
        cursor: 'pointer', fontFamily: 'var(--font-sans)',
        transition: 'all 0.15s',
      }}
    >
      {label}
    </button>
  )

  return (
    <PanelContainer
      title={incident.title}
      subtitle={incident.id.toUpperCase()}
      icon={<AlertTriangle size={14} />}
      headerExtra={<StatusBadge status={incident.status} />}
    >
      {/* Severity banner */}
      <div style={{
        background: `${color}0d`,
        border: `1px solid ${color}33`,
        borderRadius: 5, padding: '8px 10px',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0 }} />
        <div style={{ fontSize: 10, fontWeight: 700, color, letterSpacing: '0.07em' }}>
          {SEVERITY_LABEL[incident.severity]} УРОВЕНЬ ИНЦИДЕНТА
        </div>
      </div>

      {/* Type */}
      <SectionLabel>Тип события</SectionLabel>
      <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 2 }}>
        {TYPE_LABEL[incident.type] ?? incident.type}
      </div>

      {/* Description */}
      <SectionLabel>Описание</SectionLabel>
      <div style={{
        background: 'var(--color-bg-700)', borderRadius: 5,
        padding: '8px 10px', border: '1px solid var(--color-border-subtle)',
        fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.55,
      }}>
        {incident.description}
      </div>

      {/* Location */}
      <SectionLabel><span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={9} /> Местоположение</span></SectionLabel>
      <DataRow label="Координаты" value={`${incident.lat.toFixed(5)}°N  ${incident.lng.toFixed(5)}°E`} mono />
      {incident.distanceFromPipeline != null && (
        <DataRow label="Расстояние от трубопровода" value={`${incident.distanceFromPipeline} m`} mono />
      )}

      {/* Timeline */}
      <SectionLabel><span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={9} /> Хронология</span></SectionLabel>
      <DataRow label="Обнаружен"  value={new Date(incident.detectedAt).toLocaleString('ru-RU')} />
      <DataRow label="Обновлён" value={new Date(incident.updatedAt).toLocaleString('ru-RU')} />

      {/* UAV & confidence */}
      <SectionLabel><span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Radio size={9} /> UAV</span></SectionLabel>
      <DataRow label="UAV ID"           value={incident.uavId.toUpperCase()} mono />
      <DataRow label="Уверенность ИИ" value={`${(incident.confidence * 100).toFixed(0)}%`} mono />
      {incident.assignedTo && <DataRow label="Ответственный" value={incident.assignedTo} />}

      {/* Gas anomaly warning */}
      {incident.type === 'potential-gas-anomaly' && (
        <>
          <SectionLabel>Предупреждение</SectionLabel>
          <div style={{
            background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.28)',
            borderRadius: 5, padding: '8px 10px',
          }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-warning)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 5 }}>
              <AlertTriangle size={11} /> ТРЕБУЕТСЯ ДОПОЛНИТЕЛЬНАЯ ПРОВЕРКА
            </div>
            <div style={{ fontSize: 10, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              Эти данные не подтверждают утечку газа.
            </div>
          </div>
        </>
      )}

      {/* Actions */}
      {(incident.status === 'detected' || incident.status === 'under-review') && (
        <>
          <SectionLabel>Действия</SectionLabel>
          <div style={{ display: 'flex', gap: 5 }}>
            <ActionBtn label="ПОДТВЕРДИТЬ" status="confirmed"    accent="var(--color-critical)" />
            <ActionBtn label="НА ПРОВЕРКУ" status="under-review" accent="var(--color-warning)" />
            <ActionBtn label="ОТКЛОНИТЬ"  status="dismissed"    accent="var(--color-standby)" />
          </div>
        </>
      )}
    </PanelContainer>
  )
}
