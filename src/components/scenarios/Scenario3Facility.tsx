import { useState, useEffect, useRef } from 'react'
import { Tabs } from '../ui/Tabs'
import * as THREE from 'three'

type TabId = 'rgb' | 'thermal' | '3d'

const TABS = [
  { id: 'rgb' as TabId, label: "RGB Вид" },
  { id: 'thermal' as TabId, label: 'Тепловой' },
  { id: '3d' as TabId, label: '3D Model' },
]

const RGB_DETECTIONS = [
  { label: 'Блок компрессора', top: '18%', left: '12%', width: 90, height: 56, color: '#22c55e' },
  { label: 'Резервуар-1', top: '22%', left: '62%', width: 68, height: 68, color: '#22c55e' },
  { label: 'Линия трубопровода', top: '62%', left: '8%', width: 200, height: 20, color: '#f59e0b' },
  { label: 'Теплообменник', top: '44%', left: '55%', width: 80, height: 46, color: '#22c55e' },
]

const THERMAL_HOTSPOTS = [
  { label: 'Горячая точка 1: 68.4°C', top: '28%', left: '22%' },
  { label: 'Горячая точка 2: 72.1°C', top: '44%', left: '58%' },
]

function RGBView() {
  return (
    <div style={viewContainerStyle('linear-gradient(160deg, #0d1f2d 0%, #0a2a1a 30%, #0f1a10 60%, #111827 100%)')}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center' as const,
      }}>
        <div style={{ color: '#22c55e', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em' }}>
          GAMMA-1 · RGB ВИД · В ЭФИРЕ
        </div>
        <div style={{ color: '#22c55e44', fontSize: 9, marginTop: 3 }}>● REC</div>
      </div>

      {/* Grid overlay simulating aerial view */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.08 }}>
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`v${i}`} x1={`${(i + 1) * 12.5}%`} y1="0" x2={`${(i + 1) * 12.5}%`} y2="100%" stroke="#22c55e" strokeWidth="0.5" />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={`${(i + 1) * 16.67}%`} x2="100%" y2={`${(i + 1) * 16.67}%`} stroke="#22c55e" strokeWidth="0.5" />
        ))}
      </svg>

      {/* Detection boxes */}
      {RGB_DETECTIONS.map((d) => (
        <div key={d.label} style={{
          position: 'absolute', top: d.top, left: d.left,
          width: d.width, height: d.height,
          border: `1.5px solid ${d.color}`,
          borderRadius: 2,
          boxShadow: `0 0 6px ${d.color}44`,
        }}>
          <span style={{
            position: 'absolute', top: -16, left: 0,
            fontSize: 9, color: d.color, fontWeight: 600,
            background: '#00000088', padding: '1px 4px', borderRadius: 2,
            whiteSpace: 'nowrap' as const,
          }}>
            {d.label}
          </span>
        </div>
      ))}
    </div>
  )
}

function ThermalView() {
  return (
    <div style={viewContainerStyle('linear-gradient(160deg, #1a0a00 0%, #3d0c00 25%, #200800 55%, #0d0d0d 100%)')}>
      {/* Thermal color blobs */}
      <div style={{
        position: 'absolute', top: '20%', left: '15%', width: 100, height: 70,
        background: 'radial-gradient(ellipse, #ef444488 0%, transparent 70%)',
        borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute', top: '35%', left: '50%', width: 90, height: 60,
        background: 'radial-gradient(ellipse, #f97316aa 0%, transparent 70%)',
        borderRadius: '50%',
      }} />

      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center' as const,
      }}>
        <div style={{ color: '#f97316', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em' }}>
          GAMMA-1 · ТЕПЛОВИЗОР · В ЭФИРЕ
        </div>
      </div>

      {/* Hotspot markers */}
      {THERMAL_HOTSPOTS.map((h) => (
        <div key={h.label} style={{ position: 'absolute', top: h.top, left: h.left }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            border: '2px solid #ef4444',
            animation: 'pulse 1.5s infinite',
            boxShadow: '0 0 8px #ef444466',
          }} />
          <span style={{
            position: 'absolute', top: 38, left: '50%', transform: 'translateX(-50%)',
            fontSize: 9, color: '#ef4444', fontWeight: 600,
            background: '#00000099', padding: '2px 5px', borderRadius: 2,
            whiteSpace: 'nowrap' as const,
          }}>
            {h.label}
          </span>
        </div>
      ))}

      {/* Pulse animation via style tag */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.15); }
        }
      `}</style>
    </div>
  )
}

function ThreeDView() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    const width = el.clientWidth
    const height = el.clientHeight

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0a0f1a)
    scene.fog = new THREE.Fog(0x0a0f1a, 18, 35)

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(10, 8, 12)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(window.devicePixelRatio)
    el.appendChild(renderer.domElement)

    // Lights
    scene.add(new THREE.AmbientLight(0x334466, 1.5))
    const point = new THREE.PointLight(0x4488ff, 2, 20)
    point.position.set(5, 8, 5)
    scene.add(point)

    const edgeMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.8 })
    const wireMat = new THREE.LineBasicMaterial({ color: 0x3b82f6 })

    function addBox(x: number, y: number, z: number, w: number, h: number, d: number) {
      const geo = new THREE.BoxGeometry(w, h, d)
      const mesh = new THREE.Mesh(geo, edgeMat)
      mesh.position.set(x, y, z)
      scene.add(mesh)
      const edges = new THREE.EdgesGeometry(geo)
      const wire = new THREE.LineSegments(edges, wireMat)
      wire.position.copy(mesh.position)
      scene.add(wire)
    }

    function addCylinder(x: number, y: number, z: number, r: number, h: number) {
      const geo = new THREE.CylinderGeometry(r, r, h, 16)
      const mesh = new THREE.Mesh(geo, edgeMat)
      mesh.position.set(x, y, z)
      scene.add(mesh)
      const edges = new THREE.EdgesGeometry(geo)
      const wire = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x06b6d4 }))
      wire.position.copy(mesh.position)
      scene.add(wire)
    }

    // Ground grid
    const grid = new THREE.GridHelper(20, 20, 0x1e293b, 0x0f172a)
    scene.add(grid)

    // Buildings
    addBox(-2, 0.75, -1, 3.5, 1.5, 2.5)   // Main building
    addBox(2.5, 0.5, 0, 2, 1, 2)           // Secondary building
    addBox(-3, 0.4, 2, 2.5, 0.8, 1.5)     // Storage block

    // Tanks / chimneys
    addCylinder(1, 1.2, -3, 0.6, 2.4)     // Storage tank
    addCylinder(-1.5, 1.8, -2.5, 0.25, 3.6) // Chimney

    // Pivot group for rotation
    const pivot = new THREE.Group()
    scene.children.forEach((c) => { if (c !== grid) { scene.remove(c); pivot.add(c) } })
    // Re-add lights and grid directly
    scene.add(new THREE.AmbientLight(0x334466, 1.5))
    scene.add(point)
    scene.add(grid)
    scene.add(pivot)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      pivot.rotation.y += 0.004
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      renderer.dispose()
      if (el.contains(renderer.domElement)) {
        el.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div style={{ position: 'relative', height: 200, borderRadius: 5, overflow: 'hidden', background: '#0a0f1a' }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute', bottom: 6, left: 8,
        fontSize: 9, color: '#3b82f699', fontWeight: 600, letterSpacing: '0.06em',
      }}>
        GAMMA-1 · 3D MODEL · DEMO
      </div>
    </div>
  )
}

function viewContainerStyle(bg: string): React.CSSProperties {
  return {
    position: 'relative',
    height: 200,
    borderRadius: 5,
    overflow: 'hidden',
    background: bg,
  }
}

export function Scenario3Facility() {
  const [activeTab, setActiveTab] = useState<string>('rgb')

  return (
    <div style={cardStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <span style={titleStyle}>СЦЕНАРИЙ 3 — ИНСПЕКЦИЯ ОБЪЕКТА</span>
        <span style={demoBadgeStyle}>ДЕМО СРЕДА</span>
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: 10 }}>
        <Tabs tabs={TABS} active={activeTab} onChange={setActiveTab} />
      </div>

      {/* Tab content */}
      {activeTab === 'rgb' && <RGBView />}
      {activeTab === 'thermal' && <ThermalView />}
      {activeTab === '3d' && <ThreeDView />}

      {/* Inspection metrics */}
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        {[
          { label: 'Проверено точек', value: '12/14' },
          { label: 'Аномалии', value: '2' },
          { label: 'Последняя проверка', value: '09:14' },
        ].map((m) => (
          <div key={m.label} style={metricCellStyle}>
            <div style={{ color: 'var(--color-text-muted)', fontSize: 9, marginBottom: 3 }}>{m.label}</div>
            <div style={{ color: 'var(--color-text-primary)', fontSize: 13, fontWeight: 700, fontFamily: 'monospace' }}>
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom note */}
      <div style={{ marginTop: 10, paddingTop: 8, borderTop: '1px solid var(--color-border-default)' }}>
        <span style={{ color: 'var(--color-text-muted)', fontSize: 10 }}>
          ⚠ ДЕМО ДАННЫЕ
        </span>
      </div>
    </div>
  )
}

const cardStyle: React.CSSProperties = {
  position: 'absolute',
  bottom: 24,
  left: 24,
  width: 480,
  background: 'var(--color-bg-800)',
  border: '1px solid var(--color-border-default)',
  borderRadius: 8,
  padding: '14px 16px',
  zIndex: 100,
  boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
}

const headerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 10,
}

const titleStyle: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: '0.08em',
  color: 'var(--color-operational)',
  fontVariant: 'small-caps',
  textTransform: 'uppercase',
}

const demoBadgeStyle: React.CSSProperties = {
  fontSize: 9,
  fontWeight: 700,
  padding: '2px 6px',
  borderRadius: 3,
  background: '#f97316',
  color: '#fff',
  letterSpacing: '0.05em',
}

const metricCellStyle: React.CSSProperties = {
  flex: 1,
  background: 'var(--color-bg-700)',
  border: '1px solid var(--color-border-default)',
  borderRadius: 6,
  padding: '7px 10px',
}
