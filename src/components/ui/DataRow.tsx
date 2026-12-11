import React from 'react'

interface Props {
  label: string
  value: React.ReactNode
  mono?: boolean
}

export function DataRow({ label, value, mono = false }: Props) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
      <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{label}</span>
      <span style={{ fontSize: 12, color: 'var(--color-text-primary)', fontFamily: mono ? 'var(--font-mono)' : 'var(--font-sans)', fontWeight: 500 }}>
        {value}
      </span>
    </div>
  )
}
