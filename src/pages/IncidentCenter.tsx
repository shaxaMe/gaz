import { useState } from 'react'
import { useIncidentStore } from '../store/incidentStore'
import { useUIStore } from '../store/uiStore'
import type { IncidentSeverity, IncidentStatus } from '../types/incident'

const severityColor: Record<string, string> = {
  critical: 'var(--color-critical)',
  high: '#f97316',
  medium: 'var(--color-warning)',
  low: 'var(--color-standby)',
}

const severityLabel: Record<string, string> = {
  critical: 'Критично',
  high: 'Высокий',
  medium: 'Средний',
  low: 'Низкий',
}

const statusLabel: Record<string, string> = {
  detected: 'Обнаружен',
  'under-review': 'На рассмотрении',
  confirmed: 'Подтверждён',
  dismissed: 'Отклонён',
  resolved: 'Решён',
}

type SevFilter = 'all' | IncidentSeverity
type StatFilter = 'all' | IncidentStatus

export function IncidentCenter() {
  const { incidents } = useIncidentStore()
  const { openPanel } = useUIStore()

  const [sevFilter, setSevFilter] = useState<SevFilter>('all')
  const [statFilter, setStatFilter] = useState<StatFilter>('all')

  const filtered = incidents.filter(inc => {
    const sevOk = sevFilter === 'all' || inc.severity === sevFilter
    const statOk = statFilter === 'all' || inc.status === statFilter
    return sevOk && statOk
  })

  const sevButtons: { key: SevFilter; label: string }[] = [
    { key: 'all', label: 'Все' },
    { key: 'critical', label: 'Критично' },
    { key: 'high', label: 'Высокий' },
    { key: 'medium', label: 'Средний' },
    { key: 'low', label: 'Низкий' },
  ]

  const statButtons: { key: StatFilter; label: string }[] = [
    { key: 'all', label: 'Все' },
    { key: 'detected', label: 'Обнаружен' },
    { key: 'under-review', label: 'На рассмотрении' },
    { key: 'confirmed', label: 'Подтверждён' },
    { key: 'dismissed', label: 'Отклонён' },
  ]

  function btnStyle(active: boolean): React.CSSProperties {
    return {
      padding: '5px 12px',
      fontSize: 12,
      borderRadius: 6,
      border: `1px solid ${active ? 'var(--color-border-strong)' : 'var(--color-border-default)'}`,
      background: active ? 'var(--color-bg-500)' : 'var(--color-bg-700)',
      color: active ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
    }
  }

  return (
    <div
      style={{
        padding: '24px',
        height: '100%',
        overflowY: 'auto',
        color: 'var(--color-text-primary)',
      }}
    >
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Центр инцидентов</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Просмотр, фильтрация и управление всеми инцидентами
        </p>
      </div>

      {/* Filters */}
      <div
        style={{
          background: 'var(--color-bg-700)',
          border: '1px solid var(--color-border-default)',
          borderRadius: 8,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <div style={{ marginBottom: 10 }}>
          <div
            style={{
              fontSize: 11,
              textTransform: 'uppercase',
              color: 'var(--color-text-muted)',
              marginBottom: 8,
              letterSpacing: 0.5,
            }}
          >
            Уровень серьёзности
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {sevButtons.map(b => (
              <button
                key={b.key}
                style={btnStyle(sevFilter === b.key)}
                onClick={() => setSevFilter(b.key)}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div
            style={{
              fontSize: 11,
              textTransform: 'uppercase',
              color: 'var(--color-text-muted)',
              marginBottom: 8,
              letterSpacing: 0.5,
            }}
          >
            Статус
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {statButtons.map(b => (
              <button
                key={b.key}
                style={btnStyle(statFilter === b.key)}
                onClick={() => setStatFilter(b.key)}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <div
        style={{
          fontSize: 12,
          color: 'var(--color-text-muted)',
          marginBottom: 12,
        }}
      >
        {filtered.length} инцидентов найдено
      </div>

      {/* Table */}
      <div
        style={{
          background: 'var(--color-bg-700)',
          border: '1px solid var(--color-border-default)',
          borderRadius: 8,
          overflow: 'hidden',
        }}
      >
        {filtered.length === 0 ? (
          <div
            style={{
              padding: 32,
              textAlign: 'center',
              color: 'var(--color-text-muted)',
              fontSize: 13,
            }}
          >
            Инциденты не найдены
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-600)' }}>
                {[
                  'Уровень',
                  'Тип',
                  'Заголовок',
                  'Статус',
                  'Время',
                  'Местоположение',
                  'БПЛА',
                  'Действие',
                ].map(h => (
                  <th
                    key={h}
                    style={{
                      padding: '8px 12px',
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      color: 'var(--color-text-muted)',
                      textAlign: 'left',
                      fontWeight: 600,
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((inc, i) => (
                <tr
                  key={inc.id}
                  style={{
                    background: i % 2 === 0 ? 'transparent' : 'rgba(38,48,80,0.4)',
                    borderBottom: '1px solid var(--color-border-default)',
                  }}
                >
                  <td style={{ padding: '10px 12px', fontSize: 13 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background:
                            severityColor[inc.severity] ?? 'var(--color-standby)',
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          color: severityColor[inc.severity] ?? 'var(--color-text-primary)',
                          fontWeight: 600,
                        }}
                      >
                        {severityLabel[inc.severity] ?? inc.severity}
                      </span>
                    </div>
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 12,
                      color: 'var(--color-text-muted)',
                      maxWidth: 120,
                    }}
                  >
                    {inc.type}
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 13 }}>{inc.title}</td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 12,
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {statusLabel[inc.status] ?? inc.status}
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 12,
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {new Date(inc.detectedAt).toLocaleString('ru-RU', {
                      month: '2-digit',
                      day: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 12,
                      color: 'var(--color-text-muted)',
                      fontFamily: 'monospace',
                    }}
                  >
                    {inc.lat.toFixed(3)},{inc.lng.toFixed(3)}
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {inc.uavId}
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 13 }}>
                    <button
                      onClick={() => openPanel('incident', inc.id)}
                      style={{
                        padding: '4px 10px',
                        fontSize: 12,
                        borderRadius: 5,
                        border: '1px solid var(--color-border-strong)',
                        background: 'var(--color-bg-500)',
                        color: 'var(--color-text-primary)',
                        cursor: 'pointer',
                      }}
                    >
                      Просмотр
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
