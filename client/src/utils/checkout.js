export const emptyForm = { name: '', mobile: '', address: '', city: '', state: '', pincode: '', email: '', instructions: '' }

// Accepts spaces, hyphens and a +91 or 0 prefix
export const normalizeMobile = (value) => value.replace(/[\s-]/g, '').replace(/^(\+91|91(?=\d{10}$)|0)/, '')

export function validateCheckout(form) {
  const v = Object.fromEntries(Object.entries(form).map(([k, x]) => [k, x.trim()]))
  const errors = {}
  if (!v.name) errors.name = 'Enter your full name'
  if (!/^[6-9]\d{9}$/.test(normalizeMobile(v.mobile))) errors.mobile = 'Enter a 10-digit Indian mobile number'
  if (!v.address) errors.address = 'Enter your delivery address'
  if (!v.city) errors.city = 'Enter your city'
  if (!v.state) errors.state = 'Enter your state'
  if (!/^[1-9]\d{5}$/.test(v.pincode)) errors.pincode = 'Enter a 6-digit pincode'
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Enter a valid email or leave it blank'
  return errors
}

// Copies product details, so later price changes never alter an order
export function buildOrder(form, items, now = new Date()) {
  const customer = Object.fromEntries(Object.entries(form).map(([k, x]) => [k, x.trim()]))
  customer.mobile = normalizeMobile(customer.mobile)
  const lines = items.map((i) => ({
    productId: i.productId,
    name: i.product.name,
    image: i.product.image,
    unit: i.unit,
    quantity: i.quantity,
    price: i.price,
    weightInKg: i.weightInKg ?? null,
    subtotal: i.subtotal,
  }))
  return {
    orderNumber: `DEMO-${now.getTime().toString(36).toUpperCase()}`,
    createdAt: now.toISOString(),
    customer,
    lines,
    subtotal: lines.reduce((sum, l) => sum + l.subtotal, 0),
    deliveryCharge: null,
    paymentMethod: 'Cash on Delivery',
    status: 'Pending',
  }
}
