import { Component } from 'react'
import { ErrorState } from './States'

// Shows a message instead of a blank page if a screen crashes
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return <ErrorState message="Something went wrong on this page." onRetry={() => window.location.reload()} />
  }
}
