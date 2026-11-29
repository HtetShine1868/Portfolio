import { Component, type ReactNode } from 'react'

/** Shows a recovery path if a page fails to load or render. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.error(error)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section className="shell flex min-h-svh flex-col items-start justify-center">
        <h1 className="title">This page did not load.</h1>
        <p className="mt-5 max-w-md text-muted">Your connection may have dropped. Reload to try again.</p>
        <button type="button" className="mt-8 rounded-full bg-lime px-6 py-3 font-semibold text-ink" onClick={() => window.location.reload()}>
          Reload the page
        </button>
      </section>
    )
  }
}
