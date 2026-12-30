// Pure cart logic. A line stores the price and bag weight the customer last accepted.
export const lineId = (line) => `${line.productId}:${line.unit}`
const isQuantity = (n) => Number.isInteger(n) && n >= 1

function findUnit(products, productId, unit) {
  const product = products.find((p) => p.id === productId && p.isActive)
  const option = product?.pricing[unit]
  return option?.enabled && option.available ? { product, option } : null
}

export function addLine(lines, products, productId, unit, quantity) {
  const found = findUnit(products, productId, unit)
  if (!found || !isQuantity(quantity)) return lines

  const id = lineId({ productId, unit })
  const existing = lines.find((l) => lineId(l) === id)
  // Keep the accepted price on an existing line, so a change is still reported
  if (existing) return lines.map((l) => (l === existing ? { ...l, quantity: l.quantity + quantity } : l))

  const { price, weightInKg } = found.option
  return [...lines, { productId, unit, quantity, price, weightInKg }]
}

export const setQuantity = (lines, id, quantity) =>
  isQuantity(quantity) ? lines.map((l) => (lineId(l) === id ? { ...l, quantity } : l)) : lines

export const removeLine = (lines, id) => lines.filter((l) => lineId(l) !== id)

// Compare saved lines with current product data
export function reviewLines(lines, products) {
  return lines.map((line) => {
    const found = findUnit(products, line.productId, line.unit)
    const product = found?.product ?? products.find((p) => p.id === line.productId)
    const changed = Boolean(found) && (found.option.price !== line.price || found.option.weightInKg !== line.weightInKg)
    return {
      ...line,
      id: lineId(line),
      product,
      available: Boolean(found),
      changed,
      current: found?.option,
      subtotal: found ? line.quantity * line.price : 0,
    }
  })
}

export const acceptChanges = (lines, products) =>
  lines.map((line) => {
    const found = findUnit(products, line.productId, line.unit)
    return found ? { ...line, price: found.option.price, weightInKg: found.option.weightInKg } : line
  })

export const cartSubtotal = (reviewed) => reviewed.reduce((sum, l) => sum + l.subtotal, 0)

// Ignore damaged or hand-edited storage
export const parseStoredCart = (text) => {
  try {
    const data = JSON.parse(text)
    return Array.isArray(data)
      ? data.filter((l) => l && typeof l.productId === 'string' && ['kg', 'bag'].includes(l.unit) && isQuantity(l.quantity) && Number.isFinite(l.price))
      : []
  } catch {
    return []
  }
}
