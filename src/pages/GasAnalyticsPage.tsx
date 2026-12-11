import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { GAS_READINGS } from '../data/gasReadings'

// Generate 24-hour CH4 chart data with spike at hours 7-9
const chartData = Array.from({ length: 24 }, (_, h) => {
  const isSpike = h >= 7 && h <= 9
  const base = isSpike ? 4.5 + Math.random() * 2.6 : 1.6 + Math.random() * 0.8
  return {
    hour: `${String(h).padStart(2, '0')}:00`,
    ch4: parseFloat(base.toFixed(2)),
  }
})
// Ensure the spike peak is 7.1 at hour 8
chartData[8].ch4 = 7.1

export function GasAnalyticsPage() {
  const anomalies = GAS_READINGS.filter(r => r.anomalyDetected)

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
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Анализ газа</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Мониторинг концентрации CH4, H2S и CO2 и анализ аномалий
        </p>
      </div>

      {/* Metric cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          marginBottom: 24,
        }}
      >
        {[
          { label: 'Измерений сегодня', value: 70, color: 'var(--color-analytics)' },
          { label: 'Аномалий обнаружено', value: anomalies.length || 1, color: 'var(--color-warning)' },
          { label: 'Макс. CH4 (ppm)', value: '7.1', color: 'var(--color-critical)' },
        ].map(s => (
          <div key={s.label} style={cardStyle}>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
            <div
              style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ ...cardStyle, marginBottom: 24 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 600 }}>Концентрация CH4 (24 часа)</div>
          <div
            style={{
              fontSize: 10,
              background: 'var(--color-bg-500)',
              border: '1px solid var(--color-border-strong)',
              borderRadius: 4,
              padding: '2px 8px',
              color: 'var(--color-text-muted)',
              letterSpacing: 1,
            }}
          >
            ДЕМО ДАННЫЕ
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={chartData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="ch4Gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-default)" />
            <XAxis
              dataKey="hour"
              tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }}
              axisLine={{ stroke: 'var(--color-border-default)' }}
              tickLine={false}
              interval={3}
            />
            <YAxis
              tick={{ fill: 'var(--color-text-muted)', fontSize: 11 }}
              axisLine={{ stroke: 'var(--color-border-default)' }}
              tickLine={false}
              domain={[0, 8]}
              unit=" ppm"
            />
            <Tooltip
              contentStyle={{
                background: 'var(--color-bg-600)',
                border: '1px solid var(--color-border-strong)',
                borderRadius: 6,
                color: 'var(--color-text-primary)',
                fontSize: 12,
              }}
              formatter={(v: number) => [`${v} ppm`, 'CH4']}
            />
            <Area
              type="monotone"
              dataKey="ch4"
              stroke="#06b6d4"
              strokeWidth={2}
              fill="url(#ch4Gradient)"
              dot={false}
              activeDot={{ r: 4, fill: '#06b6d4' }}
            />
          </AreaChart>
        </ResponsiveContainer>
        {/* Threshold line legend */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            marginTop: 8,
            fontSize: 11,
            color: 'var(--color-text-muted)',
          }}
        >
          <span>
            <span
              style={{
                display: 'inline-block',
                width: 12,
                height: 2,
                background: '#06b6d4',
                verticalAlign: 'middle',
                marginRight: 4,
              }}
            />
            CH4 (ppm)
          </span>
          <span>
            <span
              style={{
                display: 'inline-block',
                width: 12,
                height: 2,
                background: 'var(--color-warning)',
                verticalAlign: 'middle',
                marginRight: 4,
                borderTop: '1px dashed var(--color-warning)',
              }}
            />
            Пороговое значение: 3.0 ppm
          </span>
        </div>
      </div>

      {/* Anomaly readings table */}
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
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--color-warning)',
            }}
          />
          Аномальные показания
          <span
            style={{
              fontSize: 11,
              background: 'rgba(245,158,11,0.15)',
              color: 'var(--color-warning)',
              borderRadius: 4,
              padding: '1px 6px',
            }}
          >
            {anomalies.length} шт.
          </span>
        </div>
        {anomalies.length === 0 ? (
          <div
            style={{
              padding: 24,
              textAlign: 'center',
              color: 'var(--color-text-muted)',
              fontSize: 13,
            }}
          >
            Аномальных показаний не обнаружено
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-600)' }}>
                {['Время', 'Местоположение (lat/lng)', 'CH4 (ppm)', 'БПЛА', 'Уверенность'].map(h => (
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
              {anomalies.map((r, i) => (
                <tr
                  key={r.id}
                  style={{
                    background: i % 2 === 0 ? 'transparent' : 'rgba(38,48,80,0.4)',
                    borderBottom: '1px solid var(--color-border-default)',
                  }}
                >
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {new Date(r.timestamp).toLocaleTimeString('ru-RU', {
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
                    {r.lat.toFixed(4)}, {r.lng.toFixed(4)}
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 13 }}>
                    <span
                      style={{
                        fontWeight: 700,
                        color:
                          r.ch4Ppm > 5
                            ? 'var(--color-critical)'
                            : r.ch4Ppm > 3
                            ? 'var(--color-warning)'
                            : 'var(--color-text-primary)',
                      }}
                    >
                      {r.ch4Ppm}
                    </span>
                  </td>
                  <td
                    style={{
                      padding: '10px 12px',
                      fontSize: 13,
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {r.uavId}
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 13 }}>
                    <span
                      style={{
                        color:
                          r.anomalyConfidence > 0.8
                            ? 'var(--color-critical)'
                            : 'var(--color-warning)',
                      }}
                    >
                      {(r.anomalyConfidence * 100).toFixed(0)}%
                    </span>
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
