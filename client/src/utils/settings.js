const isMobile = (x) => /^(\+91)?[6-9]\d{9}$/.test(x.replace(/[\s-]/g, ''))

export function validateSettings(s) {
  const errors = {}
  if (!s.businessName.trim()) errors.businessName = 'Enter the business name'
  if (s.phone.trim() && !/^\+?[\d\s-]{8,15}$/.test(s.phone.trim())) errors.phone = 'Enter a valid phone number'
  if (s.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim())) errors.email = 'Enter a valid email'
  if (!s.deliveryMessage.trim()) errors.deliveryMessage = 'Customers need a delivery message'
  const whatsapp = s.whatsappNumber.trim()
  if ((s.whatsappEnabled || whatsapp) && !isMobile(whatsapp)) errors.whatsappNumber = 'Enter a 10-digit Indian mobile number'
  return errors
}

export function buildNotification(order, businessName, money) {
  const c = order.customer
  return [
    `New order for ${businessName}: ${order.orderNumber}`,
    `Customer: ${c.name}, ${c.mobile}`,
    ...order.lines.map((l) => `- ${l.name}: ${l.quantity} ${l.unit === 'kg' ? 'KG' : `bag(s) of ${l.weightInKg} KG`} = ${money(l.subtotal)}`),
    `Subtotal: ${money(order.subtotal)} (delivery to be confirmed)`,
    'Payment: Cash on Delivery',
    `Address: ${c.address}, ${c.city}, ${c.state} ${c.pincode}`,
  ].join('\n')
}
