import { Link } from 'react-router-dom'
import { EmptyState } from '../components/common/States'

export default function NotFound() {
  return (
    <EmptyState
      title="Page not found"
      message="Check the address, or go back to the start."
      action={<Link to="/" className="font-semibold text-primary underline">Go to home</Link>}
    />
  )
}
