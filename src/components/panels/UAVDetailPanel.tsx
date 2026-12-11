import { useState } from 'react'
import { Radio, Battery, Gauge, Wifi, Navigation, Thermometer } from 'lucide-react'
import { PanelContainer } from './PanelContainer'
import { StatusBadge } from '../ui/StatusBadge'
import { ProgressBar } from '../ui/ProgressBar'
import { DataRow } from '../ui/DataRow'
import { Tabs } from '../ui/Tabs'
import { useUIStore } from '../../store/uiStore'
import { useUAVStore } from '../../store/uavStore'
import { useMissionStore } from '../../store/missionStore'
import { MISSIONS } from '../../data/missions'

function formatDuration(s: number) {
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s % 60).padStart(2,'0')}`
}

function formatDist(m: number) {
  return m >= 1000 ? `${(m / 1000).toFixed(1)} km` : `${m} m`
}

const MISSION_TYPE_LABELS: Record<string, string> = {
  'pipeline-patrol': 'Патруль трубопровода',
  'gas-survey': 'Газовый обзор',
  'thermal-inspection': 'Термальная инспекция',
  'rgb-survey': 'RGB-съёмка',
}

function TelemetryBlock({ label, value, unit, color }: { label: string; value: string; unit: string; color?: string }) {
  return (
    <div style={{
      background: 'var(--color-bg-700)', borderRadius: 5,
      padding: '8px 10px', border: '1px solid var(--color-border-subtle)',
    }}>
      <div style={{ fontSize: 9, color: 'var(--color-text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 3 }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 3 }}>
        <span style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-mono)', color: color ?? 'var(--color-text-primary)', lineHeight: 1 }}>
          {value}
        </span>
        <span style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{unit}</span>
      </div>
    </div>
  )
}

export function UAVDetailPanel() {
  const [activeTab, setActiveTab] = useState('telemetry')
  const selectedId = useUIStore((s) => s.selectedUAVId)
  const uavs = useUAVStore((s) => s.uavs)
  const uav = uavs.find((u) => u.id === selectedId)
  const enterCommandMode = useMissionStore((s) => s.enterCommandMode)

  if (!uav) return null

  const mission = MISSIONS.find((m) => m.id === uav.assignedMissionId)
  const t = uav.telemetry

  const batteryColor = t.battery < 20
    ? 'var(--color-critical)'
    : t.battery < 40
    ? 'var(--color-warning)'
    : 'var(--color-operational)'

  return (
    <PanelContainer
      title={uav.callsign}
      subtitle={uav.model}
      icon={<Radio size={14} />}
      headerExtra={<StatusBadge status={uav.status} />}
    >
      {/* Mission command button */}
      {uav.status === 'active' && (
        <button
          onClick={() => enterCommandMode(uav.id, [uav.lng, uav.lat])}
          style={{
            width: '100%', padding: '8px', marginBottom: 10,
            background: 'rgba(59,130,246,0.1)',
            border: '1px solid rgba(59,130,246,0.4)',
            borderRadius: 5, cursor: 'pointer',
            color: 'var(--color-mission)', fontSize: 11, fontWeight: 700,
            letterSpacing: '0.06em', fontFamily: 'var(--font-sans)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            transition: 'all 0.15s',
          }}
        >
          <Navigation size={12} />
          УПРАВЛЕНИЕ МИССИЕЙ
        </button>
      )}

      {/* Mission type */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
        <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
          {MISSION_TYPE_LABELS[uav.missionType] ?? uav.missionType}
        </span>
      </div>

      {/* Coordinates */}
      <div style={{
        background: 'var(--color-bg-700)', borderRadius: 5,
        padding: '7px 10px', border: '1px solid var(--color-border-subtle)', marginBottom: 12,
      }}>
        <div style={{ fontSize: 9, color: 'var(--color-text-muted)', letterSpacing: '0.08em', marginBottom: 2 }}>КООРДИНАТЫ</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-analytics)', letterSpacing: '0.03em' }}>
          {uav.lat.toFixed(6)}°N {uav.lng.toFixed(6)}°E
        </div>
      </div>

      <Tabs
        tabs={[
          { id: 'telemetry', label: 'Телеметрия', icon: <Gauge size={11} /> },
          { id: 'mission',   label: 'Миссия',     icon: <Navigation size={11} /> },
          { id: 'video',     label: 'Видео',       icon: <Radio size={11} /> },
        ]}
        active={activeTab}
        onChange={setActiveTab}
      />

      <div style={{ marginTop: 10 }}>
        {activeTab === 'telemetry' && (
          <div>
            {/* Battery row */}
            <div style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: 10, color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Battery size={11} /> Батарея
                </span>
                <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: batteryColor, fontWeight: 600 }}>
                  {t.battery.toFixed(0)}%
                </span>
              </div>
              <ProgressBar value={t.battery} color={batteryColor} height={4} />
            </div>

            {/* Signal row */}
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: 10, color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Wifi size={11} /> Сигнал
                </span>
                <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--color-mission)', fontWeight: 600 }}>
                  {t.signalQuality.toFixed(0)}%
                </span>
              </div>
              <ProgressBar value={t.signalQuality} color="var(--color-mission)" height={4} />
            </div>

            {/* Metric grid 2×2 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 12 }}>
              <TelemetryBlock label="Высота" value={t.altitude.toFixed(0)} unit="m" color="var(--color-analytics)" />
              <TelemetryBlock label="Скорость" value={t.speed.toFixed(1)} unit="m/s" />
              <TelemetryBlock label="Курс" value={t.heading.toFixed(0)} unit="°" />
              <TelemetryBlock
                label="Мотор °C"
                value={t.motorTemp.toFixed(0)}
                unit="°C"
                color={t.motorTemp > 60 ? 'var(--color-warning)' : undefined}
              />
            </div>

            {/* Secondary rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <DataRow label="Точность GPS"        value={`${t.gpsAccuracy.toFixed(1)} m`} mono />
              <DataRow label="Скорость ветра"       value={`${t.windSpeed.toFixed(1)} m/s`} mono />
              <DataRow label="Время полёта"         value={formatDuration(t.flightTime)} mono />
              <DataRow label="Пройдено" value={formatDist(t.distanceTraveled)} mono />
            </div>
          </div>
        )}

        {activeTab === 'mission' && (
          <div>
            {mission ? (
              <>
                <div style={{
                  background: 'var(--color-bg-700)', borderRadius: 5, padding: '10px 12px',
                  border: '1px solid var(--color-border-subtle)', marginBottom: 10,
                }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 5 }}>
                    {mission.name}
                  </div>
                  <StatusBadge status={mission.status} />
                </div>
                <DataRow label="Тип миссии"       value={mission.type} />
                <DataRow label="Начата"          value={new Date(mission.startTime).toLocaleTimeString('ru-RU')} />
                <DataRow label="Запланирована"    value={`${mission.plannedDurationMin} мин`} />
                <DataRow label="Расстояние"              value={`${mission.distanceKm} km`} />
                <DataRow label="Находки"          value={mission.findings.toString()} />
                {mission.notes && (
                  <div style={{
                    marginTop: 10, background: 'var(--color-bg-700)', borderRadius: 5,
                    padding: '8px 10px', border: '1px solid var(--color-border-subtle)',
                  }}>
                    <div style={{ fontSize: 9, color: 'var(--color-text-muted)', letterSpacing: '0.08em', marginBottom: 4 }}>ПРИМЕЧАНИЯ</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{mission.notes}</div>
                  </div>
                )}
              </>
            ) : (
              <div style={{ color: 'var(--color-text-muted)', fontSize: 12, textAlign: 'center', paddingTop: 24 }}>
                Нет активной миссии
              </div>
            )}
          </div>
        )}

        {activeTab === 'video' && (
          <div>
            {/* RGB Feed */}
            <div style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginBottom: 6, display: 'flex', justifyContent: 'space-between', letterSpacing: '0.06em' }}>
                <span>RGB КАМЕРА</span>
                <span style={{ color: uav.status === 'active' ? 'var(--color-operational)' : 'var(--color-offline)' }}>
                  ● {uav.status === 'active' ? 'В ЭФИРЕ' : 'ОФЛАЙН'}
                </span>
              </div>
              <div style={{
                aspectRatio: '16/9', background: '#080c18', borderRadius: 5,
                border: '1px solid var(--color-border-default)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column', gap: 6, position: 'relative', overflow: 'hidden',
              }}>
                <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)', pointerEvents: 'none' }} />
                <Radio size={20} color="#263050" />
                <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>ПОТОК RGB КАМЕРЫ</span>
                <span style={{ fontSize: 9, color: 'var(--color-text-muted)', background: 'rgba(0,0,0,0.5)', padding: '2px 7px', borderRadius: 3 }}>ДЕМО ДАННЫЕ</span>
                {uav.status === 'active' && (
                  <div style={{ position: 'absolute', top: 7, right: 7, display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(239,68,68,0.9)', borderRadius: 3, padding: '2px 6px' }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'white' }} />
                    <span style={{ fontSize: 9, fontWeight: 700, color: 'white' }}>В ЭФИРЕ</span>
                  </div>
                )}
              </div>
            </div>

            {/* Thermal Feed */}
            <div>
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)', marginBottom: 6, letterSpacing: '0.06em' }}>ТЕПЛОВИЗОР</div>
              <div style={{
                aspectRatio: '16/9', borderRadius: 5,
                border: '1px solid var(--color-border-default)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column', gap: 6,
                background: 'linear-gradient(135deg, #0a0510 0%, #120820 50%, #0a0510 100%)',
              }}>
                <Thermometer size={20} color="#374266" />
                <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>ПОТОК ТЕПЛОВИЗОРА</span>
                <span style={{ fontSize: 9, color: 'var(--color-text-muted)', background: 'rgba(0,0,0,0.5)', padding: '2px 7px', borderRadius: 3 }}>ДЕМО ДАННЫЕ</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </PanelContainer>
  )
}
