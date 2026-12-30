// Reads demo data now; swap for API calls after backend approval
import { mockProducts } from '../data/mockProducts'
import { createStore } from './storage'

const store = createStore('demo-products', mockProducts)

export const getAllProducts = () => store.read()
export const getProducts = () => getAllProducts().filter((p) => p.isActive)
export const getProductBySlug = (slug) => getProducts().find((p) => p.slug === slug)

export function saveProduct(product) {
  const all = getAllProducts()
  const exists = all.some((p) => p.id === product.id)
  return store.write(exists ? all.map((p) => (p.id === product.id ? product : p)) : [...all, product])
}
