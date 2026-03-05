// ErrorBoundary — catches render errors in individual schema components
// Prevents one broken component from crashing the entire rendered UI

import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  /** The schema type name, shown in the error fallback UI */
  componentType: string;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * React Error Boundary that wraps each schema-rendered component.
 * If a component throws during render, it shows an inline error
 * message instead of crashing the entire app.
 */
export class NodeErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(
      `[Renderer] Error in component "${this.props.componentType}":`,
      error,
      errorInfo.componentStack
    );
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            border: "2px dashed #ff9800",
            padding: "8px 12px",
            margin: "4px",
            borderRadius: "4px",
            backgroundColor: "#FFF3E0",
            color: "#E65100",
            fontSize: "0.875rem",
            fontFamily: "monospace",
          }}
        >
          <strong>⚠ Render error in "{this.props.componentType}"</strong>
          <p style={{ margin: "4px 0 0", fontSize: "0.75rem", opacity: 0.85 }}>
            {this.state.error?.message || "Unknown error"}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
