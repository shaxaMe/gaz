interface Props {
  label: string
  value: string | number
  unit?: string
  sub?: string
  color?: string
  mono?: boolean
}

export function MetricCard({ label, value, unit, sub, color = 'var(--color-text-primary)', mono = false }: Props) {
  return (
    <div style={{
      background: 'var(--color-bg-700)', border: '1px solid var(--color-border-subtle)',
      borderRadius: 6, padding: '10px 12px',
    }}>
      <div style={{ fontSize: 10, color: 'var(--color-text-muted)', letterSpacing: '0.08em', marginBottom: 4, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color, fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', lineHeight: 1 }}>{value}</span>
        {unit && <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{unit}</span>}
      </div>
      {sub && <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 2 }}>{sub}</div>}
    </div>
  )
}
