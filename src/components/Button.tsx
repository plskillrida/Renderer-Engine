import type React from "react";

interface ButtonProps {
  label?: string;
  variant?: "filled" | "outlined" | "text";
  disabled?: boolean;
  style?: React.CSSProperties;
  onClick?: () => void;
  children?: React.ReactNode;
}

export function Button({
  label,
  variant = "filled",
  disabled = false,
  style: externalStyle,
  onClick,
  children,
}: ButtonProps) {
  const baseStyles: React.CSSProperties = {
    padding: "10px 24px",
    fontSize: "0.875rem",
    fontWeight: 500,
    borderRadius: "8px",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "all 0.2s ease",
    fontFamily: "inherit",
    letterSpacing: "0.5px",
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    filled: {
      backgroundColor: "#6200EE",
      color: "#FFFFFF",
      border: "none",
    },
    outlined: {
      backgroundColor: "transparent",
      color: "#6200EE",
      border: "2px solid #6200EE",
    },
    text: {
      backgroundColor: "transparent",
      color: "#6200EE",
      border: "none",
    },
  };

  return (
    <button
      style={{ ...baseStyles, ...variantStyles[variant], ...externalStyle }}
      disabled={disabled}
      onClick={onClick}
    >
      {label || children}
    </button>
  );
}
