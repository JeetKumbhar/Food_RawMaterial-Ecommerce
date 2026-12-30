export const STATUSES = ['Pending', 'Confirmed', 'Preparing', 'Shipped', 'Delivered', 'Cancelled']

// The normal flow moves one step forward; cancelling is normal until delivery
export function isUsualChange(from, to) {
  if (from === 'Delivered' || from === 'Cancelled') return false
  return to === 'Cancelled' || STATUSES.indexOf(to) === STATUSES.indexOf(from) + 1
}

export const historyOf = (order) => order.history ?? [{ status: 'Pending', at: order.createdAt }]

export function changeStatus(order, status, reason = '', now = new Date()) {
  if (status === order.status || (status === 'Cancelled' && !reason.trim())) return order
  const entry = { status, at: now.toISOString(), ...(status === 'Cancelled' && { reason: reason.trim() }) }
  return { ...order, status, history: [...historyOf(order), entry] }
}

export function orderStats(orders, now = new Date()) {
  return {
    total: orders.length,
    recent: orders.filter((o) => now - new Date(o.createdAt) < 86400000).length,
    byStatus: Object.fromEntries(STATUSES.map((s) => [s, orders.filter((o) => o.status === s).length])),
    value: orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.subtotal, 0),
  }
}

// orders must be newest first
export function customersFrom(orders) {
  const map = new Map()
  for (const o of orders) {
    const c = map.get(o.customer.mobile) ?? { id: o.customer.mobile, ...o.customer, orders: [], value: 0 }
    c.orders.push(o)
    if (o.status !== 'Cancelled') c.value += o.subtotal
    map.set(c.id, c)
  }
  return [...map.values()]
}

// form holds numbers as strings
export function validateProduct(f) {
  const errors = {}
  const positive = (x) => Number.isFinite(Number(x)) && Number(x) > 0
  if (!f.name.trim()) errors.name = 'Enter the product name'
  if (!f.category.trim()) errors.category = 'Enter a category'
  if (!f.description.trim()) errors.description = 'Enter a description'
  if (f.kgEnabled && !positive(f.kgPrice)) errors.kgPrice = 'Enter a KG price above 0'
  if (f.bagEnabled && !positive(f.bagPrice)) errors.bagPrice = 'Enter a bag price above 0'
  if (f.bagEnabled && !positive(f.bagWeight)) errors.bagWeight = 'Enter the bag weight in KG'
  if (f.isActive && !f.kgEnabled && !f.bagEnabled) errors.isActive = 'Enable KG or Bag, or make the product inactive'
  return errors
}
