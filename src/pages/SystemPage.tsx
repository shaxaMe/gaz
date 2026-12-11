import { INITIAL_UAVS } from '../data/uavs'

const SERVICES = [
  {
    name: 'Map Server',
    status: 'operational' as const,
    uptime: '99.98%',
    lastCheck: '14:30:05',
    detail: 'Mapbox GL JS v3.2',
  },
  {
    name: 'Data Processing',
    status: 'operational' as const,
    uptime: '99.95%',
    lastCheck: '14:30:04',
    detail: 'Real-time pipeline',
  },
  {
    name: 'UAV Comms',
    status: 'warning' as const,
    uptime: '97.4%',
    lastCheck: '14:30:06',
    detail: '1 соединение нестабильно',
  },
  {
    name: 'Alert System',
    status: 'operational' as const,
    uptime: '100%',
    lastCheck: '14:30:05',
    detail: 'Webhook + push',
  },
]

const statusColor: Record<string, string> = {
  operational: 'var(--color-operational)',
  warning: 'var(--color-warning)',
  critical: 'var(--color-critical)',
  offline: 'var(--color-standby)',
}

const statusLabel: Record<string, string> = {
  operational: 'Работает',
  warning: 'Предупреждение',
  critical: 'Критично',
  offline: 'Офлайн',
}

const uavStatusLabel: Record<string, string> = {
  active: 'Активен',
  standby: 'Ожидание',
  offline: 'Офлайн',
  returning: 'Возвращается',
  emergency: 'Экстренный',
}

export function SystemPage() {
  const cardStyle: React.CSSProperties = {
    background: 'var(--color-bg-700)',
    border: '1px solid var(--color-border-default)',
    borderRadius: 8,
    padding: 16,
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
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Состояние системы</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Мониторинг инфраструктуры и подключений БПЛА
        </p>
      </div>

      {/* Section 1: Service health cards */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 12,
            color: 'var(--color-text-secondary)',
          }}
        >
          Системные службы
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
          }}
        >
          {SERVICES.map(svc => (
            <div key={svc.name} style={cardStyle}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 10,
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700 }}>{svc.name}</div>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: statusColor[svc.status],
                    flexShrink: 0,
                    marginTop: 3,
                  }}
                />
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: statusColor[svc.status],
                  fontWeight: 600,
                  marginBottom: 8,
                }}
              >
                {statusLabel[svc.status]}
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  fontSize: 11,
                  color: 'var(--color-text-muted)',
                }}
              >
                <div>Аптайм: <span style={{ color: 'var(--color-text-secondary)' }}>{svc.uptime}</span></div>
                <div>Последняя проверка: <span style={{ color: 'var(--color-text-secondary)' }}>{svc.lastCheck}</span></div>
                <div
                  style={{
                    color:
                      svc.status === 'warning'
                        ? 'var(--color-warning)'
                        : 'var(--color-text-muted)',
                    marginTop: 2,
                  }}
                >
                  {svc.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: UAV connectivity table */}
      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 12,
            color: 'var(--color-text-secondary)',
          }}
        >
          Статус подключения БПЛА
        </div>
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
                  'Статус',
                  'Качество сигнала',
                  'Последний heartbeat',
                  'Прошивка',
                  'Батарея',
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
              {INITIAL_UAVS.map((uav, i) => {
                const signal = uav.telemetry.signalQuality
                const sigColor =
                  signal < 60
                    ? 'var(--color-critical)'
                    : signal < 80
                    ? 'var(--color-warning)'
                    : 'var(--color-operational)'
                return (
                  <tr
                    key={uav.id}
                    style={{
                      background: i % 2 === 0 ? 'transparent' : 'rgba(38,48,80,0.4)',
                      borderBottom: '1px solid var(--color-border-default)',
                    }}
                  >
                    <td style={{ padding: '10px 12px', fontSize: 13, fontWeight: 700 }}>
                      {uav.callsign}
                    </td>
                    <td style={{ padding: '10px 12px', fontSize: 13 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            background: statusColor[uav.status] ?? 'var(--color-standby)',
                            flexShrink: 0,
                          }}
                        />
                        <span>{uavStatusLabel[uav.status] ?? uav.status}</span>
                      </div>
                    </td>
                    <td style={{ padding: '10px 12px', fontSize: 13 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div
                          style={{
                            width: 80,
                            height: 5,
                            background: 'var(--color-bg-500)',
                            borderRadius: 3,
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${signal}%`,
                              height: '100%',
                              background: sigColor,
                              borderRadius: 3,
                            }}
                          />
                        </div>
                        <span style={{ fontSize: 12, color: sigColor }}>{signal}%</span>
                      </div>
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 12,
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {uav.status === 'standby' ? '—' : 'Только что'}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 12,
                        color: 'var(--color-text-secondary)',
                        fontFamily: 'monospace',
                      }}
                    >
                      v2.4.1
                    </td>
                    <td style={{ padding: '10px 12px', fontSize: 13 }}>
                      <span
                        style={{
                          color:
                            uav.telemetry.battery < 20
                              ? 'var(--color-critical)'
                              : uav.telemetry.battery < 40
                              ? 'var(--color-warning)'
                              : 'var(--color-operational)',
                          fontWeight: uav.telemetry.battery < 40 ? 600 : 400,
                        }}
                      >
                        {uav.telemetry.battery}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3: Demo environment notice */}
      <div
        style={{
          background: 'rgba(245,158,11,0.06)',
          border: '1px solid rgba(245,158,11,0.35)',
          borderRadius: 8,
          padding: '16px 20px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12,
          }}
        >
          <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>⚠</span>
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: 'var(--color-warning)',
                marginBottom: 6,
              }}
            >
              ДЕМО СРЕДА
            </div>
            <div
              style={{
                fontSize: 13,
                color: 'var(--color-text-secondary)',
                lineHeight: 1.6,
              }}
            >
              Это <strong>ДЕМО СРЕДА</strong>. Все данные симулированы. Подключение к реальной
              операционной системе не требуется. Телеметрия БПЛА, данные датчиков и события
              генерируются динамически.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
