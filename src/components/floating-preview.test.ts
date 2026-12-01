import { describe, expect, test } from 'bun:test'
import { placeFloating, stepSpring, type Spring } from './floating-preview'

const viewport = { width: 800, height: 600 }
const size = { width: 200, height: 60 }

describe('placeFloating', () => {
  test('centres above the anchor line', () => {
    expect(placeFloating({ x: 400, y: 300, height: 20 }, size, viewport)).toEqual({ x: 300, y: 230, side: 'top' })
  })

  test('flips below when there is no room above', () => {
    expect(placeFloating({ x: 400, y: 40, height: 20 }, size, viewport)).toEqual({ x: 300, y: 70, side: 'bottom' })
  })

  test('stays inside the viewport near an edge', () => {
    expect(placeFloating({ x: 10, y: 300, height: 20 }, size, viewport).x).toBe(8)
    expect(placeFloating({ x: 795, y: 300, height: 20 }, size, viewport).x).toBe(592)
  })
})

describe('stepSpring', () => {
  test('settles on the target, overshooting slightly on the way', () => {
    let s: Spring = { value: 0, velocity: 0 }
    let peak = 0
    for (let i = 0; i < 120; i++) {
      s = stepSpring(s, 100, 1 / 60)
      peak = Math.max(peak, s.value)
    }
    expect(Math.abs(s.value - 100)).toBeLessThan(0.1)
    expect(peak).toBeGreaterThan(100)
    expect(peak).toBeLessThan(110)
  })
})
