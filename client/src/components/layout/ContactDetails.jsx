import { Mail, MapPin, Phone } from 'lucide-react'
import { mockSettings } from '../../data/mockSettings'

const rows = [[Phone, mockSettings.phone], [Mail, mockSettings.email], [MapPin, mockSettings.address]]

export default function ContactDetails() {
  return (
    <address className="flex flex-col gap-3 not-italic">
      {rows.map(([Icon, text]) => (
        <p key={text} className="flex items-start gap-3">
          <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <span className="break-words">{text}</span>
        </p>
      ))}
    </address>
  )
}
