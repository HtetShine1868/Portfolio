import { describe, expect, it } from 'vitest'
import { simulateCheckout } from './checkoutSim'

const last = (scenario: 'last-item' | 'double-click', guarded: boolean) =>
  simulateCheckout(scenario, guarded).steps.at(-1)

describe('checkout simulation', () => {
  it('sells the last item once when stock is guarded', () => {
    expect(last('last-item', true)).toMatchObject({ stock: 0, orders: 1, tone: 'blocked' })
    expect(simulateCheckout('last-item', true).safe).toBe(true)
  })

  it('oversells the last item without the guard', () => {
    expect(last('last-item', false)).toMatchObject({ stock: -1, orders: 2, tone: 'bad' })
    expect(simulateCheckout('last-item', false).safe).toBe(false)
  })

  it('creates one order from a repeated submission with the same key', () => {
    expect(last('double-click', true)).toMatchObject({ stock: 4, orders: 1, tone: 'blocked' })
  })

  it('creates two orders from a repeated submission without a key', () => {
    expect(last('double-click', false)).toMatchObject({ stock: 3, orders: 2, tone: 'bad' })
  })
})
