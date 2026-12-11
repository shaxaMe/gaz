import { Building2, Wrench } from 'lucide-react'
import { PanelContainer } from './PanelContainer'
import { StatusBadge } from '../ui/StatusBadge'
import { DataRow } from '../ui/DataRow'
import { useUIStore } from '../../store/uiStore'
import { FACILITIES } from '../../data/facilities'

const TYPE_LABEL: Record<string, string> = {
  'compressor-station': 'Компрессорная станция',
  'distribution-hub': 'Распределительный узел',
  'pumping-station': 'Насосная станция',
  'storage-tank': 'Резервуар хранения',
  'processing-plant': 'Нефтеперерабатывающий завод',
}

export function FacilityPanel() {
  const selectedId = useUIStore((s) => s.selectedFacilityId)
  const facility = FACILITIES.find((f) => f.id === selectedId)

  if (!facility) return null

  return (
    <PanelContainer title={facility.name} subtitle={TYPE_LABEL[facility.type]}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <StatusBadge status={facility.status} />
      </div>

      <div style={{ background: 'var(--color-bg-700)', borderRadius: 6, padding: '10px 12px', border: '1px solid var(--color-border-subtle)', marginBottom: 12 }}>
        <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{facility.description}</div>
      </div>

      <div style={{ marginBottom: 14 }}>
        <DataRow label="Оператор" value={facility.operator} />
        <DataRow label="Координаты" value={`${facility.lat.toFixed(5)}°N ${facility.lng.toFixed(5)}°E`} mono />
        <DataRow label="Введён в эксплуатацию" value={new Date(facility.commissionDate).getFullYear().toString()} />
        <DataRow label="Последняя инспекция" value={new Date(facility.lastInspection).toLocaleDateString('ru-RU')} />
      </div>

      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Wrench size={12} /> ТОЧКИ ИНСПЕКЦИИ
        </div>
        {facility.inspectionPoints.map((ip) => (
          <div key={ip.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid var(--color-border-subtle)' }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--color-text-primary)' }}>{ip.name}</div>
              <div style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>{ip.type} · {new Date(ip.lastInspected).toLocaleDateString('ru-RU')}</div>
            </div>
            <StatusBadge status={ip.status} />
          </div>
        ))}
      </div>
    </PanelContainer>
  )
}
