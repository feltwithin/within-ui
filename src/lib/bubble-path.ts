export type BubbleSide = 'top' | 'bottom' | 'left' | 'right'

export interface BubblePathOptions {
  width: number
  height: number
  radius: number
  side?: BubbleSide | undefined
  arrow?: boolean | undefined
  arrowOffset?: number | undefined
  arrowWidth?: number | undefined
  arrowHeight?: number | undefined
}

const fmt = (n: number) => Number(n.toFixed(2))

function beakSegments(
  sx: number,
  sy: number,
  tx: number,
  ty: number,
  nx: number,
  ny: number,
  hw: number,
  ah: number,
) {
  const pt = (along: number, out: number) =>
    `${fmt(sx + tx * along + nx * out)} ${fmt(sy + ty * along + ny * out)}`

  return [
    `C ${pt(-0.65 * hw, 0)} ${pt(-0.48 * hw, 0.22 * ah)} ${pt(-0.145 * hw, 0.84 * ah)}`,
    `C ${pt(-0.068 * hw, ah)} ${pt(0.068 * hw, ah)} ${pt(0.145 * hw, 0.84 * ah)}`,
    `C ${pt(0.48 * hw, 0.22 * ah)} ${pt(0.65 * hw, 0)} ${pt(hw, 0)}`,
  ].join(' ')
}

export function buildBubblePath({
  width,
  height,
  radius,
  side = 'top',
  arrow = true,
  arrowOffset,
  arrowWidth = 20,
  arrowHeight = 6.5,
}: BubblePathOptions): string {
  const w = Math.max(0, width)
  const h = Math.max(0, height)
  if (w === 0 || h === 0) return ''

  const r = Math.min(Math.max(0, radius), w / 2, h / 2)
  const isVertical = side === 'top' || side === 'bottom'
  const edgeLen = isVertical ? w : h
  const avail = Math.max(0, edgeLen - 2 * r)
  const effW = arrow && arrowHeight > 0 ? Math.min(Math.max(0, arrowWidth), avail) : 0
  const hasBeak = effW >= 2
  const hw = effW / 2
  const ah = hasBeak ? Math.min(arrowHeight, arrowHeight * (effW / Math.max(arrowWidth, 1))) : 0

  const rawCenter = arrowOffset !== undefined && Number.isFinite(arrowOffset) ? arrowOffset : edgeLen / 2
  const center = hasBeak
    ? Math.min(Math.max(rawCenter, r + hw), edgeLen - r - hw)
    : edgeLen / 2

  const parts: string[] = [`M ${fmt(r)} 0`]

  if (hasBeak && side === 'bottom') {
    parts.push(`L ${fmt(center - hw)} 0`)
    parts.push(beakSegments(center, 0, 1, 0, 0, -1, hw, ah))
  }
  parts.push(`L ${fmt(w - r)} 0`)
  if (r > 0) parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(w)} ${fmt(r)}`)

  if (hasBeak && side === 'left') {
    parts.push(`L ${fmt(w)} ${fmt(center - hw)}`)
    parts.push(beakSegments(w, center, 0, 1, 1, 0, hw, ah))
  }
  parts.push(`L ${fmt(w)} ${fmt(h - r)}`)
  if (r > 0) parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(w - r)} ${fmt(h)}`)

  if (hasBeak && side === 'top') {
    parts.push(`L ${fmt(center + hw)} ${fmt(h)}`)
    parts.push(beakSegments(center, h, -1, 0, 0, 1, hw, ah))
  }
  parts.push(`L ${fmt(r)} ${fmt(h)}`)
  if (r > 0) parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 0 ${fmt(h - r)}`)

  if (hasBeak && side === 'right') {
    parts.push(`L 0 ${fmt(center + hw)}`)
    parts.push(beakSegments(0, center, 0, -1, -1, 0, hw, ah))
  }
  parts.push(`L 0 ${fmt(r)}`)
  if (r > 0) parts.push(`A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(r)} 0`)

  parts.push('Z')
  return parts.join(' ')
}
