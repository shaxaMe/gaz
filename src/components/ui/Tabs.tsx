import React from 'react'

interface Tab {
  id: string
  label: string
  icon?: React.ReactNode
}

interface Props {
  tabs: Tab[]
  active: string
  onChange: (id: string) => void
}

export function Tabs({ tabs, active, onChange }: Props) {
  return (
    <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border-subtle)', gap: 0 }}>
      {tabs.map((tab) => {
        const isActive = tab.id === active
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px',
              background: 'transparent', border: 'none', borderBottom: isActive ? '2px solid var(--color-mission)' : '2px solid transparent',
              color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
              fontSize: 12, fontWeight: isActive ? 600 : 400, cursor: 'pointer',
              fontFamily: 'var(--font-sans)', transition: 'all 0.15s ease',
              marginBottom: -1,
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
