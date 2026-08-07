import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('CodeVerse Caught Unhandled Exception:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground animate-in fade-in p-6 z-50">
            <div className="max-w-md space-y-4 text-center">
              <div className="w-16 h-16 mx-auto bg-red-500/10 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-white">Application Exception</h1>
              <p className="text-muted-foreground text-sm">
                CodeVerse encountered a critical client-side rendering error. We have logged this stack trace automatically. 
              </p>
              <div className="pt-4">
                <button 
                  onClick={() => window.location.href = '/'}
                  className="bg-primary/20 hover:bg-primary/40 text-primary px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Reboot to Dashboard
                </button>
              </div>
            </div>
        </div>
      );
    }

    return this.props.children;
  }
}
