import { Navigation, MapPin, Play, Pause, Square, Home, Eye, EyeOff, X, ChevronUp, ChevronDown, Trash2, AlertTriangle } from 'lucide-react'
import { useMissionStore } from '../../store/missionStore'
import { useUAVStore } from '../../store/uavStore'
import { PanelContainer } from './PanelContainer'
import { AIRPORTS } from '../../data/airports'
import { findAirportConflicts } from '../../utils/geo'

function PhaseTag({ phase }: { phase: string }) {
  const cfg: Record<string, { label: string; color: string }> = {
    planning:  { label: 'ПЛАНИРОВАНИЕ', color: 'var(--color-mission)' },
    active:    { label: 'АКТИВНО', color: 'var(--color-operational)' },
    paused:    { label: 'ПРИОСТАНОВЛЕНО', color: 'var(--color-warning)' },
    returning: { label: 'ВОЗВРАТ', color: 'var(--color-analytics)' },
    completed: { label: 'ВЫПОЛНЕНО', color: 'var(--color-operational)' },
    aborted:   { label: 'ПРЕРВАНО', color: 'var(--color-critical)' },
  }
  const { label, color } = cfg[phase] ?? { label: phase.toUpperCase(), color: 'var(--color-standby)' }
  return (
    <span style={{
      fontSize: 9, fontWeight: 700, letterSpacing: '0.08em',
      color, border: `1px solid ${color}44`,
      background: `${color}0d`, borderRadius: 3, padding: '2px 6px',
    }}>
      {label}
    </span>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: 9, fontWeight: 700, letterSpacing: '0.1em',
      color: 'var(--color-text-muted)', textTransform: 'uppercase',
      marginBottom: 6, marginTop: 14,
    }}>
      {children}
    </div>
  )
}

function ActionBtn({
  onClick, label, icon, accent = 'var(--color-mission)', disabled = false,
}: {
  onClick: () => void
  label: string
  icon: React.ReactNode
  accent?: string
  disabled?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        flex: 1, padding: '7px 4px',
        border: `1px solid ${disabled ? 'var(--color-border-subtle)' : accent + '44'}`,
        background: disabled ? 'transparent' : `${accent}0d`,
        color: disabled ? 'var(--color-text-muted)' : accent,
        borderRadius: 4, fontSize: 10, fontWeight: 700,
        letterSpacing: '0.05em', cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'var(--font-sans)', transition: 'all 0.15s',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
      }}
    >
      {icon}
      {label}
    </button>
  )
}

export function UAVCommandPanel() {
  const phase          = useMissionStore((s) => s.phase)
  const commandUAVId   = useMissionStore((s) => s.commandUAVId)
  const waypoints      = useMissionStore((s) => s.waypoints)
  const missionName    = useMissionStore((s) => s.missionName)
  const targetAltitude = useMissionStore((s) => s.targetAltitude)
  const targetSpeed    = useMissionStore((s) => s.targetSpeed)
  const missionProgress = useMissionStore((s) => s.missionProgress)
  const followMode     = useMissionStore((s) => s.followMode)
  const uavs           = useUAVStore((s) => s.uavs)

  const {
    exitCommandMode,
    removeWaypoint,
    reorderWaypoints,
    setMissionName,
    setTargetAltitude,
    setTargetSpeed,
    executeMission,
    pauseMission,
    resumeMission,
    abortMission,
    returnToHome,
    toggleFollowMode,
  } = useMissionStore()

  const uav = uavs.find((u) => u.id === commandUAVId)

  const canExecute = phase === 'planning' && waypoints.length > 0

  const airportConflicts = findAirportConflicts(waypoints, AIRPORTS)
  const hasConflicts = airportConflicts.length > 0

  return (
    <PanelContainer
      title={missionName}
      subtitle={uav ? uav.callsign : 'UAV'}
      icon={<Navigation size={14} />}
      headerExtra={<PhaseTag phase={phase} />}
      onClose={exitCommandMode}
    >
      {/* Airport geofence warning */}
      {hasConflicts && phase === 'planning' && (
        <div style={{
          background: 'rgba(239,68,68,0.07)',
          border: '1px solid rgba(239,68,68,0.35)',
          borderRadius: 5, padding: '8px 10px', marginBottom: 8,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5 }}>
            <AlertTriangle size={12} style={{ color: '#ef4444', flexShrink: 0 }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: '#ef4444', letterSpacing: '0.06em' }}>
              ПЕРЕСЕЧЕНИЕ ЗОНЫ АЭРОДРОМА
            </span>
          </div>
          {airportConflicts.map(({ waypoint, airport }, i) => (
            <div key={i} style={{ fontSize: 10, color: 'var(--color-text-secondary)', lineHeight: 1.5, paddingLeft: 18 }}>
              • {waypoint.label} → {airport.nameEn}
            </div>
          ))}
          <div style={{ fontSize: 9, color: 'var(--color-text-muted)', marginTop: 5, paddingLeft: 18, lineHeight: 1.4 }}>
            Демо-ограничения. Проверьте официальные данные воздушного пространства.
          </div>
        </div>
      )}

      {/* Planning hint */}
      {phase === 'planning' && (
        <div style={{
          background: 'rgba(59,130,246,0.07)',
          border: '1px solid rgba(59,130,246,0.25)',
          borderRadius: 5, padding: '8px 10px',
          fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5,
        }}>
          Нажмите на карту — добавляется путевая точка. Точки можно перетаскивать.
        </div>
      )}

      {/* Mission progress bar (active / completed) */}
      {(phase === 'active' || phase === 'paused' || phase === 'returning' || phase === 'completed') && (
        <>
          <SectionLabel>Прогресс выполнения</SectionLabel>
          <div style={{ position: 'relative', height: 6, background: 'var(--color-bg-700)', borderRadius: 3, overflow: 'hidden', marginBottom: 4 }}>
            <div style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: `${(missionProgress * 100).toFixed(1)}%`,
              background: phase === 'completed' ? 'var(--color-operational)' : 'var(--color-mission)',
              borderRadius: 3, transition: 'width 0.3s ease',
            }} />
          </div>
          <div style={{ textAlign: 'right', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', marginBottom: 4 }}>
            {(missionProgress * 100).toFixed(0)}%
          </div>
        </>
      )}

      {/* Waypoints list */}
      {waypoints.length > 0 && (
        <>
          <SectionLabel>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={9} /> Путевые точки ({waypoints.length})
            </span>
          </SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {waypoints.map((wp, idx) => (
              <div
                key={wp.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  background: 'var(--color-bg-700)',
                  border: '1px solid var(--color-border-subtle)',
                  borderRadius: 4, padding: '5px 8px',
                }}
              >
                <div style={{
                  width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                  background: idx === waypoints.length - 1 ? 'rgba(239,68,68,0.15)' : 'rgba(59,130,246,0.15)',
                  border: `1.5px solid ${idx === waypoints.length - 1 ? '#ef4444' : '#3b82f6'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 8, fontWeight: 700, fontFamily: 'var(--font-mono)',
                  color: idx === waypoints.length - 1 ? '#ef4444' : '#3b82f6',
                }}>
                  {idx + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '0.04em' }}>{wp.label}</div>
                  <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)' }}>
                    {wp.lat.toFixed(5)}°N {wp.lng.toFixed(5)}°E
                  </div>
                </div>
                {phase === 'planning' && (
                  <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
                    <button
                      onClick={() => idx > 0 && reorderWaypoints(idx, idx - 1)}
                      disabled={idx === 0}
                      style={{ background: 'none', border: 'none', cursor: idx === 0 ? 'not-allowed' : 'pointer', color: 'var(--color-text-muted)', padding: 2, display: 'flex' }}
                      title="Вверх"
                    >
                      <ChevronUp size={11} />
                    </button>
                    <button
                      onClick={() => idx < waypoints.length - 1 && reorderWaypoints(idx, idx + 1)}
                      disabled={idx === waypoints.length - 1}
                      style={{ background: 'none', border: 'none', cursor: idx === waypoints.length - 1 ? 'not-allowed' : 'pointer', color: 'var(--color-text-muted)', padding: 2, display: 'flex' }}
                      title="Вниз"
                    >
                      <ChevronDown size={11} />
                    </button>
                    <button
                      onClick={() => removeWaypoint(wp.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-critical)', padding: 2, display: 'flex' }}
                      title="Удалить"
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {waypoints.length === 0 && phase === 'planning' && (
        <div style={{
          marginTop: 8,
          textAlign: 'center', color: 'var(--color-text-muted)',
          fontSize: 11, padding: '16px 0',
          border: '1px dashed var(--color-border-subtle)',
          borderRadius: 5,
        }}>
          Нажмите на карту — добавляется путевая точка
        </div>
      )}

      {/* Nav settings (planning only) */}
      {phase === 'planning' && (
        <>
          <SectionLabel>Параметры навигации</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
            <div>
              <div style={{ fontSize: 9, color: 'var(--color-text-muted)', marginBottom: 4, letterSpacing: '0.08em' }}>ВЫСОТА (м)</div>
              <input
                type="number"
                value={targetAltitude}
                min={20} max={400} step={10}
                onChange={(e) => setTargetAltitude(Number(e.target.value))}
                style={{
                  width: '100%', background: 'var(--color-bg-700)',
                  border: '1px solid var(--color-border-default)',
                  borderRadius: 4, padding: '5px 8px',
                  color: 'var(--color-text-primary)', fontSize: 12,
                  fontFamily: 'var(--font-mono)',
                }}
              />
            </div>
            <div>
              <div style={{ fontSize: 9, color: 'var(--color-text-muted)', marginBottom: 4, letterSpacing: '0.08em' }}>СКОРОСТЬ (м/с)</div>
              <input
                type="number"
                value={targetSpeed}
                min={2} max={30} step={1}
                onChange={(e) => setTargetSpeed(Number(e.target.value))}
                style={{
                  width: '100%', background: 'var(--color-bg-700)',
                  border: '1px solid var(--color-border-default)',
                  borderRadius: 4, padding: '5px 8px',
                  color: 'var(--color-text-primary)', fontSize: 12,
                  fontFamily: 'var(--font-mono)',
                }}
              />
            </div>
          </div>
          <div style={{ marginTop: 6 }}>
            <div style={{ fontSize: 9, color: 'var(--color-text-muted)', marginBottom: 4, letterSpacing: '0.08em' }}>НАЗВАНИЕ МИССИИ</div>
            <input
              type="text"
              value={missionName}
              onChange={(e) => setMissionName(e.target.value)}
              style={{
                width: '100%', background: 'var(--color-bg-700)',
                border: '1px solid var(--color-border-default)',
                borderRadius: 4, padding: '5px 8px',
                color: 'var(--color-text-primary)', fontSize: 12,
                fontFamily: 'var(--font-sans)',
              }}
            />
          </div>
        </>
      )}

      {/* Actions */}
      <SectionLabel>Действия</SectionLabel>

      {phase === 'planning' && (
        <div style={{ display: 'flex', gap: 5 }}>
          <ActionBtn
            label="СТАРТ"
            icon={<Play size={10} />}
            onClick={executeMission}
            disabled={!canExecute}
            accent="var(--color-operational)"
          />
          <ActionBtn
            label="ОТМЕНА"
            icon={<X size={10} />}
            onClick={exitCommandMode}
            accent="var(--color-standby)"
          />
        </div>
      )}

      {(phase === 'active' || phase === 'paused') && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {phase === 'active' ? (
              <ActionBtn
                label="ПАУЗА"
                icon={<Pause size={10} />}
                onClick={pauseMission}
                accent="var(--color-warning)"
              />
            ) : (
              <ActionBtn
                label="ПРОДОЛЖИТЬ"
                icon={<Play size={10} />}
                onClick={resumeMission}
                accent="var(--color-operational)"
              />
            )}
            <ActionBtn
              label="ДОМОЙ"
              icon={<Home size={10} />}
              onClick={returnToHome}
              accent="var(--color-analytics)"
            />
            <ActionBtn
              label="ПРЕРВАТЬ"
              icon={<Square size={10} />}
              onClick={abortMission}
              accent="var(--color-critical)"
            />
          </div>
          <button
            onClick={toggleFollowMode}
            style={{
              width: '100%', padding: '7px 8px',
              border: `1px solid ${followMode ? 'var(--color-mission)44' : 'var(--color-border-subtle)'}`,
              background: followMode ? 'rgba(59,130,246,0.1)' : 'transparent',
              color: followMode ? 'var(--color-mission)' : 'var(--color-text-muted)',
              borderRadius: 4, fontSize: 10, fontWeight: 700,
              letterSpacing: '0.05em', cursor: 'pointer',
              fontFamily: 'var(--font-sans)', transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
            }}
          >
            {followMode ? <Eye size={10} /> : <EyeOff size={10} />}
            {followMode ? "Слежение за БПЛА: ВКЛ" : "Слежение за БПЛА: ВЫКЛ"}
          </button>
        </div>
      )}

      {phase === 'returning' && (
        <div style={{ display: 'flex', gap: 5 }}>
          <div style={{
            flex: 1, padding: '8px', textAlign: 'center',
            background: 'rgba(139,92,246,0.07)',
            border: '1px solid rgba(139,92,246,0.3)',
            borderRadius: 4, fontSize: 11, color: 'var(--color-analytics)',
          }}>
            Возврат на базу...
          </div>
          <ActionBtn
            label="ПРЕРВАТЬ"
            icon={<Square size={10} />}
            onClick={abortMission}
            accent="var(--color-critical)"
          />
        </div>
      )}

      {phase === 'completed' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <div style={{
            padding: '10px', textAlign: 'center',
            background: 'rgba(16,185,129,0.07)',
            border: '1px solid rgba(16,185,129,0.3)',
            borderRadius: 5, fontSize: 12, color: 'var(--color-operational)',
            fontWeight: 600, letterSpacing: '0.04em',
          }}>
            Миссия успешно выполнена
          </div>
          <ActionBtn
            label="ЗАКРЫТЬ"
            icon={<X size={10} />}
            onClick={exitCommandMode}
            accent="var(--color-standby)"
          />
        </div>
      )}

      {phase === 'aborted' && (
        <div style={{
          padding: '10px', textAlign: 'center',
          background: 'rgba(239,68,68,0.07)',
          border: '1px solid rgba(239,68,68,0.3)',
          borderRadius: 5, fontSize: 11, color: 'var(--color-critical)',
        }}>
          Миссия прервана
        </div>
      )}
    </PanelContainer>
  )
}
