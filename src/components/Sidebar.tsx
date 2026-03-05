import type React from "react";

interface SidebarProps {
  width?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export function Sidebar({ width = 240, style, children }: SidebarProps) {
  return (
    <aside
      style={{
        width: `${width}px`,
        minHeight: "100vh",
        backgroundColor: "#F5F5F5",
        padding: "16px",
        borderRight: "1px solid #E0E0E0",
        ...style,
      }}
    >
      {children}
    </aside>
  );
}
