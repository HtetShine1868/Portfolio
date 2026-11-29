import { Component, type ReactNode } from 'react'

interface Props {
  fallback: ReactNode
  children: ReactNode
}

/** Any failure while loading or rendering 3D drops back to the static visual. */
export class SceneBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('3D scene unavailable, showing the static version.', error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
