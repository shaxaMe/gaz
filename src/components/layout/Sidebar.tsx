import { NavLink, useLocation } from 'react-router-dom'
import {
  Map, Radio, Route, Layers, Activity, Building2,
  AlertTriangle, Clock, FileText, Server, Settings,
  ChevronLeft, ChevronRight, Zap, Box,
} from 'lucide-react'
import { useUIStore } from '../../store/uiStore'
import { useIncidentStore } from '../../store/incidentStore'

type NavItem = {
  to: string
  icon: React.ReactNode
  label: string
  badge?: number
}

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed)
  const toggle = useUIStore((s) => s.toggleSidebar)
  const incidents = useIncidentStore((s) => s.incidents)
  const pendingCount = incidents.filter((i) => i.status === 'detected' || i.status === 'under-review').length
  const location = useLocation()

  const sections: { label: string; items: NavItem[] }[] = [
    {
      label: 'УПРАВЛЕНИЕ',
      items: [
        { to: '/',          icon: <Map size={15} />,           label: 'Карта' },
        { to: '/fleet',     icon: <Radio size={15} />,         label: 'Парк БПЛА' },
        { to: '/missions',  icon: <Route size={15} />,         label: 'Миссии' },
        { to: '/twin',      icon: <Box size={15} />,           label: 'Цифр. двойник' },
      ],
    },
    {
      label: 'МОНИТОРИНГ',
      items: [
        { to: '/pipeline',   icon: <Layers size={15} />,   label: 'Трубопроводы' },
        { to: '/gas',        icon: <Activity size={15} />, label: 'Анализ газа' },
        { to: '/facilities', icon: <Building2 size={15} />, label: 'Объекты' },
      ],
    },
    {
      label: 'АНАЛИТИКА',
      items: [
        { to: '/incidents', icon: <AlertTriangle size={15} />, label: 'Инциденты', badge: pendingCount },
        { to: '/history',   icon: <Clock size={15} />,         label: 'История' },
        { to: '/reports',   icon: <FileText size={15} />,      label: 'Отчёты' },
      ],
    },
    {
      label: 'СИСТЕМА',
      items: [
        { to: '/system',   icon: <Server size={15} />,   label: 'Система' },
        { to: '/settings', icon: <Settings size={15} />, label: 'Настройки' },
      ],
    },
  ]

  return (
    <div style={{
      width: collapsed ? 52 : 220,
      height: '100%',
      background: 'var(--color-bg-850)',
      borderRight: '1px solid var(--color-border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      transition: 'width 0.2s ease',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{
        height: 48,
        display: 'flex',
        alignItems: 'center',
        padding: collapsed ? '0 10px' : '0 14px',
        borderBottom: '1px solid var(--color-border-subtle)',
        gap: 9,
        flexShrink: 0,
        justifyContent: collapsed ? 'center' : 'flex-start',
      }}>
        <div style={{
          width: 26, height: 26, borderRadius: 5,
          background: 'linear-gradient(135deg, #1d4ed8, #06b6d4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Zap size={13} color="white" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '0.07em', lineHeight: 1.2 }}>
              БПЛА КОНТРОЛЬ
            </div>
            <div style={{ fontSize: 9, color: 'var(--color-text-muted)', letterSpacing: '0.04em', lineHeight: 1 }}>
              ПРОМЫШЛЕННЫЙ МОНИТОРИНГ
            </div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '6px 0' }}>
        {sections.map((section) => (
          <div key={section.label}>
            {!collapsed && (
              <div style={{
                fontSize: 9, fontWeight: 700, letterSpacing: '0.12em',
                color: 'var(--color-text-muted)', textTransform: 'uppercase',
                padding: '14px 14px 3px',
              }}>
                {section.label}
              </div>
            )}
            {collapsed && <div style={{ height: 8 }} />}

            {section.items.map((item) => {
              const isActive = item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to)

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  title={collapsed ? item.label : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 9,
                    padding: collapsed ? '8px 0' : '7px 12px',
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                    background: isActive ? 'rgba(59,130,246,0.1)' : 'transparent',
                    borderLeft: isActive ? '2px solid var(--color-mission)' : '2px solid transparent',
                    textDecoration: 'none',
                    fontSize: 12,
                    fontWeight: isActive ? 600 : 400,
                    position: 'relative',
                    cursor: 'pointer',
                    transition: 'all 0.12s ease',
                    marginLeft: 2,
                  }}
                >
                  <span style={{
                    color: isActive ? 'var(--color-mission)' : 'var(--color-text-muted)',
                    flexShrink: 0,
                    display: 'flex',
                  }}>
                    {item.icon}
                  </span>
                  {!collapsed && (
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.label}
                    </span>
                  )}
                  {!collapsed && item.badge != null && item.badge > 0 && (
                    <span style={{
                      background: 'var(--color-critical)', color: 'white',
                      borderRadius: 10, fontSize: 9, fontWeight: 700,
                      padding: '1px 5px', minWidth: 16, textAlign: 'center',
                    }}>
                      {item.badge}
                    </span>
                  )}
                  {collapsed && item.badge != null && item.badge > 0 && (
                    <span style={{
                      position: 'absolute', top: 4, right: 6,
                      width: 7, height: 7, borderRadius: '50%',
                      background: 'var(--color-critical)',
                    }} />
                  )}
                </NavLink>
              )
            })}
          </div>
        ))}
      </nav>

      {/* Collapse toggle */}
      <div style={{
        borderTop: '1px solid var(--color-border-subtle)',
        padding: '8px',
        display: 'flex',
        justifyContent: collapsed ? 'center' : 'flex-end',
      }}>
        <button
          onClick={toggle}
          title={collapsed ? 'Развернуть' : 'Свернуть'}
          style={{
            background: 'transparent',
            border: '1px solid var(--color-border-default)',
            borderRadius: 4,
            cursor: 'pointer',
            color: 'var(--color-text-muted)',
            padding: '4px 7px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.15s',
          }}
        >
          {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
        </button>
      </div>
    </div>
  )
}
