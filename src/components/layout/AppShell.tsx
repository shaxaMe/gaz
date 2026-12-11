import { Outlet } from 'react-router-dom'
import { useUIStore } from '../../store/uiStore'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function AppShell() {
  const sidebarCollapsed = useUIStore((s) => s.sidebarCollapsed)

  return (
    <div style={{
      display: 'grid',
      gridTemplateRows: '48px 1fr',
      gridTemplateColumns: sidebarCollapsed ? '52px 1fr' : '220px 1fr',
      height: '100dvh',
      overflow: 'hidden',
      transition: 'grid-template-columns 0.2s ease',
      background: 'var(--color-bg-900)',
    }}>
      <div style={{ gridColumn: '1 / -1', gridRow: '1' }}>
        <Topbar />
      </div>
      <div style={{ gridColumn: '1', gridRow: '2', overflow: 'hidden' }}>
        <Sidebar />
      </div>
      <div style={{ gridColumn: '2', gridRow: '2', overflow: 'hidden', position: 'relative' }}>
        <Outlet />
      </div>
    </div>
  )
}
