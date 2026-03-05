// Responsive — breakpoint hook and resolver
// Phase 4 implementation

import { useState, useEffect } from "react";

export type Breakpoint = "mobile" | "tablet" | "desktop";

/** Breakpoint thresholds in pixels */
const BREAKPOINTS = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
} as const;

/**
 * Returns the current breakpoint name based on window width.
 */
export function getCurrentBreakpoint(): Breakpoint {
  if (typeof window === "undefined") return "desktop";
  const width = window.innerWidth;
  if (width < BREAKPOINTS.tablet) return "mobile";
  if (width < BREAKPOINTS.desktop) return "tablet";
  return "desktop";
}

/**
 * React hook that returns the current breakpoint and re-renders
 * the component when the window is resized across a breakpoint boundary.
 */
export function useBreakpoint(): Breakpoint {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>(
    getCurrentBreakpoint
  );

  useEffect(() => {
    function handleResize() {
      const next = getCurrentBreakpoint();
      setBreakpoint((prev) => (prev !== next ? next : prev));
    }

    window.addEventListener("resize", handleResize);
    // Check immediately in case it changed between render and effect
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return breakpoint;
}
