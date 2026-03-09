import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--bg)', color: 'var(--text)', padding: '2rem', textAlign: 'center'
        }}>
          <div style={{ maxWidth: '500px', background: 'var(--surface)', padding: '2.5rem', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1rem' }}>Oops! Something went wrong.</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Don't worry, the website didn't crash completely. We've caught the error so you can keep browsing.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: '12px 24px', borderRadius: '999px', background: 'var(--accent)',
                color: '#fff', fontWeight: 700, border: 'none', cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(249,115,22,0.3)', width: '100%'
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
