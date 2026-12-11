import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ReferenceLine, ResponsiveContainer,
} from 'recharts'

const CH4_DATA = [
  { time: '08:00', ch4: 1.8 },
  { time: '08:03', ch4: 1.7 },
  { time: '08:06', ch4: 2.0 },
  { time: '08:09', ch4: 1.9 },
  { time: '08:12', ch4: 1.6 },
  { time: '08:15', ch4: 2.1 },
  { time: '08:18', ch4: 2.3 },
  { time: '08:21', ch4: 1.8 },
  { time: '08:24', ch4: 2.2 },
  { time: '08:27', ch4: 2.0 },
  { time: '08:30', ch4: 1.9 },
  { time: '08:33', ch4: 2.4 },
  { time: '08:36', ch4: 4.2 },
  { time: '08:39', ch4: 5.8 },
  { time: '08:42', ch4: 7.1 },
  { time: '08:45', ch4: 6.3 },
  { time: '08:48', ch4: 4.9 },
  { time: '08:51', ch4: 3.1 },
  { time: '08:54', ch4: 2.6 },
  { time: '08:57', ch4: 2.2 },
]

interface TooltipPayload {
  value: number
}

interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipPayload[]
  label?: string
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#0f172a', border: '1px solid #334155',
      borderRadius: 4, padding: '5px 9px', fontSize: 11,
      color: 'var(--color-text-primary)',
    }}>
      <div style={{ color: '#64748b', marginBottom: 2 }}>{label}</div>
      <div><span style={{ color: '#06b6d4' }}>CH4: </span>{payload[0].value} ppm</div>
    </div>
  )
}

export function Scenario2Gas() {
  return (
    <div style={cardStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <span style={titleStyle}>СЦЕНАРИЙ 2 — АНАЛИЗ ГАЗА</span>
        <span style={demoBadgeStyle}>ДЕМО СРЕДА</span>
      </div>

      {/* Anomaly warning */}
      <div style={anomalyBoxStyle}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ color: 'var(--color-text-primary)', fontSize: 12, fontWeight: 700, marginBottom: 3 }}>
              ПОТЕНЦИАЛЬНАЯ ГАЗОВАЯ АНОМАЛИЯ
            </div>
            <div style={{ color: 'var(--color-text-muted)', fontSize: 11 }}>
              ТРЕБУЕТСЯ ДОПОЛНИТЕЛЬНАЯ ПРОВЕРКА
            </div>
          </div>
          <div style={{
            background: 'var(--color-warning)22',
            border: '1px solid var(--color-warning)55',
            color: 'var(--color-warning)',
            borderRadius: 4, padding: '3px 8px',
            fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap' as const,
          }}>
            78%
          </div>
        </div>
      </div>

      {/* Chart */}
      <div style={{ marginTop: 10 }}>
        <div style={{ color: 'var(--color-text-muted)', fontSize: 10, marginBottom: 4, letterSpacing: '0.05em' }}>
          КОНЦЕНТРАЦИЯ CH4 (ppm)
        </div>
        <div style={{ height: 120, background: 'var(--color-bg-700)', borderRadius: 5, padding: '6px 2px 2px 2px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={CH4_DATA} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
              <XAxis
                dataKey="time"
                tick={{ fill: '#64748b', fontSize: 10 }}
                tickLine={false}
                axisLine={{ stroke: '#1e293b' }}
                interval={4}
              />
              <YAxis
                tick={{ fill: '#64748b', fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                domain={[0, 8]}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine
                y={3.5}
                stroke="#f59e0b"
                strokeDasharray="4 2"
                label={{ value: 'Порог', fill: '#f59e0b', fontSize: 10, position: 'right' }}
              />
              <Line
                type="monotone"
                dataKey="ch4"
                stroke="#06b6d4"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 3, fill: '#06b6d4' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Metrics row */}
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        {[
          { label: 'CH4 макс', value: '7.1 ppm', color: 'var(--color-critical)' },
          { label: 'Зона аномалии', value: '420 m', color: 'var(--color-analytics)' },
          { label: 'UAV', value: 'BETA-2', color: 'var(--color-operational)' },
        ].map((m) => (
          <div key={m.label} style={metricCellStyle}>
            <div style={{ color: 'var(--color-text-muted)', fontSize: 10, marginBottom: 3 }}>{m.label}</div>
            <div style={{ color: m.color, fontSize: 14, fontWeight: 700, fontFamily: 'monospace' }}>{m.value}</div>
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px solid var(--color-border-default)' }}>
        <span style={{ color: 'var(--color-text-muted)', fontSize: 10 }}>
          ⚠ ДЕМО ДАННЫЕ — Не реальная утечка газа
        </span>
      </div>
    </div>
  )
}

const cardStyle: React.CSSProperties = {
  position: 'absolute',
  bottom: 24,
  left: 24,
  width: 440,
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
  color: 'var(--color-analytics)',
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

const anomalyBoxStyle: React.CSSProperties = {
  background: 'var(--color-bg-700)',
  borderLeft: '3px solid var(--color-warning)',
  borderRadius: '0 5px 5px 0',
  padding: '9px 12px',
}

const metricCellStyle: React.CSSProperties = {
  flex: 1,
  background: 'var(--color-bg-700)',
  border: '1px solid var(--color-border-default)',
  borderRadius: 6,
  padding: '8px 10px',
}
