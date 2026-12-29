import Button from '../components/common/Button'
import Input from '../components/common/Input'
import Select from '../components/common/Select'
import { EmptyState, ErrorState, LoadingState } from '../components/common/States'

export default function ComponentPreview() {
  return (
    <div className="flex max-w-md flex-col gap-6">
      <h1 className="text-3xl font-extrabold text-primary">Component preview</h1>
      <div className="flex flex-wrap gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="accent">Accent</Button>
        <Button disabled>Disabled</Button>
      </div>
      <Input label="Full name" hint="As it should appear on the order" />
      <Input label="Pincode" error="Enter a 6-digit pincode" inputMode="numeric" />
      <Select label="Selling unit" options={[{ value: 'kg', label: 'KG' }, { value: 'bag', label: 'Bag' }]} />
      <LoadingState />
      <EmptyState title="No products found" message="Try a different search." />
      <ErrorState message="Products could not be loaded." onRetry={() => {}} />
    </div>
  )
}
