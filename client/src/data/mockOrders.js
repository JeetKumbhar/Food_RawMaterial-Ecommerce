// Invented sample orders for the demo
const make = (n, day, status, name, mobile, lines, reason) => {
  const createdAt = `2026-12-${String(day).padStart(2, '0')}T10:30:00+05:30`
  const flow = ['Pending', 'Confirmed', 'Preparing', 'Shipped', 'Delivered']
  const passed = status === 'Cancelled' ? ['Pending', 'Cancelled'] : flow.slice(0, flow.indexOf(status) + 1)
  return {
    orderNumber: `SAMPLE-${1000 + n}`,
    createdAt,
    status,
    history: passed.map((s) => ({ status: s, at: createdAt, ...(s === 'Cancelled' && { reason }) })),
    customer: { name, mobile, email: '', address: 'Sample address', city: 'Pune', state: 'Maharashtra', pincode: '411001', instructions: '' },
    lines,
    subtotal: lines.reduce((sum, l) => sum + l.subtotal, 0),
    deliveryCharge: null,
    paymentMethod: 'Cash on Delivery',
  }
}

const line = (id, name, image, unit, quantity, price, weightInKg = null) =>
  ({ productId: id, name, image, unit, quantity, price, weightInKg, subtotal: quantity * price })
const onion = (q) => line('onion-001', 'Fresh Red Onion', '/images/onion.webp', 'bag', q, 1200, 50)
const potato = (q) => line('potato-001', 'Fresh Potato', '/images/potato.webp', 'kg', q, 30)
const garlic = (q) => line('garlic-001', 'Fresh Garlic', '/images/garlic.webp', 'kg', q, 120)

export const mockOrders = [
  make(1, 12, 'Delivered', 'Sample Hotel', '9000000001', [onion(4), garlic(5)]),
  make(2, 18, 'Cancelled', 'Sample Caterer', '9000000002', [potato(100)], 'Sample: customer asked to cancel'),
  make(3, 22, 'Delivered', 'Sample Caterer', '9000000002', [onion(2)]),
  make(4, 26, 'Shipped', 'Sample Hotel', '9000000001', [potato(150)]),
  make(5, 28, 'Preparing', 'Sample Store', '9000000003', [garlic(10), potato(40)]),
  make(6, 29, 'Confirmed', 'Sample Canteen', '9000000004', [onion(1)]),
  make(7, 30, 'Pending', 'Sample Store', '9000000003', [onion(3)]),
]
