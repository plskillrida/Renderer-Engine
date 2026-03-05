import type React from "react";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function Header({ title, subtitle, style, children }: HeaderProps) {
  return (
    <header
      style={{
        padding: "16px 24px",
        backgroundColor: "#6200EE",
        color: "#FFFFFF",
        marginBottom: "16px",
        ...style,
      }}
    >
      {title && (
        <h1 style={{ margin: 0, fontSize: "1.5rem", fontWeight: 500 }}>
          {title}
        </h1>
      )}
      {subtitle && (
        <p
          style={{
            margin: "4px 0 0",
            fontSize: "0.875rem",
            opacity: 0.85,
          }}
        >
          {subtitle}
        </p>
      )}
      {children}
    </header>
  );
}
