import { useState, useEffect } from 'react'
import { Bell, Search, User, ChevronDown, Radio } from 'lucide-react'
import { useAlertStore } from '../../store/alertStore'
import { useUAVStore } from '../../store/uavStore'

export function Topbar() {
  const [time, setTime] = useState(new Date())
  const unreadCount = useAlertStore((s) => s.unreadCount)
  const uavs = useUAVStore((s) => s.uavs)
  const activeUAVs = uavs.filter((u) => u.status === 'active').length
  const totalUAVs = uavs.filter((u) => u.status !== 'offline').length

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const timeStr = time.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const dateStr = time.toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' })

  return (
    <div style={{
      height: 48,
      background: 'var(--color-bg-850)',
      borderBottom: '1px solid var(--color-border-subtle)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 14px',
      gap: 0,
      flexShrink: 0,
      userSelect: 'none',
    }}>
      {/* System status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 7, paddingRight: 14, borderRight: '1px solid var(--color-border-subtle)' }}>
        <div style={{
          width: 6, height: 6, borderRadius: '50%',
          background: 'var(--color-operational)',
          boxShadow: '0 0 5px var(--color-operational)',
        }} />
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-operational)' }}>
          СИСТЕМА АКТИВНА
        </span>
        <span style={{
          fontSize: 10, color: 'var(--color-text-muted)',
          background: 'var(--color-bg-700)', padding: '1px 6px',
          borderRadius: 3, border: '1px solid var(--color-border-subtle)',
          letterSpacing: '0.04em',
        }}>
          DEMO
        </span>
      </div>

      {/* Fleet status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 14px', borderRight: '1px solid var(--color-border-subtle)' }}>
        <Radio size={12} color="var(--color-mission)" />
        <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>
          <span style={{ color: 'var(--color-mission)', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{activeUAVs}</span>
          <span style={{ color: 'var(--color-text-muted)' }}>/{totalUAVs}</span>
          {' '}акт.
        </span>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 7,
        background: 'var(--color-bg-700)',
        border: '1px solid var(--color-border-default)',
        borderRadius: 5, padding: '4px 10px', width: 192,
        marginRight: 12,
      }}>
        <Search size={12} color="var(--color-text-muted)" />
        <input
          placeholder="Поиск..."
          style={{
            background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--color-text-primary)', fontSize: 12, width: '100%',
            fontFamily: 'var(--font-sans)',
          }}
        />
      </div>

      {/* Clock */}
      <div style={{ textAlign: 'right', marginRight: 12, lineHeight: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', letterSpacing: '0.03em' }}>
          {timeStr}
        </div>
        <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 2 }}>
          {dateStr}
        </div>
      </div>

      {/* Notifications */}
      <button
        style={{
          position: 'relative',
          background: 'transparent',
          border: '1px solid var(--color-border-default)',
          borderRadius: 5,
          padding: '5px 6px',
          cursor: 'pointer',
          color: unreadCount > 0 ? 'var(--color-warning)' : 'var(--color-text-secondary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginRight: 8,
        }}
      >
        <Bell size={14} />
        {unreadCount > 0 && (
          <span style={{
            position: 'absolute', top: -4, right: -4,
            background: 'var(--color-critical)', color: 'white',
            borderRadius: '50%', fontSize: 9, fontWeight: 700,
            width: 15, height: 15,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {unreadCount}
          </span>
        )}
      </button>

      {/* User profile */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 7,
        background: 'var(--color-bg-700)',
        border: '1px solid var(--color-border-default)',
        borderRadius: 5, padding: '4px 9px',
        cursor: 'pointer',
      }}>
        <div style={{
          width: 22, height: 22, borderRadius: '50%',
          background: 'var(--color-mission-muted)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <User size={12} color="white" />
        </div>
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-primary)' }}>Operator</div>
          <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginTop: 1 }}>Центральный контроль</div>
        </div>
        <ChevronDown size={11} color="var(--color-text-muted)" />
      </div>
    </div>
  )
}
