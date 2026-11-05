import React, { Component, ErrorInfo, ReactNode } from 'react';
import { RotateCcw, Home, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  level?: 'full-page' | 'section';
  sectionName?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
  retryCount: number;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ errorInfo });
    // Log technical error details gracefully
    console.error(`[Kanti Veda ErrorBoundary${this.props.sectionName ? ` - ${this.props.sectionName}` : ''}]`, {
      message: error?.message,
      stack: error?.stack,
      componentStack: errorInfo?.componentStack,
    });
  }

  handleRetry = () => {
    if (this.props.onReset) {
      try {
        this.props.onReset();
      } catch (e) {
        console.warn('onReset callback failed:', e);
      }
    }
    this.setState((prev) => ({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: prev.retryCount + 1,
    }));
  };

  handleHardReset = () => {
    try {
      // Clear transient session flags but preserve customer credentials
      sessionStorage.clear();
    } catch {}
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const isFullPage = (this.props.level || 'full-page') === 'full-page';

      if (isFullPage) {
        return (
          <div className="min-h-screen bg-[#F7FEF0] dark:bg-[#121212] text-[#1F1F1F] dark:text-[#F5F5F5] flex items-center justify-center p-4 sm:p-6 select-none animate-fade-in">
            <div className="max-w-lg w-full bg-white dark:bg-[#1E1E1E] rounded-3xl border border-[#E2EBDC] dark:border-[#3A3A3A] p-6 sm:p-8 shadow-xl text-center space-y-6">
              {/* Ayurvedic Brand Icon */}
              <div className="w-16 h-16 rounded-2xl bg-[#F2F9EC] dark:bg-[#242424] border border-[#87E64C]/40 mx-auto flex items-center justify-center shadow-inner">
                <Sparkles className="w-8 h-8 text-[#293B27] dark:text-[#87E64C]" />
              </div>

              {/* Recovery Narrative */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#293B27] dark:text-[#87E64C]">
                  Kanti Veda · Application Stability
                </span>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                  Healing in Progress
                </h1>
                <p className="text-xs sm:text-sm text-[#5C6E5A] dark:text-[#A0AFA0] leading-relaxed max-w-md mx-auto">
                  A transient component error was safely caught to protect your session. You can retry immediately or return to the storefront.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={this.handleRetry}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#87E64C] text-[#1F1F1F] text-xs font-bold hover:bg-[#78d73d] transition-all shadow-sm cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Try Again</span>
                </button>
                <button
                  type="button"
                  onClick={this.handleHardReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#293B27] text-white text-xs font-semibold hover:bg-[#374E34] transition-colors cursor-pointer"
                >
                  <Home className="w-4 h-4" />
                  <span>Back to Home</span>
                </button>
              </div>

              {/* Optional Diagnostic Disclosure (Expandable) */}
              {this.state.error && (
                <details className="text-left text-[11px] bg-[#FAFDF7] dark:bg-[#242424] rounded-xl p-3 border border-[#E2EBDC] dark:border-[#3A3A3A] text-[#5C6E5A] dark:text-[#A0AFA0]">
                  <summary className="cursor-pointer font-semibold text-[#293B27] dark:text-[#87E64C] select-none">
                    Technical details
                  </summary>
                  <pre className="mt-2 text-[10px] whitespace-pre-wrap font-mono overflow-x-auto text-red-700 dark:text-red-400">
                    {this.state.error.message}
                  </pre>
                </details>
              )}
            </div>
          </div>
        );
      }

      // Section-level fallback (keeps surrounding page elements intact)
      return (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/30 p-6 text-center space-y-3 my-4">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#1F1F1F] dark:text-[#F5F5F5]">
              {this.props.sectionName ? `Unable to load ${this.props.sectionName}` : 'Section temporarily unavailable'}
            </h3>
            <p className="text-xs text-[#5C6E5A] dark:text-[#A0AFA0] mt-1 max-w-sm mx-auto">
              This part of the page experienced an issue, but the rest of the website remains active.
            </p>
          </div>
          <button
            type="button"
            onClick={this.handleRetry}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#293B27] text-white text-xs font-semibold hover:bg-[#374E34] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retry Section</span>
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
