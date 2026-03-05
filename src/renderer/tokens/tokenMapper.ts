// Token Mapper — resolves abstract token names → real CSS values
// Phase 3 implementation

import type { DesignTokens } from "../types";

/**
 * CSS properties that should resolve against color tokens.
 */
const COLOR_PROPERTIES = new Set([
  "color",
  "backgroundColor",
  "borderColor",
  "outlineColor",
  "textDecorationColor",
  "caretColor",
  "columnRuleColor",
  "fill",
  "stroke",
]);

/**
 * CSS properties that should resolve against spacing tokens (value → px).
 */
const SPACING_PROPERTIES = new Set([
  "padding",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "margin",
  "marginTop",
  "marginRight",
  "marginBottom",
  "marginLeft",
  "gap",
  "rowGap",
  "columnGap",
  "top",
  "right",
  "bottom",
  "left",
]);

/**
 * CSS properties that should resolve against borderRadius tokens (value → px).
 */
const BORDER_RADIUS_PROPERTIES = new Set([
  "borderRadius",
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomLeftRadius",
  "borderBottomRightRadius",
]);

/**
 * CSS properties that should resolve against shadow tokens.
 */
const SHADOW_PROPERTIES = new Set(["boxShadow", "textShadow"]);

/**
 * CSS properties that should resolve against fontSize tokens.
 */
const FONT_SIZE_PROPERTIES = new Set(["fontSize"]);

/**
 * CSS properties that should resolve against fontWeight tokens (value → number).
 */
const FONT_WEIGHT_PROPERTIES = new Set(["fontWeight"]);

/**
 * CSS properties that should resolve against lineHeight tokens.
 */
const LINE_HEIGHT_PROPERTIES = new Set(["lineHeight"]);

/**
 * CSS properties that should resolve against fontFamily tokens.
 */
const FONT_FAMILY_PROPERTIES = new Set(["fontFamily"]);

/**
 * Look up a value in a nested object using dot-notation path.
 * e.g., resolveNestedPath({ colors: { primary: "#6200EE" } }, "colors.primary") → "#6200EE"
 */
function resolveNestedPath(
  obj: Record<string, unknown>,
  path: string
): unknown {
  const parts = path.split(".");
  let current: unknown = obj;

  for (const part of parts) {
    if (current == null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }

  return current;
}

/**
 * Try to resolve a single style value against the token definitions.
 * First attempts category-specific lookup, then falls back to dot-notation
 * path traversal across the entire token object.
 */
function resolveValue(
  property: string,
  value: string,
  tokens: DesignTokens
): string {
  // 1. Category-specific resolution
  if (COLOR_PROPERTIES.has(property) && tokens.colors[value] != null) {
    return tokens.colors[value];
  }

  if (SPACING_PROPERTIES.has(property) && tokens.spacing[value] != null) {
    return `${tokens.spacing[value]}px`;
  }

  if (
    BORDER_RADIUS_PROPERTIES.has(property) &&
    tokens.borderRadius[value] != null
  ) {
    return `${tokens.borderRadius[value]}px`;
  }

  if (SHADOW_PROPERTIES.has(property) && tokens.shadows[value] != null) {
    return tokens.shadows[value];
  }

  if (
    FONT_SIZE_PROPERTIES.has(property) &&
    tokens.typography.fontSize?.[value] != null
  ) {
    return tokens.typography.fontSize[value];
  }

  if (FONT_WEIGHT_PROPERTIES.has(property)) {
    const weight = tokens.typography.fontWeight?.[value];
    if (weight != null) return String(weight);
  }

  if (
    LINE_HEIGHT_PROPERTIES.has(property) &&
    tokens.typography.lineHeight?.[value] != null
  ) {
    return tokens.typography.lineHeight[value];
  }

  if (
    FONT_FAMILY_PROPERTIES.has(property) &&
    value === "default" &&
    tokens.typography.fontFamily
  ) {
    return tokens.typography.fontFamily;
  }

  // 2. Dot-notation fallback — e.g., "colors.primary", "spacing.md"
  if (value.includes(".")) {
    const resolved = resolveNestedPath(
      tokens as unknown as Record<string, unknown>,
      value
    );
    if (resolved != null) {
      // If resolved to a number (spacing, borderRadius), append "px"
      if (typeof resolved === "number") return `${resolved}px`;
      return String(resolved);
    }
  }

  // 3. No token match — return value as-is (it may be a literal CSS value)
  return value;
}

/**
 * Resolve a styles object that may contain token references
 * into concrete CSS values using the provided token definitions.
 *
 * Examples:
 *   { backgroundColor: "primary" }         → { backgroundColor: "#6200EE" }
 *   { padding: "md" }                      → { padding: "16px" }
 *   { borderRadius: "lg" }                 → { borderRadius: "16px" }
 *   { color: "colors.onPrimary" }          → { color: "#FFFFFF" }
 *   { fontSize: "lg" }                     → { fontSize: "1.25rem" }
 *   { backgroundColor: "#custom" }         → { backgroundColor: "#custom" } (passthrough)
 */
export function resolveTokens(
  styles: Record<string, string> | undefined,
  tokens: DesignTokens | undefined
): Record<string, string> {
  if (!styles) return {};
  if (!tokens) return { ...styles };

  const resolved: Record<string, string> = {};

  for (const [property, value] of Object.entries(styles)) {
    resolved[property] = resolveValue(property, value, tokens);
  }

  return resolved;
}
