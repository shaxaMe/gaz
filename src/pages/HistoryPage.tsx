import { useState } from 'react'
import { INCIDENTS } from '../data/incidents'

type TabKey = 'missions' | 'incidents'

const COMPLETED_MISSIONS = [
  { callsign: 'ALPHA-1', type: 'Патруль трубопровода', start: '2024-11-29T06:00:00Z', end: '2024-11-29T10:12:00Z', duration: '4 ч 12 мин', waypoints: 18, findings: 0 },
  { callsign: 'ALPHA-2', type: 'Газовый обзор', start: '2024-11-29T05:30:00Z', end: '2024-11-29T10:48:00Z', duration: '5 ч 18 мин', waypoints: 24, findings: 1 },
  { callsign: 'BETA-1', type: 'Патруль трубопровода', start: '2024-11-29T07:00:00Z', end: '2024-11-29T09:02:00Z', duration: '2 ч 02 мин', waypoints: 12, findings: 0 },
  { callsign: 'BETA-2', type: 'Газовый обзор', start: '2024-11-29T05:00:00Z', end: '2024-11-29T11:04:00Z', duration: '6 ч 04 мин', waypoints: 20, findings: 2 },
  { callsign: 'GAMMA-1', type: 'Термальная инспекция', start: '2024-11-28T04:00:00Z', end: '2024-11-28T12:04:00Z', duration: '8 ч 04 мин', waypoints: 15, findings: 1 },
  { callsign: 'GAMMA-2', type: 'RGB-съёмка', start: '2024-11-28T10:00:00Z', end: '2024-11-28T13:12:00Z', duration: '3 ч 12 мин', waypoints: 10, findings: 0 },
  { callsign: 'ALPHA-1', type: 'Патруль трубопровода', start: '2024-11-28T06:15:00Z', end: '2024-11-28T10:30:00Z', duration: '4 ч 15 мин', waypoints: 18, findings: 0 },
  { callsign: 'ALPHA-2', type: 'Газовый обзор', start: '2024-11-27T05:30:00Z', end: '2024-11-27T11:00:00Z', duration: '5 ч 30 мин', waypoints: 24, findings: 0 },
  { callsign: 'BETA-1', type: 'Патруль трубопровода', start: '2024-11-27T07:00:00Z', end: '2024-11-27T09:10:00Z', duration: '2 ч 10 мин', waypoints: 12, findings: 0 },
  { callsign: 'GAMMA-1', type: 'Термальная инспекция', start: '2024-11-26T04:00:00Z', end: '2024-11-26T12:20:00Z', duration: '8 ч 20 мин', waypoints: 15, findings: 3 },
]

function formatTime(iso: string) {
  return new Date(iso).toLocaleString('ru-RU', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const historicalIncidents = INCIDENTS.filter(
  inc => inc.status === 'dismissed' || inc.status === 'resolved'
)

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

export function HistoryPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('missions')

  function tabStyle(key: TabKey): React.CSSProperties {
    const isActive = activeTab === key
    return {
      padding: '8px 20px',
      fontSize: 13,
      fontWeight: isActive ? 600 : 400,
      borderRadius: '6px 6px 0 0',
      border: `1px solid ${isActive ? 'var(--color-border-strong)' : 'transparent'}`,
      borderBottom: isActive ? '1px solid var(--color-bg-700)' : '1px solid var(--color-border-default)',
      background: isActive ? 'var(--color-bg-700)' : 'transparent',
      color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
      cursor: 'pointer',
      marginBottom: -1,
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
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>История</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Завершённые миссии и решённые инциденты
        </p>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid var(--color-border-default)',
          marginBottom: 20,
        }}
      >
        <button style={tabStyle('missions')} onClick={() => setActiveTab('missions')}>
          История миссий
        </button>
        <button style={tabStyle('incidents')} onClick={() => setActiveTab('incidents')}>
          История инцидентов
        </button>
      </div>

      {activeTab === 'missions' && (
        <div
          style={{
            background: 'var(--color-bg-700)',
            border: '1px solid var(--color-border-default)',
            borderRadius: 8,
            overflow: 'hidden',
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-600)' }}>
                {[
                  'Позывной',
                  'Тип',
                  'Начало',
                  'Конец',
                  'Длительность',
                  'Маршрутные точки',
                  'Находки',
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
              {COMPLETED_MISSIONS.map((m, i) => (
                <tr
                  key={i}
                  style={{
                    background: i % 2 === 0 ? 'transparent' : 'rgba(38,48,80,0.4)',
                    borderBottom: '1px solid var(--color-border-default)',
                  }}
                >
                  <td style={{ padding: '10px 12px', fontSize: 13, fontWeight: 700 }}>
                    {m.callsign}
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {m.type}
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {formatTime(m.start)}
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {formatTime(m.end)}
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {m.duration}
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {m.waypoints}
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 13 }}>
                    <span
                      style={{
                        color:
                          m.findings > 0
                            ? 'var(--color-warning)'
                            : 'var(--color-text-muted)',
                        fontWeight: m.findings > 0 ? 600 : 400,
                      }}
                    >
                      {m.findings}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'incidents' && (
        <div
          style={{
            background: 'var(--color-bg-700)',
            border: '1px solid var(--color-border-default)',
            borderRadius: 8,
            overflow: 'hidden',
          }}
        >
          {historicalIncidents.length === 0 ? (
            <div
              style={{
                padding: 32,
                textAlign: 'center',
                color: 'var(--color-text-muted)',
                fontSize: 13,
              }}
            >
              Решённых или отклонённых инцидентов нет
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--color-bg-600)' }}>
                  {[
                    'Уровень',
                    'Заголовок',
                    'Статус',
                    'Обнаружен',
                    'Обновлён',
                    'БПЛА',
                    'Уверенность',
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
                {historicalIncidents.map((inc, i) => (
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
                            color:
                              severityColor[inc.severity] ?? 'var(--color-text-primary)',
                          }}
                        >
                          {severityLabel[inc.severity] ?? inc.severity}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '10px 12px', fontSize: 13 }}>{inc.title}</td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 12,
                        color:
                          inc.status === 'dismissed'
                            ? 'var(--color-text-muted)'
                            : 'var(--color-operational)',
                      }}
                    >
                      {inc.status === 'dismissed' ? 'Отклонён' : 'Решён'}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 12,
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {formatTime(inc.detectedAt)}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 12,
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {formatTime(inc.updatedAt)}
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
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 13,
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      {(inc.confidence * 100).toFixed(0)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}
