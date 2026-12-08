import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (import.meta.env.DEV) {
      console.error('HAIRSENSE ErrorBoundary caught:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-hs-surface px-6 py-16 text-hs-indigo">
          <div className="w-full max-w-[460px] space-y-6 rounded-[4px] border border-hs-border bg-hs-surface-pure p-8 text-center">
            <p className="type-chip text-hs-rose-dark">HAIRSENSE Salon</p>
            <h1 className="type-h3 text-hs-indigo">Oops, something did not load right.</h1>
            <p className="type-body text-hs-muted">
              Refresh this page or head back home to browse our services, prices, and stylists.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex h-12 items-center justify-center rounded-[2px] bg-hs-rose px-5 text-[15px] font-medium text-white transition-colors hover:bg-hs-rose-dark cursor-pointer"
              >
                Refresh page
              </button>
              <a
                href="/"
                className="inline-flex h-12 items-center justify-center rounded-[2px] border border-hs-border px-5 text-[15px] font-medium text-hs-indigo transition-colors hover:border-hs-indigo"
              >
                Back to home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
