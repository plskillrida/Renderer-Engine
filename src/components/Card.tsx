import type React from "react";

interface CardProps {
  title?: string;
  elevation?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function Card({ title, elevation = 1, style, children }: CardProps) {
  const shadowMap: Record<number, string> = {
    0: "none",
    1: "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)",
    2: "0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)",
    3: "0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)",
  };

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "12px",
        padding: "16px",
        boxShadow: shadowMap[elevation] || shadowMap[1],
        marginBottom: "12px",
        ...style,
      }}
    >
      {title && (
        <h3
          style={{
            margin: "0 0 12px 0",
            fontSize: "1.125rem",
            fontWeight: 500,
            color: "#1C1B1F",
          }}
        >
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}
