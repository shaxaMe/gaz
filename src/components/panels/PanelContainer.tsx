import React from 'react'
import { X } from 'lucide-react'
import { useUIStore } from '../../store/uiStore'

interface Props {
  title: string
  subtitle?: string
  icon?: React.ReactNode
  headerExtra?: React.ReactNode
  onClose?: () => void
  children: React.ReactNode
}

export function PanelContainer({ title, subtitle, icon, headerExtra, onClose, children }: Props) {
  const closePanel = useUIStore((s) => s.closePanel)
  const handleClose = onClose ?? closePanel

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'var(--color-bg-800)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        height: 48,
        padding: '0 14px',
        borderBottom: '1px solid var(--color-border-subtle)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        flexShrink: 0,
        background: 'var(--color-bg-850)',
      }}>
        {icon && (
          <div style={{ color: 'var(--color-mission)', flexShrink: 0, display: 'flex' }}>
            {icon}
          </div>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 12, fontWeight: 600,
            color: 'var(--color-text-primary)',
            lineHeight: 1.3,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: 10, color: 'var(--color-text-muted)', lineHeight: 1, marginTop: 1 }}>
              {subtitle}
            </div>
          )}
        </div>
        {headerExtra && (
          <div style={{ flexShrink: 0 }}>{headerExtra}</div>
        )}
        <button
          onClick={handleClose}
          title="Yopish"
          style={{
            flexShrink: 0,
            width: 26,
            height: 26,
            background: 'transparent',
            border: '1px solid var(--color-border-default)',
            borderRadius: 4,
            cursor: 'pointer',
            color: 'var(--color-text-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.15s',
            padding: 0,
          }}
        >
          <X size={12} />
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '12px 14px 16px' }}>
        {children}
      </div>
    </div>
  )
}
