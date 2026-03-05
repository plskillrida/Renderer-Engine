// Layout Interpreter — converts layout schema → CSS properties
// Phase 2 implementation

import type { LayoutSchema } from "../types";
import type React from "react";

/**
 * Convert a flex LayoutSchema into React CSS properties.
 */
function interpretFlex(layout: LayoutSchema): React.CSSProperties {
  const styles: React.CSSProperties = {
    display: "flex",
  };

  if (layout.direction) {
    styles.flexDirection = layout.direction;
  }

  if (layout.justify) {
    styles.justifyContent = layout.justify;
  }

  if (layout.align) {
    styles.alignItems = layout.align;
  }

  if (layout.gap != null) {
    styles.gap = `${layout.gap}px`;
  }

  if (layout.wrap) {
    styles.flexWrap = "wrap";
  }

  return styles;
}

/**
 * Convert a grid LayoutSchema into React CSS properties.
 */
function interpretGrid(layout: LayoutSchema): React.CSSProperties {
  const styles: React.CSSProperties = {
    display: "grid",
  };

  if (layout.columns != null) {
    styles.gridTemplateColumns =
      typeof layout.columns === "number"
        ? `repeat(${layout.columns}, 1fr)`
        : layout.columns;
  }

  if (layout.rows != null) {
    styles.gridTemplateRows =
      typeof layout.rows === "number"
        ? `repeat(${layout.rows}, 1fr)`
        : layout.rows;
  }

  if (layout.areas) {
    styles.gridTemplateAreas = layout.areas;
  }

  if (layout.gap != null) {
    styles.gap = `${layout.gap}px`;
  }

  if (layout.align) {
    styles.alignItems = layout.align;
  }

  if (layout.justify) {
    styles.justifyContent = layout.justify;
  }

  return styles;
}

/**
 * Convert a stack LayoutSchema into React CSS properties.
 * Stack is syntactic sugar over flex:
 *   - Default direction is "column" (vertical stack)
 *   - If direction is "row", it becomes a horizontal stack
 */
function interpretStack(layout: LayoutSchema): React.CSSProperties {
  const styles: React.CSSProperties = {
    display: "flex",
    flexDirection: layout.direction || "column",
  };

  if (layout.gap != null) {
    styles.gap = `${layout.gap}px`;
  }

  if (layout.align) {
    styles.alignItems = layout.align;
  }

  if (layout.justify) {
    styles.justifyContent = layout.justify;
  }

  if (layout.wrap) {
    styles.flexWrap = "wrap";
  }

  return styles;
}

/**
 * Convert a LayoutSchema object into React inline style properties.
 * Supports flex, grid, and stack layout types.
 */
export function interpretLayout(
  layout: LayoutSchema | undefined
): React.CSSProperties {
  if (!layout) return {};

  switch (layout.type) {
    case "flex":
      return interpretFlex(layout);
    case "grid":
      return interpretGrid(layout);
    case "stack":
      return interpretStack(layout);
    default:
      console.warn(`[LayoutInterpreter] Unknown layout type: "${layout.type}"`);
      return {};
  }
}
