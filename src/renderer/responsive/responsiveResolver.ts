// Responsive Resolver — picks correct overrides for current breakpoint
// Phase 4 implementation

import type { ResponsiveSchema, SchemaNodeOverrides } from "../types";
import type { Breakpoint } from "./useBreakpoint";

/**
 * Breakpoint cascade order: mobile → tablet → desktop.
 * A larger breakpoint inherits from smaller ones if not explicitly set.
 * e.g., if only "mobile" is defined, tablet and desktop also use it.
 */
const CASCADE_ORDER: Breakpoint[] = ["mobile", "tablet", "desktop"];

/**
 * Given a responsive schema block and the current breakpoint,
 * return the applicable overrides by cascading from smallest
 * breakpoint up to the current one.
 *
 * Example:
 *   responsive: {
 *     mobile:  { layout: { type: "flex", direction: "column" } },
 *     desktop: { layout: { type: "flex", direction: "row" } }
 *   }
 *
 *   breakpoint = "tablet"  → returns mobile overrides (cascades up)
 *   breakpoint = "desktop" → returns desktop overrides
 */
export function resolveResponsive(
  responsive: ResponsiveSchema | undefined,
  breakpoint: Breakpoint
): Partial<SchemaNodeOverrides> {
  if (!responsive) return {};

  // Find the index of the current breakpoint in the cascade
  const currentIndex = CASCADE_ORDER.indexOf(breakpoint);

  // Walk from the current breakpoint down to mobile,
  // returning the first (most specific) match found
  let result: Partial<SchemaNodeOverrides> = {};

  for (let i = 0; i <= currentIndex; i++) {
    const bp = CASCADE_ORDER[i];
    const override = responsive[bp];
    if (override) {
      // Merge overrides — later (larger) breakpoints override earlier ones
      result = {
        ...result,
        ...override,
        // Deep-merge props if both exist
        ...(result.props && override.props
          ? { props: { ...result.props, ...override.props } }
          : {}),
        // Deep-merge styles if both exist
        ...(result.styles && override.styles
          ? { styles: { ...result.styles, ...override.styles } }
          : {}),
      };
    }
  }

  return result;
}
