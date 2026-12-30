// Illustrative demo data. Prices and bag weights are not confirmed by the owner.
const unit = (price, extra) => ({ enabled: true, available: true, price, ...extra })

export const mockProducts = [
  {
    id: 'onion-001', name: 'Fresh Red Onion', slug: 'fresh-red-onion', category: 'Onion',
    description: 'Red onions for kitchens, caterers and retailers.',
    image: '/images/onion.webp', isActive: true,
    pricing: { kg: unit(25), bag: unit(1200, { weightInKg: 50 }) },
  },
  {
    id: 'potato-001', name: 'Fresh Potato', slug: 'fresh-potato', category: 'Potato',
    description: 'Potatoes for everyday cooking and bulk preparation.',
    image: '/images/potato.webp', isActive: true,
    pricing: { kg: unit(30), bag: unit(1400, { weightInKg: 50 }) },
  },
  {
    id: 'garlic-001', name: 'Fresh Garlic', slug: 'fresh-garlic', category: 'Garlic',
    description: 'Garlic bulbs for food businesses of any size.',
    image: '/images/garlic.webp', isActive: true,
    pricing: { kg: unit(120), bag: unit(2800, { weightInKg: 25, available: false }) },
  },
]
