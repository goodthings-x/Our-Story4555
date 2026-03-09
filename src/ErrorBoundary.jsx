import { Component } from "react";

export class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100dvh",
            background: "var(--bg,#1c1614)",
            color: "var(--text,#ebe5dc)",
            fontFamily: "'Nunito',sans-serif",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: 16, opacity: 0.5 }}>✦</div>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.5rem", marginBottom: 8 }}>
            Something went wrong
          </h1>
          <p style={{ fontSize: "0.9rem", color: "var(--text-dim,#9c9185)", marginBottom: 24, maxWidth: 320 }}>
            We hit a snag loading your story. Try refreshing the page.
          </p>
          {this.state.error && (
            <pre style={{ fontSize: "0.7rem", color: "var(--text-dim,#9c9185)", textAlign: "left", maxWidth: 320, overflow: "auto", marginBottom: 16, padding: 12, background: "rgba(0,0,0,0.2)", borderRadius: 8 }}>
              {this.state.error.message}
            </pre>
          )}
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: "12px 24px",
              background: "var(--accent,#c17f5a)",
              color: "var(--bg,#1c1614)",
              border: "none",
              borderRadius: 10,
              fontSize: "0.9rem",
              fontWeight: 600,
              cursor: "pointer",
              fontFamily: "'Nunito',sans-serif",
            }}
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
