export function getUnits(product) {
  const { kg, bag } = product.pricing
  return [
    kg.enabled && { key: 'kg', label: 'KG', priceLabel: 'per KG', ...kg },
    bag.enabled && { key: 'bag', label: `Bag (${bag.weightInKg} KG)`, priceLabel: 'per bag', ...bag },
  ].filter(Boolean)
}
