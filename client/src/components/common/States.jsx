import { CircleAlert, Inbox, LoaderCircle } from 'lucide-react'
import Button from './Button'

export function LoadingState({ label = 'Loading' }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-10 text-muted">
      <LoaderCircle className="animate-spin" aria-hidden="true" />
      <p>{label}</p>
    </div>
  )
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="flex flex-col items-center gap-2 py-10 text-center">
      <Inbox className="text-muted" aria-hidden="true" />
      <h2 className="text-lg font-semibold">{title}</h2>
      {message && <p className="text-muted">{message}</p>}
      {action}
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 py-10 text-center">
      <CircleAlert className="text-danger" aria-hidden="true" />
      <p>{message}</p>
      {onRetry && <Button variant="secondary" onClick={onRetry}>Try again</Button>}
    </div>
  )
}
