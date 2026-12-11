import { FACILITIES } from '../data/facilities'
import { useUIStore } from '../store/uiStore'

const statusColor: Record<string, string> = {
  operational: 'var(--color-operational)',
  warning: 'var(--color-warning)',
  critical: 'var(--color-critical)',
  offline: 'var(--color-standby)',
}

const statusLabel: Record<string, string> = {
  operational: 'Работает',
  warning: 'Предупреждение',
  critical: 'Критично',
  offline: 'Офлайн',
}

const typeLabel: Record<string, string> = {
  'processing-plant': 'Нефтеперерабатывающий завод',
  'compressor-station': 'Компрессорная станция',
  'distribution-hub': 'Распределительный узел',
  'metering-station': 'Измерительная станция',
}

const typeBadgeColor: Record<string, string> = {
  'processing-plant': '#7c3aed',
  'compressor-station': 'var(--color-mission)',
  'distribution-hub': 'var(--color-analytics)',
  'metering-station': 'var(--color-standby)',
}

export function FacilitiesPage() {
  const { openPanel } = useUIStore()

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
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Объекты</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Промышленные объекты и контрольные точки осмотра
        </p>
      </div>

      {/* Summary row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          marginBottom: 24,
        }}
      >
        {[
          { label: 'Всего объектов', value: FACILITIES.length, color: 'var(--color-mission)' },
          {
            label: 'Работают',
            value: FACILITIES.filter(f => f.status === 'operational').length,
            color: 'var(--color-operational)',
          },
          {
            label: 'Предупреждения',
            value: FACILITIES.filter(f => f.status === 'warning').length,
            color: 'var(--color-warning)',
          },
        ].map(s => (
          <div
            key={s.label}
            style={{
              background: 'var(--color-bg-700)',
              border: '1px solid var(--color-border-default)',
              borderRadius: 8,
              padding: 16,
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
            <div
              style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Grid of facility cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
        }}
      >
        {FACILITIES.map(fac => (
          <div
            key={fac.id}
            style={{
              background: 'var(--color-bg-700)',
              border: '1px solid var(--color-border-default)',
              borderRadius: 8,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            {/* Header */}
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{fac.name}</div>
              <span
                style={{
                  fontSize: 11,
                  background: `${typeBadgeColor[fac.type] ?? '#374266'}22`,
                  color: typeBadgeColor[fac.type] ?? 'var(--color-standby)',
                  border: `1px solid ${typeBadgeColor[fac.type] ?? 'var(--color-border-strong)'}44`,
                  borderRadius: 4,
                  padding: '2px 8px',
                }}
              >
                {typeLabel[fac.type] ?? fac.type}
              </span>
            </div>

            {/* Status */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: statusColor[fac.status] ?? 'var(--color-standby)',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 13,
                  color: statusColor[fac.status] ?? 'var(--color-text-primary)',
                }}
              >
                {statusLabel[fac.status] ?? fac.status}
              </span>
            </div>

            {/* Meta info */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                fontSize: 12,
                color: 'var(--color-text-muted)',
              }}
            >
              <div>
                <span style={{ color: 'var(--color-text-secondary)' }}>Оператор: </span>
                {fac.operator}
              </div>
              <div>
                <span style={{ color: 'var(--color-text-secondary)' }}>
                  Последняя проверка:{' '}
                </span>
                {fac.lastInspection}
              </div>
              <div>
                <span style={{ color: 'var(--color-text-secondary)' }}>
                  Контрольных точек:{' '}
                </span>
                {fac.inspectionPoints.length} шт.
              </div>
            </div>

            {/* Description */}
            <div
              style={{
                fontSize: 12,
                color: 'var(--color-text-muted)',
                borderTop: '1px solid var(--color-border-default)',
                paddingTop: 8,
              }}
            >
              {fac.description}
            </div>

            {/* Action button */}
            <button
              onClick={() => openPanel('facility', fac.id)}
              style={{
                padding: '7px 12px',
                fontSize: 12,
                borderRadius: 6,
                border: '1px solid var(--color-border-strong)',
                background: 'var(--color-bg-500)',
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
                marginTop: 'auto',
              }}
            >
              Подробнее
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
