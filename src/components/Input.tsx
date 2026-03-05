import type React from "react";

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  value?: string;
  style?: React.CSSProperties;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Input({
  label,
  placeholder,
  type = "text",
  disabled = false,
  value,
  style,
  onChange,
}: InputProps) {
  return (
    <div style={{ marginBottom: "12px", ...style }}>
      {label && (
        <label
          style={{
            display: "block",
            fontSize: "0.75rem",
            fontWeight: 500,
            color: "#49454F",
            marginBottom: "4px",
            letterSpacing: "0.4px",
          }}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          padding: "12px 16px",
          fontSize: "1rem",
          border: "1px solid #79747E",
          borderRadius: "4px",
          outline: "none",
          backgroundColor: disabled ? "#F5F5F5" : "#FFFFFF",
          opacity: disabled ? 0.6 : 1,
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}
