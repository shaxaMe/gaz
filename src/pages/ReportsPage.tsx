const REPORTS = [
  {
    icon: '📊',
    title: 'Еженедельный отчёт мониторинга',
    description: 'Итоговый отчёт по мониторингу БПЛА и инспекции трубопровода',
    dateRange: '25 нояб. – 01 дек. 2024',
    status: 'ready' as const,
  },
  {
    icon: '🗒️',
    title: 'Анализ газовых аномалий',
    description: 'Анализ изменений концентрации CH4 и H2S',
    dateRange: 'Ноябрь 2024',
    status: 'ready' as const,
  },
  {
    icon: '📊',
    title: 'Отчёт инспекции трубопровода',
    description: 'Техническое состояние всех магистральных трубопроводов',
    dateRange: '1–30 нояб. 2024',
    status: 'generating' as const,
  },
  {
    icon: '🗒️',
    title: 'Состояние парка БПЛА',
    description: 'Техническое состояние БПЛА и техническое обслуживание',
    dateRange: 'Декабрь 2024',
    status: 'generating' as const,
  },
  {
    icon: '📊',
    title: 'Статистика чрезвычайных инцидентов',
    description: 'Анализ обнаруженных инцидентов и времени реагирования',
    dateRange: 'Q4 2024',
    status: 'planned' as const,
  },
  {
    icon: '🗒️',
    title: 'Ежемесячный сводный отчёт',
    description: 'Сводный отчёт по всем показателям системы',
    dateRange: 'Декабрь 2024',
    status: 'planned' as const,
  },
]

const statusConfig = {
  ready: { label: 'Готов', color: 'var(--color-operational)', bg: 'rgba(34,197,94,0.12)' },
  generating: { label: 'Формируется', color: 'var(--color-warning)', bg: 'rgba(245,158,11,0.12)' },
  planned: { label: 'Запланирован', color: 'var(--color-standby)', bg: 'rgba(148,163,184,0.12)' },
}

export function ReportsPage() {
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
        <h1 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Отчёты</h1>
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
          Просмотр и загрузка отчётов мониторинга и анализа
        </p>
      </div>

      <div
        style={{
          background: 'rgba(245,158,11,0.08)',
          border: '1px solid rgba(245,158,11,0.3)',
          borderRadius: 8,
          padding: '10px 16px',
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          fontSize: 13,
          color: 'var(--color-warning)',
        }}
      >
        <span>⚠</span>
        <span>
          <strong>ДЕМО СРЕДА</strong> — Отчёты симулированы. Функция загрузки недоступна.
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {REPORTS.map((report, i) => {
          const cfg = statusConfig[report.status]
          return (
            <div
              key={i}
              style={{
                background: 'var(--color-bg-700)',
                border: '1px solid var(--color-border-default)',
                borderRadius: 8,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ fontSize: 28, lineHeight: 1, flexShrink: 0 }}>{report.icon}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{report.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
                    {report.description}
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ color: 'var(--color-text-muted)' }}>Период:</span>
                {report.dateRange}
              </div>
              <div
                style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginTop: 'auto', paddingTop: 8, borderTop: '1px solid var(--color-border-default)',
                }}
              >
                <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 4, background: cfg.bg, color: cfg.color, fontWeight: 600 }}>
                  {cfg.label}
                </span>
                <button
                  disabled
                  style={{
                    padding: '5px 14px', fontSize: 12, borderRadius: 6,
                    border: '1px solid var(--color-border-default)',
                    background: 'var(--color-bg-600)', color: 'var(--color-text-muted)',
                    cursor: 'not-allowed', opacity: 0.5,
                  }}
                >
                  Скачать
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
