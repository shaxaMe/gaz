import { useEffect, useRef } from 'react'
import { useInspectionStore } from '../store/inspectionStore'
import type { SimAnomaly, AnomalyType, AnomalySeverity } from '../store/inspectionStore'
import { useUAVStore } from '../store/uavStore'
import { PIPELINES } from '../data/pipelines'

const DEG_PER_MS = 8 / 111_320 / 1000

const ANOMALY_TYPES: AnomalyType[] = ['gas_leak', 'temperature', 'pressure', 'damage', 'thermal', 'defect']

const ANOMALY_DESC: Record<AnomalyType, string> = {
  gas_leak: 'Обнаружена утечка газа в стыке трубопровода',
  temperature: 'Тепловая аномалия — зафиксирован перегрев трубопровода',
  pressure: 'Обнаружена аномалия давления',
  damage: 'Обнаружено механическое повреждение трубопровода',
  thermal: 'Зафиксирована подозрительная тепловая сигнатура',
  defect: 'Обнаружен дефект инфраструктуры',
}

function maybeGenerateAnomaly(
  store: ReturnType<typeof useInspectionStore.getState>,
  pipelineId: string,
  lng: number,
  lat: number,
  segIdx: number,
) {
  const roll = Math.random()
  if (roll >= 0.18) {
    store._markSegment(segIdx, 'inspected')
    return
  }
  const isCritical = roll < 0.06
  const severity: AnomalySeverity = isCritical ? 'critical' : 'warning'
  store._markSegment(segIdx, severity)
  const type = ANOMALY_TYPES[Math.floor(Math.random() * ANOMALY_TYPES.length)]
  const anomaly: SimAnomaly = {
    id: `anom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    pipelineId,
    lng,
    lat,
    type,
    severity,
    confidence: Math.round(72 + Math.random() * 25),
    detectedAt: Date.now(),
    tempDelta: isCritical ? 15 + Math.random() * 8 : 4 + Math.random() * 6,
    ppmLevel: type === 'gas_leak' ? (isCritical ? 180 + Math.random() * 100 : 25 + Math.random() * 40) : 0,
    status: 'active',
    description: ANOMALY_DESC[type],
  }
  store._addAnomaly(anomaly)
  store._addEvent({
    id: `ev-anom-${Date.now()}`,
    type: 'anomaly',
    message: `${isCritical ? 'КРИТИЧНО' : 'ПРЕДУПРЕЖДЕНИЕ'}: ${anomaly.description}`,
    timestamp: Date.now(),
    lng,
    lat,
    anomalyId: anomaly.id,
    severity,
  })
}

export function useInspectionSimulation() {
  const rafRef      = useRef<number>(0)
  const lastTimeRef = useRef<number>(0)
  const segIdxRef   = useRef<number>(0)
  const segProgRef  = useRef<number>(0)
  const frameRef    = useRef<number>(0)

  useEffect(() => {
    function animate(timestamp: number) {
      rafRef.current = requestAnimationFrame(animate)

      const store = useInspectionStore.getState()
      if (store.phase !== 'active') {
        lastTimeRef.current = 0
        return
      }

      const { pipelineId, uavId } = store
      if (!pipelineId || !uavId) return

      const pipeline = PIPELINES.find((p) => p.id === pipelineId)
      if (!pipeline || pipeline.coordinates.length < 2) return

      const route = pipeline.coordinates as [number, number][]
      const totalSegs = route.length - 1

      const deltaMs = lastTimeRef.current
        ? Math.min(timestamp - lastTimeRef.current, 100)
        : 16
      lastTimeRef.current = timestamp
      frameRef.current++

      let idx  = segIdxRef.current
      let prog = segProgRef.current

      if (idx >= totalSegs) {
        const last = route[route.length - 1]
        useUAVStore.getState().updateUAVPosition(uavId, { lng: last[0], lat: last[1], heading: 0 })
        store.completeInspection()
        segIdxRef.current  = 0
        segProgRef.current = 0
        return
      }

      const wp0 = route[idx]
      const wp1 = route[idx + 1]
      const dLng = wp1[0] - wp0[0]
      const dLat = wp1[1] - wp0[1]
      const segLen = Math.sqrt(dLng * dLng + dLat * dLat)

      if (segLen < 0.00001) {
        segIdxRef.current = idx + 1
        segProgRef.current = 0
        return
      }

      prog += (DEG_PER_MS * deltaMs) / segLen

      if (prog >= 1.0) {
        prog -= 1.0
        const midLng = (wp0[0] + wp1[0]) / 2
        const midLat = (wp0[1] + wp1[1]) / 2
        if (!store.segmentStates[idx]) {
          maybeGenerateAnomaly(store, pipelineId, midLng, midLat, idx)
        }
        if (idx % 2 === 0) {
          store._addEvent({
            id: `ev-kp-${Date.now()}-${idx}`,
            type: 'checkpoint',
            message: `Контрольная точка КП-${String(idx + 1).padStart(2, '0')} пройдена`,
            timestamp: Date.now(),
            lng: wp0[0],
            lat: wp0[1],
          })
        }
        idx++
        segIdxRef.current = idx
        if (idx >= totalSegs) {
          segProgRef.current = 0
          return
        }
      }
      segProgRef.current = prog

      const p0 = route[idx]
      const p1 = route[idx + 1]
      const lng = p0[0] + (p1[0] - p0[0]) * prog
      const lat = p0[1] + (p1[1] - p0[1]) * prog
      const dxLng = p1[0] - p0[0]
      const dxLat = p1[1] - p0[1]
      const heading = ((Math.atan2(dxLng, dxLat) * 180) / Math.PI + 360) % 360

      useUAVStore.getState().updateUAVPosition(uavId, { lng, lat, heading })

      const overall = (idx + prog) / totalSegs
      store._updateProgress(idx, prog, overall)

      if (frameRef.current % 90 === 0) {
        const t = timestamp * 0.001
        store._updateSensor({
          thermalTemp: 22.0 + Math.sin(t * 0.3 + 1.2) * 2.5 + (Math.random() - 0.5) * 0.4,
          gasConcentration: 0.8 + Math.sin(t * 0.15) * 0.3 + (Math.random() - 0.5) * 0.1,
          windSpeed: 3.2 + Math.sin(t * 0.08) * 1.1 + (Math.random() - 0.5) * 0.2,
          altitude: 80 + Math.sin(t * 0.05) * 8,
        })
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => { cancelAnimationFrame(rafRef.current) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return useInspectionStore.subscribe((s) => {
      if (s.phase === 'idle' || s.phase === 'aborted' || s.phase === 'completed') {
        segIdxRef.current  = 0
        segProgRef.current = 0
        lastTimeRef.current = 0
        frameRef.current   = 0
      }
    })
  }, [])
}
