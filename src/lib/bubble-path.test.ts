import { describe, expect, test } from 'bun:test'
import { buildBubblePath, type BubbleSide } from './bubble-path'

describe('buildBubblePath', () => {
  test('returns empty string for zero-sized boxes', () => {
    expect(buildBubblePath({ width: 0, height: 40, radius: 8 })).toBe('')
    expect(buildBubblePath({ width: 100, height: 0, radius: 8 })).toBe('')
  })

  test('produces a single closed path with cubic beak on all four sides', () => {
    const sides: BubbleSide[] = ['top', 'bottom', 'left', 'right']
    for (const side of sides) {
      const d = buildBubblePath({
        width: 160,
        height: 80,
        radius: 12,
        side,
        arrowOffset: 60,
        arrowWidth: 20,
        arrowHeight: 6.5,
      })
      expect(d.startsWith('M ')).toBe(true)
      expect(d.endsWith(' Z')).toBe(true)
      expect(d).not.toContain('NaN')
      expect(d.match(/\bC /g)?.length).toBe(3)
    }
  })

  test('protrudes outward on the edge facing the trigger', () => {
    const top = buildBubblePath({ width: 120, height: 40, radius: 8, side: 'top', arrowHeight: 6 })
    expect(top).toContain('46')

    const bottom = buildBubblePath({ width: 120, height: 40, radius: 8, side: 'bottom', arrowHeight: 6 })
    expect(bottom).toContain('-6')

    const left = buildBubblePath({ width: 120, height: 60, radius: 8, side: 'left', arrowHeight: 6 })
    expect(left).toContain('126')

    const right = buildBubblePath({ width: 120, height: 60, radius: 8, side: 'right', arrowHeight: 6 })
    expect(right).toContain('-6')
  })

  test('clamps beak inside corner radii so it never overhangs a corner', () => {
    const d = buildBubblePath({
      width: 100,
      height: 40,
      radius: 12,
      side: 'bottom',
      arrowOffset: 2,
      arrowWidth: 20,
      arrowHeight: 6,
    })
    // Leftmost beak start must be >= radius (12), not 2 - 10 = -8
    expect(d).toContain('L 12 0')
    expect(d).not.toContain('L -8 0')

    const dRight = buildBubblePath({
      width: 100,
      height: 40,
      radius: 12,
      side: 'bottom',
      arrowOffset: 99,
      arrowWidth: 20,
      arrowHeight: 6,
    })
    // Rightmost beak end must be <= width - radius (88)
    expect(dRight).toContain('L 68 0')
    expect(dRight).toContain('88 0')
  })

  test('gracefully narrows or omits beak on tiny boxes', () => {
    const narrow = buildBubblePath({
      width: 28,
      height: 24,
      radius: 8,
      side: 'top',
      arrowWidth: 20,
      arrowHeight: 6,
    })
    expect(narrow).not.toContain('NaN')
    expect(narrow.match(/\bC /g)?.length).toBe(3)

    const pill = buildBubblePath({
      width: 20,
      height: 20,
      radius: 10,
      side: 'top',
      arrowWidth: 20,
      arrowHeight: 6,
    })
    expect(pill).not.toContain('NaN')
    expect(pill.match(/\bC /g)).toBeNull()
  })

  test('draws plain rounded rect when arrow is false', () => {
    const d = buildBubblePath({
      width: 120,
      height: 48,
      radius: 10,
      side: 'bottom',
      arrow: false,
    })
    expect(d.match(/\bC /g)).toBeNull()
    expect(d.endsWith(' Z')).toBe(true)
  })
})
