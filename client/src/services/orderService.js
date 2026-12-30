// Demo only: orders stay in this browser and are never sent anywhere
import { mockOrders } from '../data/mockOrders'
import { createStore } from './storage'

// Holds orders placed in this browser, plus edited copies of sample orders
const store = createStore('demo-orders', [])
const isSample = (o) => o.orderNumber.startsWith('SAMPLE-')

export function getOrders() {
  const saved = store.read()
  const untouched = mockOrders.filter((m) => !saved.some((s) => s.orderNumber === m.orderNumber))
  return [...saved, ...untouched].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
}

export const getOrder = (number) => getOrders().find((o) => o.orderNumber === number)
export const getLatestPlacedOrder = () => getOrders().find((o) => !isSample(o))

export function saveOrder(order) {
  const rest = store.read().filter((o) => o.orderNumber !== order.orderNumber)
  return store.write([order, ...rest])
}
