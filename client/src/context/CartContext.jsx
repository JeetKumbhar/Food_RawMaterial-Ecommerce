import { createContext, useContext, useEffect, useState } from 'react'
import { getProducts } from '../services/productService'
import * as cart from '../utils/cart'

const KEY = 'demo-cart'
const CartContext = createContext(null)

function load() {
  try {
    return cart.parseStoredCart(localStorage.getItem(KEY))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines))
    } catch {
      // Storage blocked: the cart still works until the page is closed
    }
  }, [lines])

  const products = getProducts()
  const items = cart.reviewLines(lines, products)

  const value = {
    items,
    subtotal: cart.cartSubtotal(items),
    needsReview: items.some((i) => i.changed || !i.available),
    add: (productId, unit, quantity) => setLines((l) => cart.addLine(l, products, productId, unit, quantity)),
    setQuantity: (id, quantity) => setLines((l) => cart.setQuantity(l, id, quantity)),
    remove: (id) => setLines((l) => cart.removeLine(l, id)),
    clear: () => setLines([]),
    acceptChanges: () => setLines((l) => cart.acceptChanges(l, products)),
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
