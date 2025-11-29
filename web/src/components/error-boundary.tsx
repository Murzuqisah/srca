'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<
  React.PropsWithChildren<{}>,
  ErrorBoundaryState
> {
  constructor(props: React.PropsWithChildren<{}>) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center" style={{background: 'linear-gradient(135deg, #283618 0%, #606c38 50%, #bc6c25 100%)'}}>
          <div className="text-center p-8 rounded-xl max-w-md mx-4" style={{background: 'rgba(254, 250, 224, 0.1)', backdropFilter: 'blur(20px)', border: '1px solid rgba(254, 250, 224, 0.2)'}}>
            <AlertTriangle className="w-16 h-16 mx-auto mb-4" style={{color: '#bc6c25'}} />
            <h2 className="text-xl font-bold mb-4" style={{color: '#fefae0'}}>
              Something went wrong
            </h2>
            <p className="mb-6" style={{color: 'rgba(254, 250, 224, 0.8)'}}>
              We're sorry, but something unexpected happened. Please try refreshing the page.
            </p>
            <div className="space-y-3">
              <Button 
                onClick={() => window.location.reload()}
                className="w-full"
                style={{background: '#dda15e', color: '#283618'}}
              >
                Refresh Page
              </Button>
              <Button 
                onClick={() => window.location.href = '/'}
                variant="outline"
                className="w-full"
                style={{border: '1px solid rgba(254, 250, 224, 0.3)', color: '#fefae0'}}
              >
                Go Home
              </Button>
            </div>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="mt-4 text-left">
                <summary className="cursor-pointer text-sm" style={{color: 'rgba(254, 250, 224, 0.6)'}}>
                  Error Details
                </summary>
                <pre className="mt-2 text-xs p-2 rounded overflow-auto" style={{background: 'rgba(0, 0, 0, 0.3)', color: '#fefae0'}}>
                  {this.state.error.stack}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}