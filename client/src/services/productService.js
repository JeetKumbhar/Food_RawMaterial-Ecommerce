// Reads mock data now; swap for API calls after backend approval
import { mockProducts } from '../data/mockProducts'

export const getProducts = () => mockProducts.filter((p) => p.isActive)
export const getProductBySlug = (slug) => getProducts().find((p) => p.slug === slug)
