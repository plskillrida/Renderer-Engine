// State Handler — interprets component state flags from schema
// Will be implemented in Phase 5

import type { ComponentState } from "../types";

export interface StateResult {
  shouldRender: boolean;
  stateProps: Record<string, unknown>;
}

/**
 * Process a ComponentState object and return:
 * - shouldRender: false if visible === false
 * - stateProps: props to spread onto the component (disabled, loading, etc.)
 */
export function applyState(state: ComponentState | undefined): StateResult {
  if (!state) return { shouldRender: true, stateProps: {} };

  // Placeholder — Phase 5 will implement full logic
  const shouldRender = state.visible !== false;

  return {
    shouldRender,
    stateProps: {},
  };
}
