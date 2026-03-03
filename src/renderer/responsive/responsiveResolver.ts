// Responsive Resolver — picks correct overrides for current breakpoint
// Will be implemented in Phase 4

import type { ResponsiveSchema, SchemaNodeOverrides } from "../types";
import type { Breakpoint } from "./useBreakpoint";

/**
 * Given a responsive schema block and the current breakpoint,
 * return the applicable overrides (or empty object).
 */
export function resolveResponsive(
  _responsive: ResponsiveSchema | undefined,
  _breakpoint: Breakpoint
): Partial<SchemaNodeOverrides> {
  if (!_responsive) return {};

  // Placeholder — Phase 4 will implement
  return {};
}
