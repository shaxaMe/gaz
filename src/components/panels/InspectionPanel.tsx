import { useState } from 'react'
import { Activity, Play, Pause, Square, RefreshCw, AlertTriangle } from 'lucide-react'
import { PanelContainer } from './PanelContainer'
import { useInspectionStore } from '../../store/inspectionStore'
import { useUAVStore } from '../../store/uavStore'
import { PIPELINES } from '../../data/pipelines'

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

function PhaseTag({ phase }: { phase: string }) {
  const cfg: Record<string, { label: string; color: string }> = {
    active:    { label: 'АКТИВНО', color: 'var(--color-operational)' },
    paused:    { label: 'ПРИОСТАНОВЛЕНО', color: 'var(--color-warning)' },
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

function ActionBtn({ onClick, label, icon, accent = 'var(--color-mission)', disabled = false }: {
  onClick: () => void; label: string; icon: React.ReactNode; accent?: string; disabled?: boolean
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
        borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: '0.05em',
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: 'var(--font-sans)', transition: 'all 0.15s',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
      }}
    >
      {icon}{label}
    </button>
  )
}

export function InspectionPanel() {
  const phase           = useInspectionStore((s) => s.phase)
  const pipelineId      = useInspectionStore((s) => s.pipelineId)
  const overallProgress = useInspectionStore((s) => s.overallProgress)
  const anomalies       = useInspectionStore((s) => s.anomalies)
  const events          = useInspectionStore((s) => s.events)
  const sensorData      = useInspectionStore((s) => s.sensorData)
  const { startInspection, pauseInspection, resumeInspection, abortInspection, resetInspection } = useInspectionStore()

  const uavs = useUAVStore((s) => s.uavs)
  const activeUAVs = uavs.filter((u) => u.status === 'active')

  const [selPipeline, setSelPipeline] = useState(PIPELINES[0]?.id ?? '')
  const [selUAV, setSelUAV] = useState(activeUAVs[0]?.id ?? '')

  const pipeline = PIPELINES.find((p) => p.id === (phase === 'idle' ? selPipeline : pipelineId))
  const totalKm = pipeline?.totalLengthKm ?? 0
  const inspectedKm = (overallProgress * totalKm).toFixed(1)

  const criticalCount = anomalies.filter((a) => a.severity === 'critical').length
  const warningCount  = anomalies.filter((a) => a.severity === 'warning').length

  const recentEvents = [...events].reverse().slice(0, 6)

  function formatTime(ts: number) {
    return new Date(ts).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  }

  function eventColor(type: string) {
    if (type === 'anomaly') return 'var(--color-warning)'
    if (type === 'completed') return 'var(--color-operational)'
    if (type === 'aborted') return 'var(--color-critical)'
    return 'var(--color-text-muted)'
  }

  const selectStyle: React.CSSProperties = {
    width: '100%',
    background: 'var(--color-bg-700)',
    border: '1px solid var(--color-border-default)',
    borderRadius: 4,
    padding: '6px 8px',
    color: 'var(--color-text-primary)',
    fontSize: 11,
    fontFamily: 'var(--font-sans)',
    cursor: 'pointer',
    marginBottom: 6,
  }

  return (
    <PanelContainer title="Инспекция трубопровода" subtitle="Трубопроводная инспекция" icon={<Activity size={14} />}>

      {/* ── IDLE: Setup form ── */}
      {phase === 'idle' && (
        <>
          <div style={{
            background: 'rgba(59,130,246,0.07)', border: '1px solid rgba(59,130,246,0.25)',
            borderRadius: 5, padding: '8px 10px', marginBottom: 12,
            fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5,
          }}>
            Выберите трубопровод и БПЛА, затем начните инспекцию. БПЛА автоматически движется вдоль трубопровода.
          </div>

          <SectionLabel>Выбор трубопровода</SectionLabel>
          <select value={selPipeline} onChange={(e) => setSelPipeline(e.target.value)} style={selectStyle}>
            {PIPELINES.map((pl) => (
              <option key={pl.id} value={pl.id}>{pl.name} ({pl.totalLengthKm} km)</option>
            ))}
          </select>

          <SectionLabel>Выбор БПЛА</SectionLabel>
          {activeUAVs.length === 0 ? (
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', padding: '8px 0' }}>
              Активные БПЛА не найдены
            </div>
          ) : (
            <select value={selUAV} onChange={(e) => setSelUAV(e.target.value)} style={selectStyle}>
              {activeUAVs.map((u) => (
                <option key={u.id} value={u.id}>{u.callsign} — {u.missionType}</option>
              ))}
            </select>
          )}

          <button
            disabled={!selPipeline || !selUAV}
            onClick={() => startInspection(selPipeline, selUAV)}
            style={{
              width: '100%', marginTop: 8, padding: '10px',
              borderRadius: 5, border: 'none',
              background: (!selPipeline || !selUAV) ? 'var(--color-bg-700)' : 'var(--color-mission)',
              color: (!selPipeline || !selUAV) ? 'var(--color-text-muted)' : 'white',
              fontSize: 11, fontWeight: 700, letterSpacing: '0.07em',
              cursor: (!selPipeline || !selUAV) ? 'not-allowed' : 'pointer',
              fontFamily: 'var(--font-sans)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}
          >
            <Play size={11} /> НАЧАТЬ ИНСПЕКЦИЮ
          </button>
        </>
      )}

      {/* ── ACTIVE / PAUSED / COMPLETED / ABORTED ── */}
      {phase !== 'idle' && (
        <>
          {/* Phase badge */}
          <div style={{ marginBottom: 10 }}>
            <PhaseTag phase={phase} />
            {pipeline && (
              <span style={{ fontSize: 10, color: 'var(--color-text-muted)', marginLeft: 8 }}>
                {pipeline.name}
              </span>
            )}
          </div>

          {/* Progress bar */}
          <div style={{ position: 'relative', height: 6, background: 'var(--color-bg-700)', borderRadius: 3, overflow: 'hidden', marginBottom: 4 }}>
            <div style={{
              position: 'absolute', left: 0, top: 0, bottom: 0,
              width: `${(overallProgress * 100).toFixed(1)}%`,
              background: phase === 'completed' ? 'var(--color-operational)' : 'var(--color-mission)',
              borderRadius: 3, transition: 'width 0.3s ease',
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', marginBottom: 10 }}>
            <span>{inspectedKm} / {totalKm} km</span>
            <span>{(overallProgress * 100).toFixed(0)}%</span>
          </div>

          {/* Sensor data */}
          {(phase === 'active' || phase === 'paused') && (
            <>
              <SectionLabel>
                Sensor ma'lumotlari{' '}
                <span style={{ color: 'var(--color-text-muted)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
                  — симуляция
                </span>
              </SectionLabel>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }}>
                {[
                  { label: 'Термал', value: `${sensorData.thermalTemp.toFixed(1)}°C` },
                  { label: 'Gaz (CH4)', value: `${sensorData.gasConcentration.toFixed(1)} ppm` },
                  { label: 'Ветер', value: `${sensorData.windSpeed.toFixed(1)} m/s` },
                  { label: 'Высота', value: `${Math.round(sensorData.altitude)} m` },
                ].map(({ label, value }) => (
                  <div key={label} style={{
                    background: 'var(--color-bg-700)', border: '1px solid var(--color-border-subtle)',
                    borderRadius: 5, padding: '6px 8px',
                  }}>
                    <div style={{ fontSize: 9, color: 'var(--color-text-muted)', marginBottom: 2, letterSpacing: '0.06em' }}>{label}</div>
                    <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', fontWeight: 600 }}>{value}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Anomalies summary */}
          <SectionLabel>Аномалии</SectionLabel>
          <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            {anomalies.length === 0 ? (
              <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Аномалии не обнаружены</span>
            ) : (
              <>
                {criticalCount > 0 && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 700, color: '#ef4444', background: '#ef444411', border: '1px solid #ef444433', borderRadius: 3, padding: '2px 7px' }}>
                    <AlertTriangle size={9} /> {criticalCount} крит.
                  </span>
                )}
                {warningCount > 0 && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, fontWeight: 700, color: '#f59e0b', background: '#f59e0b11', border: '1px solid #f59e0b33', borderRadius: 3, padding: '2px 7px' }}>
                    <AlertTriangle size={9} /> {warningCount} предупр.
                  </span>
                )}
              </>
            )}
          </div>

          {/* Actions */}
          <SectionLabel>Действия</SectionLabel>
          <div style={{ display: 'flex', gap: 5, marginBottom: 10 }}>
            {phase === 'active' && (
              <>
                <ActionBtn label="ПАУЗА" icon={<Pause size={10} />} onClick={pauseInspection} accent="var(--color-warning)" />
                <ActionBtn label="ПРЕРВАТЬ" icon={<Square size={10} />} onClick={abortInspection} accent="var(--color-critical)" />
              </>
            )}
            {phase === 'paused' && (
              <>
                <ActionBtn label="ПРОДОЛЖИТЬ" icon={<Play size={10} />} onClick={resumeInspection} accent="var(--color-operational)" />
                <ActionBtn label="ПРЕРВАТЬ" icon={<Square size={10} />} onClick={abortInspection} accent="var(--color-critical)" />
              </>
            )}
            {(phase === 'completed' || phase === 'aborted') && (
              <ActionBtn label="НОВАЯ ИНСПЕКЦИЯ" icon={<RefreshCw size={10} />} onClick={resetInspection} accent="var(--color-mission)" />
            )}
          </div>

          {/* Event log */}
          <SectionLabel>Журнал событий</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {recentEvents.length === 0 ? (
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>Нет событий</div>
            ) : (
              recentEvents.map((ev) => (
                <div key={ev.id} style={{ display: 'flex', gap: 6, fontSize: 10, lineHeight: 1.4 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', flexShrink: 0, fontSize: 9 }}>
                    {formatTime(ev.timestamp)}
                  </span>
                  <span style={{ color: eventColor(ev.type) }}>
                    {ev.message}
                  </span>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </PanelContainer>
  )
}
