import { useSettings } from '../../hooks/useSettings'
import { formatCurrency } from '../../utils/formatCurrency'

export default function OrderSummary({ lines, subtotal }) {
  const { deliveryMessage } = useSettings()
  return (
    <div className="flex flex-col gap-3">
      <ul className="divide-y divide-line">
        {lines.map((l) => (
          <li key={`${l.productId}:${l.unit}`} className="flex justify-between gap-3 py-3">
            <div>
              <p className="font-semibold">{l.name}</p>
              <p className="text-sm text-muted">
                {l.quantity} × {l.unit === 'kg' ? 'KG' : `bag (${l.weightInKg} KG)`} at {formatCurrency(l.price)}
              </p>
            </div>
            <strong>{formatCurrency(l.subtotal)}</strong>
          </li>
        ))}
      </ul>
      <dl className="flex flex-col gap-2 border-t border-line pt-3">
        <div className="flex justify-between gap-3"><dt>Subtotal</dt><dd>{formatCurrency(subtotal)}</dd></div>
        <div className="flex justify-between gap-3"><dt>Delivery charges</dt><dd>To be confirmed</dd></div>
        <div className="flex justify-between gap-3 text-lg font-extrabold"><dt>Amount before delivery</dt><dd>{formatCurrency(subtotal)}</dd></div>
      </dl>
      <p className="text-sm text-muted">{deliveryMessage}</p>
    </div>
  )
}
