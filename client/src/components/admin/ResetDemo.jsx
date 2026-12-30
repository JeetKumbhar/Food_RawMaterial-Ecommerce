import { useState } from 'react'
import Button from '../common/Button'

const KEYS = ['demo-cart', 'demo-orders', 'demo-products', 'demo-settings']

export default function ResetDemo() {
  const [confirming, setConfirming] = useState(false)

  const reset = () => {
    try {
      KEYS.forEach((key) => localStorage.removeItem(key))
    } catch {
      // Storage blocked: reloading clears the in-memory data anyway
    }
    window.location.reload()
  }

  return (
    <section className="flex max-w-2xl flex-col items-start gap-3 rounded-xl border border-line bg-white p-4">
      <h2 className="text-xl font-extrabold">Reset demo</h2>
      <p className="text-muted">Removes the cart, orders, product changes and settings saved in this browser.</p>
      {confirming ? (
        <div className="flex flex-wrap gap-3">
          <Button onClick={reset}>Yes, reset everything</Button>
          <Button variant="secondary" onClick={() => setConfirming(false)}>Cancel</Button>
        </div>
      ) : <Button variant="secondary" onClick={() => setConfirming(true)}>Reset demo data</Button>}
    </section>
  )
}
