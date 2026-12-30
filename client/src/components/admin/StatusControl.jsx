import { useState } from 'react'
import Button from '../common/Button'
import Select from '../common/Select'
import Textarea from '../common/Textarea'
import { isUsualChange, STATUSES } from '../../utils/admin'

export default function StatusControl({ current, onChange }) {
  const [next, setNext] = useState(current)
  const [reason, setReason] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const changed = next !== current
  const unusual = changed && !isUsualChange(current, next)
  const cancelling = changed && next === 'Cancelled'
  const blocked = !changed || (unusual && !confirmed) || (cancelling && !reason.trim())

  return (
    <div className="flex max-w-md flex-col gap-3">
      <Select label="Order status" value={next} onChange={(e) => { setNext(e.target.value); setConfirmed(false) }}
        options={STATUSES.map((s) => ({ value: s, label: s }))} />
      {cancelling && <Textarea label="Cancellation reason (required)" value={reason} onChange={(e) => setReason(e.target.value)} />}
      {unusual && (
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
          Changing from {current} to {next} is unusual. I want to do this.
        </label>
      )}
      <Button disabled={blocked} onClick={() => onChange(next, reason)}>Update status</Button>
    </div>
  )
}
