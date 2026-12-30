// Demo only: orders stay in this browser and are never sent anywhere
const KEY = 'demo-orders'
let memory = []

export function getOrders() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(data) ? data : memory
  } catch {
    return memory
  }
}

export function saveOrder(order) {
  memory = [order, ...getOrders()]
  try {
    localStorage.setItem(KEY, JSON.stringify(memory))
  } catch {
    // Storage blocked: the order is kept until the page is closed
  }
}
