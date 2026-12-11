interface Props {
  value: number
  max?: number
  color?: string
  height?: number
  showLabel?: boolean
}

export function ProgressBar({ value, max = 100, color = 'var(--color-mission)', height = 4, showLabel = false }: Props) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  const barColor = pct < 20 ? 'var(--color-critical)' : pct < 40 ? 'var(--color-warning)' : color
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height, background: 'var(--color-bg-600)', borderRadius: height / 2, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: barColor, borderRadius: height / 2, transition: 'width 0.5s ease' }} />
      </div>
      {showLabel && <span style={{ fontSize: 11, color: 'var(--color-text-muted)', minWidth: 28, textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{Math.round(pct)}%</span>}
    </div>
  )
}
