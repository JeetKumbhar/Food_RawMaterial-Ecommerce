import { Banknote, Scale, ShoppingBag, Truck } from 'lucide-react'
import { useReveal } from '../../hooks/useReveal'
import ContactDetails from '../layout/ContactDetails'

const benefits = [
  [Scale, 'Buy by KG or bag', 'Choose the unit that suits the size of your order.'],
  [ShoppingBag, 'No minimum order', 'Order as little or as much as you need, with no account.'],
  [Banknote, 'Cash on delivery', 'Pay when your order arrives.'],
  [Truck, 'Delivery arranged for you', 'Our team confirms delivery and any charges with you.'],
]

const steps = ['Browse products', 'Select KG or bag', 'Add products to your cart', 'Send your delivery details', 'We confirm and arrange delivery']

export function Benefits() {
  const ref = useReveal()

  return (
    <section ref={ref} className="flex flex-col gap-6">
      <h2 data-reveal className="text-3xl font-extrabold">Why order from us</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(([Icon, title, text]) => (
          <div key={title} data-reveal className="flex flex-col gap-2 border-t-2 border-accent pt-4">
            <Icon className="text-primary" aria-hidden="true" />
            <h3 className="font-extrabold">{title}</h3>
            <p className="text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function HowOrderingWorks() {
  const ref = useReveal()

  return (
    <section ref={ref} className="flex flex-col gap-6">
      <h2 data-reveal className="text-3xl font-extrabold">How ordering works</h2>
      <ol className="grid gap-4 md:grid-cols-5">
        {steps.map((step, i) => (
          <li key={step} data-reveal className="flex items-center gap-3 md:flex-col md:items-start">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-extrabold text-white">{i + 1}</span>
            <span className="font-semibold">{step}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function About({ heading: Heading = 'h2' }) {
  const ref = useReveal()

  return (
    <section ref={ref} className="flex max-w-2xl flex-col gap-3">
      <Heading className="text-3xl font-extrabold">About the business</Heading>
      <p className="text-muted">We supply onions, potatoes and garlic wholesale. The owner’s story, location and experience will go here.</p>
    </section>
  )
}

export function Contact({ heading: Heading = 'h2' }) {
  const ref = useReveal()

  return (
    <section ref={ref} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6">
      <Heading className="text-3xl font-extrabold">Contact us</Heading>
      <ContactDetails />
    </section>
  )
}
