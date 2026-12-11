import { PIPELINES } from '../data/pipelines'

const segStatusColor: Record<string, string> = {
  nominal: 'var(--color-operational)',
  warning: 'var(--color-warning)',
  critical: 'var(--color-critical)',
}

const segStatusLabel: Record<string, string> = {
  nominal: 'Норма',
  warning: 'Предупреждение',
  critical: 'Критично',
}

const pipelineStatusColor: Record<string, string> = {
  operational: 'var(--color-operational)',
  warning: 'var(--color-warning)',
  critical: 'var(--color-critical)',
}

export function PipelineMonitor() {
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
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Мониторинг трубопровода</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Состояние магистральных трубопроводов и контроль сегментов
        </p>
      </div>

      {/* Pipeline summary cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 16,
          marginBottom: 24,
        }}
      >
        {PIPELINES.map(pl => {
          const nominalCount = pl.segments.filter(s => s.status === 'nominal').length
          const warningCount = pl.segments.filter(s => s.status === 'warning').length
          const criticalCount = pl.segments.filter(s => s.status === 'critical').length
          return (
            <div key={pl.id} style={cardStyle}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 12,
                }}
              >
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{pl.name}</div>
                  <div
                    style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}
                  >
                    {pl.operator}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: pipelineStatusColor[pl.status] ?? 'var(--color-standby)',
                    }}
                  />
                  <span style={{ fontSize: 12, color: pipelineStatusColor[pl.status] }}>
                    {pl.status === 'operational' ? 'Работает' : 'Предупреждение'}
                  </span>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 8,
                }}
              >
                {[
                  { label: 'Длина', value: `${pl.totalLengthKm} км` },
                  { label: 'Сегменты', value: pl.segments.length },
                  { label: 'Норма', value: nominalCount, color: 'var(--color-operational)' },
                  { label: 'Предупреждения', value: warningCount, color: 'var(--color-warning)' },
                ].map(item => (
                  <div
                    key={item.label}
                    style={{
                      background: 'var(--color-bg-600)',
                      borderRadius: 6,
                      padding: '8px 10px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        color: (item as { color?: string }).color ?? 'var(--color-text-primary)',
                      }}
                    >
                      {item.value}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: 'var(--color-text-muted)',
                        marginTop: 2,
                      }}
                    >
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
              {criticalCount > 0 && (
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 12,
                    color: 'var(--color-critical)',
                    fontWeight: 600,
                  }}
                >
                  ⚠ {criticalCount} критических сегмента
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Segments table */}
      <div
        style={{
          background: 'var(--color-bg-700)',
          border: '1px solid var(--color-border-default)',
          borderRadius: 8,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '12px 16px',
            borderBottom: '1px solid var(--color-border-default)',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          Сегменты трубопровода
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--color-bg-600)' }}>
              {[
                'ID сегмента',
                'Трубопровод',
                'Диапазон (км)',
                'Материал',
                'Статус',
                'Последняя проверка',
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
            {PIPELINES.flatMap((pl, pi) =>
              pl.segments.map((seg, si) => {
                const rowIdx = pi * 10 + si
                return (
                  <tr
                    key={seg.id}
                    style={{
                      background:
                        rowIdx % 2 === 0 ? 'transparent' : 'rgba(38,48,80,0.4)',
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
                      {seg.id}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 13,
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      {pl.name}
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 13,
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      {seg.startKm}–{seg.endKm} km
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 13,
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {seg.material}
                    </td>
                    <td style={{ padding: '10px 12px', fontSize: 13 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            background:
                              segStatusColor[seg.status] ?? 'var(--color-standby)',
                            flexShrink: 0,
                          }}
                        />
                        <span
                          style={{
                            color:
                              segStatusColor[seg.status] ?? 'var(--color-text-primary)',
                          }}
                        >
                          {segStatusLabel[seg.status] ?? seg.status}
                        </span>
                      </div>
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        fontSize: 13,
                        color: 'var(--color-text-muted)',
                      }}
                    >
                      {seg.lastInspected}
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
