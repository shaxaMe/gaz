import { AlertTriangle, CheckCircle, Eye } from 'lucide-react'
import { PanelContainer } from './PanelContainer'
import { DataRow } from '../ui/DataRow'
import { useUIStore } from '../../store/uiStore'
import { useInspectionStore } from '../../store/inspectionStore'
import { PIPELINES } from '../../data/pipelines'
import type { AnomalyType } from '../../store/inspectionStore'

const TYPE_LABEL: Record<AnomalyType, string> = {
  gas_leak:    'Утечка газа',
  temperature: 'Тепловая аномалия',
  pressure:    'Аномалия давления',
  damage:      'Механическое повреждение',
  thermal:     'Тепловая сигнатура',
  defect:      'Дефект инфраструктуры',
}

const TYPE_DESC: Record<AnomalyType, string> = {
  gas_leak:    "Газовый датчик БПЛА обнаружил признаки утечки метана из трубопровода. Требуется срочная проверка.",
  temperature: "На поверхности трубопровода зафиксирована неожиданная тепловая аномалия. Возможна коррозия или внутренний перегрев.",
  pressure:    "Обнаружено отклонение давления в трубопроводе от нормы. Проблема может быть серьёзной.",
  damage:      "Визуальная инспекция БПЛА выявила признаки механического повреждения поверхности трубопровода.",
  thermal:     "Вблизи трубопровода зафиксирована подозрительная тепловая сигнатура. Возможна скрытая утечка или перегрев.",
  defect:      "В инфраструктуре трубопровода обнаружен конструктивный дефект или признаки износа.",
}

export function AnomalyPanel() {
  const selectedId   = useUIStore((s) => s.selectedAnomalyId)
  const anomalies    = useInspectionStore((s) => s.anomalies)
  const updateStatus = useInspectionStore((s) => s.updateAnomalyStatus)
  const anomaly      = anomalies.find((a) => a.id === selectedId)

  if (!anomaly) return null

  const pipeline     = PIPELINES.find((p) => p.id === anomaly.pipelineId)
  const color        = anomaly.severity === 'critical' ? '#ef4444' : '#f59e0b'
  const severityLabel = anomaly.severity === 'critical' ? 'КРИТИЧНО' : 'ПРЕДУПРЕЖДЕНИЕ'

  const statusColor = anomaly.status === 'active'
    ? '#ef4444'
    : anomaly.status === 'investigating'
    ? '#f59e0b'
    : '#94a3b8'
  const statusLabel = anomaly.status === 'active'
    ? 'АКТИВНО'
    : anomaly.status === 'investigating'
    ? 'ПРОВЕРЯЕТСЯ'
    : 'ЗАКРЫТО'

  return (
    <PanelContainer
      title={TYPE_LABEL[anomaly.type]}
      subtitle={severityLabel}
      icon={<AlertTriangle size={14} />}
    >
      {/* Badges */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
        <span style={{
          fontSize: 9, fontWeight: 700, letterSpacing: '0.07em',
          color, border: `1px solid ${color}44`, background: `${color}0d`,
          borderRadius: 3, padding: '2px 7px',
        }}>
          {severityLabel}
        </span>
        <span style={{
          fontSize: 9, fontWeight: 700, letterSpacing: '0.07em',
          color: statusColor, border: `1px solid ${statusColor}44`, background: `${statusColor}0d`,
          borderRadius: 3, padding: '2px 7px',
        }}>
          {statusLabel}
        </span>
        <span style={{
          fontSize: 9, fontWeight: 600, color: 'var(--color-text-muted)',
          border: '1px solid var(--color-border-subtle)', borderRadius: 3, padding: '2px 6px',
        }}>
          СИМУЛЯЦИЯ
        </span>
      </div>

      {/* Description */}
      <div style={{
        background: 'var(--color-bg-700)', border: '1px solid var(--color-border-subtle)',
        borderRadius: 5, padding: '8px 10px', marginBottom: 12,
      }}>
        <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
          {TYPE_DESC[anomaly.type]}
        </div>
      </div>

      {/* Data */}
      <div style={{ marginBottom: 12 }}>
        <DataRow label="Время обнаружения" value={new Date(anomaly.detectedAt).toLocaleTimeString('ru-RU')} />
        <DataRow label="Уверенность" value={`${anomaly.confidence}%`} mono />
        <DataRow label="Перепад температуры" value={`+${anomaly.tempDelta.toFixed(1)}°C`} mono />
        {anomaly.ppmLevel > 0 && (
          <DataRow label="Уровень газа (CH4)" value={`${anomaly.ppmLevel.toFixed(0)} ppm`} mono />
        )}
        <DataRow label="Трубопровод" value={pipeline?.name ?? anomaly.pipelineId} />
        <DataRow label="Координаты" value={`${anomaly.lat.toFixed(5)}°N  ${anomaly.lng.toFixed(5)}°E`} mono />
      </div>

      {/* Action */}
      {anomaly.status === 'active' && (
        <button
          onClick={() => updateStatus(anomaly.id, 'investigating')}
          style={{
            width: '100%', padding: '8px', borderRadius: 4,
            background: `${color}0d`, border: `1px solid ${color}44`,
            color, fontSize: 10, fontWeight: 700, letterSpacing: '0.06em',
            cursor: 'pointer', fontFamily: 'var(--font-sans)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
          }}
        >
          <Eye size={11} /> ВЗЯТЬ НА ПРОВЕРКУ
        </button>
      )}
      {anomaly.status === 'investigating' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, fontWeight: 600, color: '#f59e0b' }}>
          <CheckCircle size={11} /> На проверке
        </div>
      )}

      <div style={{
        marginTop: 12, padding: '6px 8px',
        background: 'rgba(148,163,184,0.06)',
        border: '1px solid var(--color-border-subtle)',
        borderRadius: 4, fontSize: 9, color: 'var(--color-text-muted)', lineHeight: 1.5,
      }}>
        ПРИМЕЧАНИЕ: Эти данные созданы на основе симуляции. Не реальный инцидент.
      </div>
    </PanelContainer>
  )
}
