import { Plane, AlertTriangle, CheckCircle, HelpCircle } from 'lucide-react'
import { PanelContainer } from './PanelContainer'
import { DataRow } from '../ui/DataRow'
import { useUIStore } from '../../store/uiStore'
import { AIRPORTS_BY_ID, VERIFICATION_COLOR } from '../../data/airports'
import type { VerificationStatus, AirportType } from '../../data/airports'

const TYPE_LABEL: Record<AirportType, string> = {
  international:      'Международный аэропорт',
  domestic:           'Внутренний аэропорт',
  military_aerodrome: 'Военный аэродром',
  aerodrome:          'Аэродром',
  unknown:            'Неизвестно',
}

const VERIFICATION_LABEL: Record<VerificationStatus, string> = {
  verified:         'Подтверждено',
  approximate:      'Приблизительно',
  unverified_demo:  'Не подтверждено (Демо)',
}

function VerificationBadge({ status }: { status: VerificationStatus }) {
  const color = VERIFICATION_COLOR[status]
  const label = VERIFICATION_LABEL[status]
  const Icon = status === 'verified' ? CheckCircle : status === 'approximate' ? AlertTriangle : HelpCircle
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      fontSize: 9, fontWeight: 700, letterSpacing: '0.07em',
      color, border: `1px solid ${color}44`,
      background: `${color}0d`, borderRadius: 3, padding: '2px 7px',
    }}>
      <Icon size={9} /> {label.toUpperCase()}
    </span>
  )
}

function OperationalBadge({ status }: { status: boolean | 'unknown' }) {
  if (status === true)    return <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.07em', color: '#22c55e', border: '1px solid #22c55e44', background: '#22c55e0d', borderRadius: 3, padding: '2px 7px' }}>АКТИВЕН</span>
  if (status === false)   return <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.07em', color: '#ef4444', border: '1px solid #ef444444', background: '#ef44440d', borderRadius: 3, padding: '2px 7px' }}>ЗАКРЫТ</span>
  return <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.07em', color: '#94a3b8', border: '1px solid #94a3b844', background: '#94a3b80d', borderRadius: 3, padding: '2px 7px' }}>НЕИЗВЕСТНО</span>
}

export function AirportPanel() {
  const selectedId = useUIStore((s) => s.selectedAirportId)
  const airport = selectedId ? AIRPORTS_BY_ID[selectedId] : null

  if (!airport) return null

  return (
    <PanelContainer
      title={airport.name}
      subtitle={TYPE_LABEL[airport.type]}
      icon={<Plane size={14} />}
    >
      {/* Badges */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        <VerificationBadge status={airport.verificationStatus} />
        <OperationalBadge status={airport.operational} />
      </div>

      {/* Demo warning */}
      <div style={{
        background: 'rgba(245,158,11,0.07)',
        border: '1px solid rgba(245,158,11,0.3)',
        borderRadius: 5, padding: '8px 10px', marginBottom: 12,
        display: 'flex', gap: 7, alignItems: 'flex-start',
      }}>
        <AlertTriangle size={12} style={{ color: '#f59e0b', flexShrink: 0, marginTop: 1 }} />
        <div style={{ fontSize: 10, color: '#f59e0b', lineHeight: 1.5 }}>
          {airport.demoWarning}
        </div>
      </div>

      {/* Operational note */}
      <div style={{
        background: 'var(--color-bg-700)',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 5, padding: '8px 10px', marginBottom: 12,
      }}>
        <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
          {airport.operationalNote}
        </div>
      </div>

      {/* Data rows */}
      <div>
        {airport.icao && <DataRow label="ICAO" value={airport.icao} mono />}
        {airport.iata && <DataRow label="IATA" value={airport.iata} mono />}
        <DataRow label="Координаты" value={`${airport.lat.toFixed(4)}°N  ${airport.lng.toFixed(4)}°E`} mono />
        <DataRow label="Источник" value={airport.source} />
        <DataRow label="Статус проверки" value={VERIFICATION_LABEL[airport.verificationStatus]} />
      </div>

      {/* Footer note */}
      <div style={{
        marginTop: 16, padding: '8px 10px',
        background: 'rgba(148,163,184,0.06)',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 4,
        fontSize: 9, color: 'var(--color-text-muted)', lineHeight: 1.5,
        letterSpacing: '0.03em',
      }}>
        ПРИМЕЧАНИЕ: Эти данные предназначены только для демонстрации. Для реальных полётов используйте официальные данные воздушного пространства Узбекистана (ГА УЗДУНРОБИТА).
      </div>
    </PanelContainer>
  )
}
