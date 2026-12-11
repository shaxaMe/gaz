import { useState } from 'react'

export function SettingsPage() {
  const [show3D, setShow3D] = useState(true)
  const [showCorridors, setShowCorridors] = useState(true)
  const [notifCritical, setNotifCritical] = useState(true)
  const [notifGas, setNotifGas] = useState(true)
  const [notifBattery, setNotifBattery] = useState(true)
  const [notifMissions, setNotifMissions] = useState(false)

  const cardStyle: React.CSSProperties = {
    background: 'var(--color-bg-700)',
    border: '1px solid var(--color-border-default)',
    borderRadius: 8,
    padding: 20,
    marginBottom: 16,
  }

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 16,
    paddingBottom: 10,
    borderBottom: '1px solid var(--color-border-default)',
    color: 'var(--color-text-primary)',
  }

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 0',
    borderBottom: '1px solid var(--color-border-default)',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: 13,
    color: 'var(--color-text-secondary)',
  }

  const inputStyle: React.CSSProperties = {
    background: 'var(--color-bg-600)',
    border: '1px solid var(--color-border-strong)',
    borderRadius: 6,
    padding: '5px 10px',
    fontSize: 13,
    color: 'var(--color-text-muted)',
    width: 160,
    cursor: 'not-allowed',
  }

  function ToggleSwitch({ checked, _onChange }: { checked: boolean; _onChange: (v: boolean) => void }) {
    return (
      <div
        style={{
          width: 40,
          height: 22,
          borderRadius: 11,
          background: checked ? 'var(--color-operational)' : 'var(--color-bg-500)',
          border: `1px solid ${checked ? 'var(--color-operational)' : 'var(--color-border-strong)'}`,
          position: 'relative',
          cursor: 'not-allowed',
          transition: 'background 0.2s',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 2,
            left: checked ? 18 : 2,
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: 'white',
            transition: 'left 0.2s',
          }}
        />
      </div>
    )
  }

  return (
    <div
      style={{
        padding: '24px',
        height: '100%',
        overflowY: 'auto',
        color: 'var(--color-text-primary)',
      }}
    >
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Настройки</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Управление системными настройками и интерфейсом
        </p>
      </div>

      {/* Demo notice */}
      <div
        style={{
          background: 'rgba(245,158,11,0.08)',
          border: '1px solid rgba(245,158,11,0.3)',
          borderRadius: 8,
          padding: '10px 16px',
          marginBottom: 24,
          fontSize: 13,
          color: 'var(--color-warning)',
        }}
      >
        <strong>ДЕМО СРЕДА</strong> — настройки не изменяются. Все поля только для просмотра.
      </div>

      {/* Section 1: Map settings */}
      <div style={cardStyle}>
        <div style={sectionTitleStyle}>Настройки карты</div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Начальная точка — широта</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
              Default latitude
            </div>
          </div>
          <input
            disabled
            value="39.9000"
            readOnly
            style={inputStyle}
          />
        </div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Начальная точка — долгота</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
              Default longitude
            </div>
          </div>
          <input
            disabled
            value="63.6000"
            readOnly
            style={inputStyle}
          />
        </div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Начальный масштаб</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
              Default zoom level (1–20)
            </div>
          </div>
          <input
            disabled
            value="7"
            readOnly
            style={{ ...inputStyle, width: 80 }}
          />
        </div>

        <div style={{ ...rowStyle, borderBottom: 'none' }}>
          <div>
            <div style={labelStyle}>Режим 3D</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
              Трёхмерный вид
            </div>
          </div>
          <ToggleSwitch checked={show3D} _onChange={setShow3D} />
        </div>

        <div style={{ ...rowStyle, borderBottom: 'none', marginTop: 2 }}>
          <div>
            <div style={labelStyle}>Показывать коридоры трубопроводов</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
              Отображать охранные зоны на карте
            </div>
          </div>
          <ToggleSwitch checked={showCorridors} _onChange={setShowCorridors} />
        </div>
      </div>

      {/* Section 2: Notifications */}
      <div style={cardStyle}>
        <div style={sectionTitleStyle}>Уведомления</div>

        {[
          {
            label: 'Критические инциденты',
            detail: 'Critical incidents immediate alert',
            checked: notifCritical,
            onChange: setNotifCritical,
          },
          {
            label: 'Газовые аномалии',
            detail: 'CH4/H2S threshold exceeded',
            checked: notifGas,
            onChange: setNotifGas,
          },
          {
            label: 'Батарея БПЛА < 20%',
            detail: 'Low battery warning',
            checked: notifBattery,
            onChange: setNotifBattery,
          },
          {
            label: 'Новые миссии',
            detail: 'Mission started/completed',
            checked: notifMissions,
            onChange: setNotifMissions,
          },
        ].map((item, i, arr) => (
          <div
            key={item.label}
            style={{ ...rowStyle, borderBottom: i < arr.length - 1 ? '1px solid var(--color-border-default)' : 'none' }}
          >
            <div>
              <div style={labelStyle}>{item.label}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
                {item.detail}
              </div>
            </div>
            <ToggleSwitch checked={item.checked} _onChange={item.onChange} />
          </div>
        ))}
      </div>

      {/* Section 3: System */}
      <div style={cardStyle}>
        <div style={sectionTitleStyle}>Система</div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Язык интерфейса</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
              Language
            </div>
          </div>
          <select
            disabled
            style={{
              ...inputStyle,
              width: 160,
            }}
          >
            <option value="uz">Ўзбек тили</option>
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </div>

        <div style={rowStyle}>
          <div>
            <div style={labelStyle}>Интервал обновления</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
              Telemetry refresh rate
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              disabled
              value="5"
              readOnly
              style={{ ...inputStyle, width: 60, textAlign: 'center' }}
            />
            <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>сек</span>
          </div>
        </div>

        <div style={{ ...rowStyle, borderBottom: 'none' }}>
          <div>
            <div style={labelStyle}>Демо режим</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
              Симулированные данные
            </div>
          </div>
          <span
            style={{
              fontSize: 11,
              padding: '3px 10px',
              borderRadius: 4,
              background: 'rgba(245,158,11,0.12)',
              color: 'var(--color-warning)',
              fontWeight: 600,
              border: '1px solid rgba(245,158,11,0.3)',
            }}
          >
            Всегда включён
          </span>
        </div>
      </div>
    </div>
  )
}
