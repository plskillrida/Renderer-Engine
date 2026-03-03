// Responsive — breakpoint hook and resolver
// Will be implemented in Phase 4

export type Breakpoint = "mobile" | "tablet" | "desktop";

/**
 * Returns the current breakpoint name based on window width.
 * Placeholder — Phase 4 will add resize listener.
 */
export function getCurrentBreakpoint(): Breakpoint {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth;
  if (width < 768) return "mobile";
  if (width < 1024) return "tablet";
  return "desktop";
}
