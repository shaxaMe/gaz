import { MISSIONS } from '../data/missions'

const statusColor: Record<string, string> = {
  active: 'var(--color-operational)',
  planned: 'var(--color-mission)',
  completed: 'var(--color-standby)',
  aborted: 'var(--color-critical)',
  paused: 'var(--color-warning)',
}

const statusLabel: Record<string, string> = {
  active: 'Активна',
  planned: 'Запланирована',
  completed: 'Завершена',
  aborted: 'Отменена',
  paused: 'Приостановлена',
}

function formatTime(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString('ru-RU', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
}

export function MissionsPage() {
  const total = MISSIONS.length
  const active = MISSIONS.filter(m => m.status === 'active').length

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
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Миссии</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Просмотр и управление миссиями БПЛА
        </p>
      </div>

      {/* Summary */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div style={cardStyle}>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--color-mission)' }}>{total}</div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
            Всего миссий
          </div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--color-operational)' }}>
            {active}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
            Активных миссий
          </div>
        </div>
        <div style={cardStyle}>
          <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--color-standby)' }}>
            {total - active}
          </div>
          <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>
            Запланировано
          </div>
        </div>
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
                'ID миссии',
                'Название',
                'БПЛА',
                'Тип',
                'Статус',
                'Начало',
                'Длительность (пл.)',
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
            {MISSIONS.map((m, i) => (
              <tr
                key={m.id}
                style={{
                  background: i % 2 === 0 ? 'transparent' : 'rgba(38,48,80,0.4)',
                  borderBottom: '1px solid var(--color-border-default)',
                }}
              >
                <td
                  style={{
                    padding: '10px 12px',
                    fontSize: 13,
                    fontWeight: 700,
                    color: 'var(--color-analytics)',
                  }}
                >
                  {m.id}
                </td>
                <td style={{ padding: '10px 12px', fontSize: 13 }}>{m.name}</td>
                <td
                  style={{
                    padding: '10px 12px',
                    fontSize: 13,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {m.uavId}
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
                <td style={{ padding: '10px 12px', fontSize: 13 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: statusColor[m.status] ?? 'var(--color-standby)',
                        flexShrink: 0,
                      }}
                    />
                    <span>{statusLabel[m.status] ?? m.status}</span>
                  </div>
                </td>
                <td
                  style={{
                    padding: '10px 12px',
                    fontSize: 13,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {formatTime(m.startTime)}
                </td>
                <td
                  style={{
                    padding: '10px 12px',
                    fontSize: 13,
                    color: 'var(--color-text-secondary)',
                  }}
                >
                  {m.plannedDurationMin} мин
                </td>
                <td style={{ padding: '10px 12px', fontSize: 13 }}>
                  <span
                    style={{
                      color: m.findings > 0 ? 'var(--color-warning)' : 'var(--color-text-muted)',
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
    </div>
  )
}
