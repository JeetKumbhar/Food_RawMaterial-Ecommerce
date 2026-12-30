import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useSettings } from '../../hooks/useSettings'

export default function ContactDetails() {
  const s = useSettings()
  const rows = [
    [Phone, s.phone || 'Phone number to be added'],
    [Mail, s.email || 'Email to be added'],
    [MapPin, s.address || 'Business address to be added'],
    [Clock, s.contactHours],
  ].filter(([, text]) => text)

  return (
    <address className="flex flex-col gap-3 not-italic">
      {rows.map(([Icon, text]) => (
        <p key={text} className="flex items-start gap-3">
          <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <span className="wrap-break-word">{text}</span>
        </p>
      ))}
    </address>
  )
}
