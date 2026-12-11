import { useIncidentStore } from '../../store/incidentStore'
import { useUIStore } from '../../store/uiStore'
import type { IncidentStatus } from '../../types/incident'

const PIPELINE_TYPES = ['unauthorized-excavation', 'vehicle-detected', 'construction-activity'] as const

function severityColor(severity: string): string {
  switch (severity) {
    case 'critical': return 'var(--color-critical)'
    case 'high': return '#f97316'
    case 'medium': return 'var(--color-warning)'
    case 'low': return 'var(--color-operational)'
    default: return 'var(--color-text-muted)'
  }
}

function statusToStep(status: IncidentStatus): number {
  switch (status) {
    case 'detected': return 0
    case 'under-review': return 1
    case 'confirmed': return 2
    default: return 0
  }
}

const STEPS = ['ОБНАРУЖЕНО', 'НА РАССМОТРЕНИИ', 'ПОДТВЕРЖДЕНО']

export function Scenario1Pipeline() {
  const incidents = useIncidentStore((s) => s.incidents)
  const updateStatus = useIncidentStore((s) => s.updateStatus)
  const openPanel = useUIStore((s) => s.openPanel)

  const incident = incidents.find((inc) =>
    PIPELINE_TYPES.includes(inc.type as typeof PIPELINE_TYPES[number])
  )

  if (!incident) {
    return (
      <div style={cardStyle}>
        <div style={headerStyle}>
          <span style={titleStyle}>СЦЕНАРИЙ 1 — ОХРАННАЯ ЗОНА ТРУБОПРОВОДА</span>
          <span style={demoBadgeStyle}>ДЕМО СРЕДА</span>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 12, padding: '12px 0' }}>
          Соответствующий инцидент не найден.
        </p>
      </div>
    )
  }

  const currentStep = statusToStep(incident.status as IncidentStatus)
  const distance = incident.distanceFromPipeline ?? 45
  const confidence = Math.round(incident.confidence * 100)

  return (
    <div style={cardStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <span style={titleStyle}>СЦЕНАРИЙ 1 — ОХРАННАЯ ЗОНА ТРУБОПРОВОДА</span>
        <span style={demoBadgeStyle}>ДЕМО СРЕДА</span>
      </div>

      {/* Incident card */}
      <div style={incidentCardStyle}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ color: 'var(--color-text-primary)', fontSize: 13, fontWeight: 600, lineHeight: 1.3, flex: 1, marginRight: 8 }}>
            {incident.title}
          </span>
          <span style={{
            fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 3,
            background: severityColor(incident.severity) + '22',
            color: severityColor(incident.severity),
            border: `1px solid ${severityColor(incident.severity)}55`,
            textTransform: 'uppercase' as const, letterSpacing: '0.05em', whiteSpace: 'nowrap' as const,
          }}>
            {incident.severity}
          </span>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <span style={{ color: 'var(--color-text-secondary)', fontSize: 11 }}>
            {distance} м от трубопровода
          </span>
          <span style={{ color: 'var(--color-text-secondary)', fontSize: 11 }}>
            Уверенность: <span style={{ color: 'var(--color-warning)', fontWeight: 600 }}>{confidence}%</span>
          </span>
        </div>
      </div>

      {/* Status flow */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, margin: '10px 0' }}>
        {STEPS.map((step, i) => (
          <div key={step} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
            <div style={{
              padding: '4px 8px', borderRadius: 4, fontSize: 9, fontWeight: 700,
              letterSpacing: '0.04em', whiteSpace: 'nowrap' as const,
              background: i === currentStep ? 'var(--color-warning)22' : 'var(--color-bg-600)',
              color: i === currentStep ? 'var(--color-warning)' : 'var(--color-text-muted)',
              border: `1px solid ${i === currentStep ? 'var(--color-warning)' : 'var(--color-border-default)'}`,
            }}>
              {step}
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ flex: 1, height: 1, background: 'var(--color-border-default)', margin: '0 2px' }} />
            )}
          </div>
        ))}
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
        <button
          onClick={() => updateStatus(incident.id, 'confirmed')}
          style={btnStyle('#22c55e')}
        >
          Подтвердить
        </button>
        <button
          onClick={() => openPanel('incident', incident.id)}
          style={btnStyle('#3b82f6')}
        >
          Проверить
        </button>
        <button
          onClick={() => updateStatus(incident.id, 'dismissed')}
          style={btnStyle('#64748b')}
        >
          Отклонить
        </button>
      </div>

      {/* Bottom note */}
      <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px solid var(--color-border-default)' }}>
        <span style={{ color: 'var(--color-text-muted)', fontSize: 10 }}>
          ⚠ ДЕМО ДАННЫЕ — Не реальные инциденты
        </span>
      </div>
    </div>
  )
}

const cardStyle: React.CSSProperties = {
  position: 'absolute',
  bottom: 24,
  left: 24,
  width: 400,
  background: 'var(--color-bg-800)',
  border: '1px solid var(--color-border-default)',
  borderRadius: 8,
  padding: '14px 16px',
  zIndex: 100,
  boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
}

const headerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 10,
}

const titleStyle: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: '0.08em',
  color: 'var(--color-warning)',
  fontVariant: 'small-caps',
  textTransform: 'uppercase',
}

const demoBadgeStyle: React.CSSProperties = {
  fontSize: 9,
  fontWeight: 700,
  padding: '2px 6px',
  borderRadius: 3,
  background: '#f97316',
  color: '#fff',
  letterSpacing: '0.05em',
}

const incidentCardStyle: React.CSSProperties = {
  background: 'var(--color-bg-700)',
  border: '1px solid var(--color-border-default)',
  borderRadius: 6,
  padding: '10px 12px',
}

function btnStyle(color: string): React.CSSProperties {
  return {
    flex: 1,
    padding: '7px 0',
    borderRadius: 5,
    border: `1px solid ${color}55`,
    background: `${color}18`,
    color: color,
    fontSize: 11,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background 0.15s',
  }
}
