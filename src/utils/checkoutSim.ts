/**
 * A browser model of two rules in the e-commerce back end: stock is only taken
 * while enough remains, and one idempotency key creates at most one order.
 * Nothing here talks to a server.
 */
export type Scenario = 'last-item' | 'double-click'

export interface SimStep {
  actor: string
  action: string
  result: string
  tone: 'info' | 'ok' | 'blocked' | 'bad'
  stock: number
  orders: number
}

export interface SimResult {
  startStock: number
  steps: SimStep[]
  verdict: string
  safe: boolean
}

const step = (actor: string, action: string, result: string, tone: SimStep['tone'], stock: number, orders: number): SimStep => ({
  actor,
  action,
  result,
  tone,
  stock,
  orders,
})

export function simulateCheckout(scenario: Scenario, guarded: boolean): SimResult {
  if (scenario === 'last-item') {
    return guarded
      ? {
          startStock: 1,
          safe: true,
          verdict: 'One order, and stock stops at 0.',
          steps: [
            step('Buyer A', 'Takes 1 only if at least 1 is left', 'Stock updated. Order created.', 'ok', 0, 1),
            step('Buyer B', 'Takes 1 only if at least 1 is left', 'Nothing to take. Told it is out of stock.', 'blocked', 0, 1),
          ],
        }
      : {
          startStock: 1,
          safe: false,
          verdict: 'Two orders for one item: oversold.',
          steps: [
            step('Buyer A', 'Reads the stock', 'Sees 1 left.', 'info', 1, 0),
            step('Buyer B', 'Reads the stock', 'Also sees 1 left.', 'info', 1, 0),
            step('Buyer A', 'Creates the order and subtracts 1', 'Order created.', 'ok', 0, 1),
            step('Buyer B', 'Creates the order and subtracts 1', 'Order created for an item that is gone.', 'bad', -1, 2),
          ],
        }
  }

  return guarded
    ? {
        startStock: 5,
        safe: true,
        verdict: 'One order, however many times the button is pressed.',
        steps: [
          step('First click', 'Sends the order with a new key', 'Key claimed. Order created.', 'ok', 4, 1),
          step('Second click', 'Sends the same key again', 'Key already used. The first order is returned.', 'blocked', 4, 1),
        ],
      }
    : {
        startStock: 5,
        safe: false,
        verdict: 'The customer now has two orders.',
        steps: [
          step('First click', 'Sends the order', 'Order created.', 'ok', 4, 1),
          step('Second click', 'Sends it again', 'A second order is created.', 'bad', 3, 2),
        ],
      }
}
