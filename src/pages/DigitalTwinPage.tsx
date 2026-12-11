import { useEffect, useRef, useState } from 'react'
import { UAVTwinScene, type PhaseInfo } from '../three/UAVTwinScene'

const PHASE_LABELS: Record<string, string> = {
  patrol: 'ПАТРУЛИРОВАНИЕ',
  hover: 'ЗАВИСАНИЕ',
  scan: 'СКАНИРОВАНИЕ',
  alert: 'ТРЕВОГА',
}

const PHASE_COLORS: Record<string, string> = {
  patrol: '#10b981',
  hover: '#60a5fa',
  scan: '#00ffcc',
  alert: '#ef4444',
}

const panel: React.CSSProperties = {
  position: 'absolute',
  background: 'rgba(15,23,42,0.82)',
  backdropFilter: 'blur(8px)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 12,
  padding: '12px 14px',
  minWidth: 170,
}

const sectionLabel: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 700,
  color: '#64748b',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  marginBottom: 6,
  display: 'block',
}

export function DigitalTwinPage() {
  const mountRef = useRef<HTMLDivElement>(null)
  const [phaseInfo, setPhaseInfo] = useState<PhaseInfo | null>(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return
    const scene = new UAVTwinScene(el, setPhaseInfo)
    scene.start()
    return () => scene.dispose()
  }, [])

  const isScan = phaseInfo?.phase === 'scan' || phaseInfo?.phase === 'alert'
  const phaseColor = phaseInfo ? (PHASE_COLORS[phaseInfo.phase] ?? '#60a5fa') : '#60a5fa'

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: '#050a14', overflow: 'hidden' }}>
      {/* Three.js canvas */}
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />

      {/* Top-left: Title */}
      <div style={{ ...panel, top: 14, left: 14 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#f1f5f9', letterSpacing: '0.03em' }}>
          Цифровой двойник БПЛА
        </div>
        <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>
          3D-инспекция объекта · Реальное время
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <div style={{
            width: 7, height: 7, borderRadius: '50%',
            background: phaseColor,
            boxShadow: `0 0 6px ${phaseColor}`,
          }} />
          <span style={{ fontSize: 10, fontWeight: 700, color: phaseColor, letterSpacing: '0.08em' }}>
            {phaseInfo ? PHASE_LABELS[phaseInfo.phase] : '—'}
          </span>
        </div>
      </div>

      {/* Top-right: Legend */}
      <div style={{ ...panel, top: 14, right: 14 }}>
        <span style={sectionLabel}>Статус дрона</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 10 }}>
          {([
            { color: '#10b981', label: 'Патрулирование' },
            { color: '#00ffcc', label: 'Сканирование' },
            { color: '#ef4444', label: 'Угроза обнаружена' },
          ] as const).map(({ color, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: color, boxShadow: `0 0 5px ${color}` }} />
              <span style={{ fontSize: 11, color: '#cbd5e1' }}>{label}</span>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 8 }}>
          <span style={sectionLabel}>Объект</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <div style={{ width: 12, height: 4, borderRadius: 2, background: '#3b82f6' }} />
              <span style={{ fontSize: 11, color: '#cbd5e1' }}>Здание</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <div style={{ width: 12, height: 4, borderRadius: 2, background: '#06b6d4' }} />
              <span style={{ fontSize: 11, color: '#cbd5e1' }}>Пром. оборудование</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-left: Telemetry */}
      <div style={{ ...panel, bottom: 36, left: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981' }} />
          <span style={{ ...sectionLabel, margin: 0 }}>Телеметрия дрона</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {([
            { label: 'Высота', value: '72 м', color: '#22d3ee' },
            { label: 'Скорость', value: '6.4 м/с', color: '#60a5fa' },
            { label: 'Батарея', value: '81%', color: '#10b981' },
            { label: 'Дальность', value: '0.9 км', color: '#94a3b8' },
            { label: 'Сигнал', value: '−58 дБм', color: '#94a3b8' },
          ] as const).map(({ label, value, color }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: '#475569' }}>{label}</span>
              <span style={{ fontSize: 11, fontFamily: 'monospace', fontWeight: 700, color }}>{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom-right: Mission */}
      <div style={{ ...panel, bottom: 36, right: 14 }}>
        <span style={sectionLabel}>Текущая миссия</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div>
            <div style={{ fontSize: 10, color: '#475569', marginBottom: 2 }}>Объект</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0' }}>Ташкент-Северный Пром. район</div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: '#475569', marginBottom: 4 }}>Прогресс</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1, background: 'rgba(255,255,255,0.08)', borderRadius: 4, height: 5 }}>
                <div style={{ width: '58%', height: '100%', background: '#3b82f6', borderRadius: 4 }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#60a5fa' }}>58%</span>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 10, color: '#475569' }}>Проверено</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#e2e8f0' }}>3 / 5</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: '#475569' }}>Дефекты</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#ef4444' }}>1 крит.</div>
            </div>
          </div>
        </div>
      </div>

      {/* Center scan / alert overlay */}
      {isScan && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}>
          <div style={{
            background: 'rgba(0,0,0,0.78)',
            border: `2px solid ${phaseColor}`,
            borderRadius: 16,
            padding: '20px 36px',
            textAlign: 'center',
            boxShadow: `0 0 40px ${phaseColor}55`,
          }}>
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '0.12em', color: phaseColor, marginBottom: 4 }}>
              {phaseInfo?.phase === 'alert' ? '⚠ ДЕФЕКТ ОБНАРУЖЕН' : '◎ СКАНИРОВАНИЕ'}
            </div>
            <div style={{ fontSize: 12, color: '#cbd5e1' }}>
              {phaseInfo?.phase === 'alert'
                ? 'Критическая аномалия · Немедленный ремонт'
                : `Анализ объекта: ${Math.round((phaseInfo?.scanProgress ?? 0) * 100)}%`}
            </div>
            {phaseInfo?.phase === 'scan' && (
              <div style={{ width: 200, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 4, margin: '10px auto 0', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${Math.round((phaseInfo.scanProgress) * 100)}%`,
                  background: phaseColor,
                  boxShadow: `0 0 8px ${phaseColor}`,
                  borderRadius: 4,
                  transition: 'width 0.15s linear',
                }} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom-center: controls hint */}
      <div style={{
        position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)',
        background: 'rgba(5,10,20,0.6)', backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 8, padding: '5px 14px', whiteSpace: 'nowrap',
      }}>
        <span style={{ fontSize: 10, color: '#475569' }}>
          ЛКМ — вращение · Колесо — масштаб · ПКМ — перемещение
        </span>
      </div>
    </div>
  )
}
