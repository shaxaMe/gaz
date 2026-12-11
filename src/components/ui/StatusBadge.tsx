interface Props {
  status: string
  size?: 'sm' | 'md'
}

const STATUS_MAP: Record<string, { label: string; color: string; bg: string }> = {
  'operational': { label: 'РАБОТАЕТ', color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
  'active': { label: 'АКТИВЕН', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
  'warning': { label: 'ПРЕДУПРЕЖДЕНИЕ', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  'critical': { label: 'КРИТИЧНО', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  'standby': { label: 'ОЖИДАНИЕ', color: '#94a3b8', bg: 'rgba(148,163,184,0.1)' },
  'offline': { label: 'ОФЛАЙН', color: '#475569', bg: 'rgba(71,85,105,0.1)' },
  'returning': { label: 'ВОЗВРАТ', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  'emergency': { label: 'ЭКСТРЕННЫЙ', color: '#ef4444', bg: 'rgba(239,68,68,0.15)' },
  'detected': { label: 'ОБНАРУЖЕН', color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
  'under-review': { label: 'НА ПРОВЕРКЕ', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
  'confirmed': { label: 'ПОДТВЕРЖДЁН', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
  'dismissed': { label: 'ОТКЛОНЁН', color: '#475569', bg: 'rgba(71,85,105,0.1)' },
  'resolved': { label: 'РЕШЁН', color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
  'nominal': { label: 'НОРМА', color: '#22c55e', bg: 'rgba(34,197,94,0.1)' },
  'maintenance': { label: 'ТЕХОБСЛУЖИВАНИЕ', color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
  'planned': { label: 'ЗАПЛАНИРОВАН', color: '#94a3b8', bg: 'rgba(148,163,184,0.1)' },
  'in-mission': { label: 'В МИССИИ', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
}

export function StatusBadge({ status, size = 'sm' }: Props) {
  const cfg = STATUS_MAP[status] ?? { label: status.toUpperCase(), color: '#94a3b8', bg: 'rgba(148,163,184,0.1)' }
  const fontSize = size === 'sm' ? 9 : 11
  const padding = size === 'sm' ? '2px 6px' : '3px 8px'
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}44`,
      borderRadius: 3, fontSize, fontWeight: 600, letterSpacing: '0.06em', padding,
      fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.color, flexShrink: 0 }} />
      {cfg.label}
    </span>
  )
}
