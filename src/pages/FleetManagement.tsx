import { INITIAL_UAVS } from '../data/uavs'

const statusColor: Record<string, string> = {
  active: 'var(--color-operational)',
  standby: 'var(--color-standby)',
  offline: 'var(--color-critical)',
  returning: 'var(--color-warning)',
  emergency: 'var(--color-critical)',
}

const statusLabel: Record<string, string> = {
  active: 'Активен',
  standby: 'Ожидание',
  offline: 'Офлайн',
  returning: 'Возвращается',
  emergency: 'Экстренный',
}

function BatteryBar({ value }: { value: number }) {
  const color =
    value < 20
      ? 'var(--color-critical)'
      : value < 40
      ? 'var(--color-warning)'
      : 'var(--color-operational)'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div
        style={{
          width: 100,
          height: 6,
          background: 'var(--color-bg-500)',
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >
        <div
          style={{ width: `${value}%`, height: '100%', background: color, borderRadius: 3 }}
        />
      </div>
      <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{value}%</span>
    </div>
  )
}

export function FleetManagement() {
  const total = INITIAL_UAVS.length
  const operational = INITIAL_UAVS.filter(u => u.status === 'active').length
  const onMission = INITIAL_UAVS.filter(
    u => u.assignedMissionId !== null && u.status === 'active'
  ).length
  const standby = INITIAL_UAVS.filter(u => u.status === 'standby').length

  const stats = [
    { label: 'Всего БПЛА', value: total, color: 'var(--color-mission)' },
    { label: 'Работает', value: operational, color: 'var(--color-operational)' },
    { label: 'На задании', value: onMission, color: 'var(--color-analytics)' },
    { label: 'В ожидании', value: standby, color: 'var(--color-standby)' },
  ]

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
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Парк БПЛА</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Управление и мониторинг всех беспилотных аппаратов
        </p>
      </div>

      {/* Stats row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
          marginBottom: 24,
        }}
      >
        {stats.map(s => (
          <div key={s.label} style={cardStyle}>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
              {s.label}
            </div>
          </div>
        ))}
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
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--color-bg-600)' }}>
              {[
                'Позывной',
                'Модель',
                'Статус',
                'Батарея',
                'Сигнал',
                'Высота (м)',
                'Скорость (м/с)',
                'Маршрут',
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
            {INITIAL_UAVS.map((uav, i) => (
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
                <td
                  style={{
                    padding: '10px 12px',
                    fontSize: 13,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {uav.model}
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
                    <span>{statusLabel[uav.status] ?? uav.status}</span>
                  </div>
                </td>
                <td style={{ padding: '10px 12px', fontSize: 13 }}>
                  <BatteryBar value={uav.telemetry.battery} />
                </td>
                <td
                  style={{
                    padding: '10px 12px',
                    fontSize: 13,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {uav.telemetry.signalQuality}%
                </td>
                <td
                  style={{
                    padding: '10px 12px',
                    fontSize: 13,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {uav.telemetry.altitude}
                </td>
                <td
                  style={{
                    padding: '10px 12px',
                    fontSize: 13,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {uav.telemetry.speed}
                </td>
                <td
                  style={{
                    padding: '10px 12px',
                    fontSize: 13,
                    color: 'var(--color-text-muted)',
                  }}
                >
                  {uav.routeId}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
