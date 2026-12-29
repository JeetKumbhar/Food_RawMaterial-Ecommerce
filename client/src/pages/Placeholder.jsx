import { EmptyState } from '../components/common/States'

export default function Placeholder({ title }) {
  return <EmptyState title={title} message="This page will be built in a later phase." />
}
