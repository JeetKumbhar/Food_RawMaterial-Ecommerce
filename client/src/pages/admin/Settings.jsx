import { useState } from 'react'
import PageHeading from '../../components/admin/PageHeading'
import ResetDemo from '../../components/admin/ResetDemo'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import Select from '../../components/common/Select'
import Textarea from '../../components/common/Textarea'
import { useSettings } from '../../hooks/useSettings'
import { getOrders } from '../../services/orderService'
import { saveSettings } from '../../services/settingsService'
import { formatCurrency } from '../../utils/formatCurrency'
import { formatDate } from '../../utils/formatDate'
import { buildNotification, validateSettings } from '../../utils/settings'

const MAX_LOGO = 200 * 1024
const card = 'flex flex-col gap-4 rounded-xl border border-line bg-white p-4'

export default function Settings() {
  const saved = useSettings()
  const [form, setForm] = useState(saved)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  const update = (key, value) => { setForm((f) => ({ ...f, [key]: value })); setMessage('') }
  const bind = (key) => ({ value: form[key], error: errors[key], onChange: (e) => update(key, e.target.value) })
  const check = (key, label) => (
    <label className="flex min-h-11 items-center gap-2">
      <input type="checkbox" checked={form[key]} onChange={(e) => update(key, e.target.checked)} /> {label}
    </label>
  )

  const chooseLogo = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > MAX_LOGO) {
      setErrors((x) => ({ ...x, logo: 'Choose an image under 200 KB' }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => { update('logo', reader.result); setErrors((x) => ({ ...x, logo: undefined })) }
    reader.readAsDataURL(file)
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validateSettings(form)
    setErrors(found)
    if (Object.keys(found).length) setMessage('Check the marked fields.')
    else setMessage(saveSettings(form) ? 'Settings saved.' : 'Saved for now, but browser storage is full or blocked.')
  }

  const orders = getOrders()
  const preview = orders[0] && buildNotification(orders[0], form.businessName, formatCurrency)

  return (
    <div className="flex flex-col gap-6">
      <PageHeading title="Settings" />
      <form noValidate onSubmit={submit} className="flex max-w-2xl flex-col gap-4">
        <section className={card}>
          <h2 className="text-xl font-extrabold">Business and website contact</h2>
          <Input label="Business name" {...bind('businessName')} />
          <Input label="Logo" type="file" accept="image/*" error={errors.logo} onChange={chooseLogo} />
          {form.logo && (
            <div className="flex items-center gap-3">
              <img src={form.logo} alt="Logo preview" className="size-16 object-contain" />
              <Button variant="secondary" onClick={() => update('logo', '')}>Remove logo</Button>
            </div>
          )}
          <Input label="Contact number" type="tel" {...bind('phone')} />
          <Input label="Email" type="email" {...bind('email')} />
          <Textarea label="Business address" {...bind('address')} />
          <Input label="Contact hours" hint="Shown on the website" {...bind('contactHours')} />
          <Select label="Currency display" {...bind('currencyDisplay')} options={[{ value: 'symbol', label: '₹' }, { value: 'code', label: 'INR' }]} />
        </section>

        <section className={card}>
          <h2 className="text-xl font-extrabold">Delivery</h2>
          <Textarea label="Message shown to customers" {...bind('deliveryMessage')} />
          <p className="text-sm text-muted">Charges are not calculated automatically. Review the address, decide the charge, and confirm it with the customer before delivery.</p>
        </section>

        <section className={card}>
          <h2 className="text-xl font-extrabold">WhatsApp notifications</h2>
          <p className="text-sm text-muted">Demo only. Nothing is connected or sent.</p>
          <Input label="Owner WhatsApp number" type="tel" {...bind('whatsappNumber')} />
          {check('whatsappEnabled', 'Enable WhatsApp notifications')}
          {check('newOrderAlerts', 'Notify me about new orders')}
        </section>

        <p role="status" className="font-semibold">{message}</p>
        <Button type="submit" className="self-start">Save settings</Button>
      </form>

      <section className={`${card} max-w-2xl`}>
        <h2 className="text-xl font-extrabold">Message preview (not sent)</h2>
        {preview
          ? <p className="whitespace-pre-wrap wrap-break-word rounded-lg bg-green-50 p-3">{preview}</p>
          : <p className="text-muted">No orders to preview.</p>}
      </section>

      <section className={`${card} max-w-2xl`}>
        <h2 className="text-xl font-extrabold">Notification log (sample)</h2>
        <ul className="divide-y divide-line">
          {orders.slice(0, 5).map((o) => (
            <li key={o.orderNumber} className="flex flex-wrap justify-between gap-2 py-2 text-sm">
              <span>{o.orderNumber}, {formatDate(o.createdAt)}</span>
              <span className="text-muted">{saved.whatsappEnabled && saved.newOrderAlerts ? 'Simulated, not sent' : 'Skipped: notifications off'}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">The log illustrates the future screen using your current setting.</p>
      </section>
      <ResetDemo />
    </div>
  )
}
