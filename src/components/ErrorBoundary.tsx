import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans text-center">
          <div className="max-w-md bg-white p-8 rounded-2xl shadow-xl">
            <div className="size-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
              <span className="material-symbols-outlined text-3xl">error</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900 mb-2">Ops! Algo deu errado.</h1>
            <p className="text-slate-500 mb-4">Ocorreu um erro inesperado ao carregar o aplicativo.</p>
            <pre className="text-xs text-left bg-slate-100 p-4 rounded-lg overflow-auto max-h-40 mb-4 text-red-600 font-mono">
              {this.state.error?.message}
            </pre>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors"
            >
              Recarregar Página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
