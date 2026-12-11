export const UAV_STATUS_COLOR: Record<string, string> = {
  active: '#3b82f6',
  returning: '#f59e0b',
  standby: '#94a3b8',
  offline: '#475569',
  emergency: '#ef4444',
}

export function createUAVIconHTML(
  size: number,
  color: string,
  selected: boolean,
  status: string,
): string {
  const c = size / 2
  const o = size * 0.33 / Math.SQRT2
  const rotorR = size * 0.13
  const bodyH = size * 0.145
  const bx = c - bodyH

  // Heading arrow — tip stays inside SVG viewbox to avoid marker clipping
  const arrowTip  = c - size * 0.42        // tip near top of viewbox (inside)
  const arrowBase = c - bodyH - size * 0.04 // base just above body top
  const arrowW    = size * 0.14             // half-width of arrowhead base

  const selRing = selected
    ? `<circle cx="${c}" cy="${c}" r="${c - 2}" fill="none" stroke="${color}" stroke-width="1.2" stroke-dasharray="3 4" opacity="0.6"/>`
    : ''
  const pulseRing = status === 'active'
    ? `<circle cx="${c}" cy="${c}" r="${c * 0.72}" fill="none" stroke="${color}" stroke-width="0.8" opacity="0.18"/>`
    : ''
  const sw = Math.max(1.5, size * 0.055)

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" style="display:block;overflow:visible;">
    ${selRing}${pulseRing}
    <line x1="${c}" y1="${c}" x2="${c-o}" y2="${c-o}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>
    <line x1="${c}" y1="${c}" x2="${c+o}" y2="${c-o}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>
    <line x1="${c}" y1="${c}" x2="${c-o}" y2="${c+o}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>
    <line x1="${c}" y1="${c}" x2="${c+o}" y2="${c+o}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>
    <circle cx="${c-o}" cy="${c-o}" r="${rotorR}" fill="${color}18" stroke="${color}" stroke-width="1.2"/>
    <circle cx="${c+o}" cy="${c-o}" r="${rotorR}" fill="${color}18" stroke="${color}" stroke-width="1.2"/>
    <circle cx="${c-o}" cy="${c+o}" r="${rotorR}" fill="${color}18" stroke="${color}" stroke-width="1.2"/>
    <circle cx="${c+o}" cy="${c+o}" r="${rotorR}" fill="${color}18" stroke="${color}" stroke-width="1.2"/>
    <rect x="${bx}" y="${bx}" width="${bodyH*2}" height="${bodyH*2}" rx="2" fill="${selected ? color : color+'cc'}" stroke="${color}" stroke-width="1"/>
    <circle cx="${c}" cy="${c}" r="${Math.max(1.5,size*0.04)}" fill="white" opacity="0.65"/>
    <polygon points="${c},${arrowTip} ${c-arrowW},${arrowBase} ${c+arrowW},${arrowBase}" fill="white" opacity="0.92"/>
  </svg>`
}
