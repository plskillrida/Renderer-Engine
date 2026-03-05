// State Handler — interprets component state flags from schema
// Phase 5 implementation

import type { ComponentState } from "../types";

export interface StateResult {
  /** If false, the component should not be rendered at all. */
  shouldRender: boolean;
  /** Props to spread onto the component (disabled, loading, etc.). */
  stateProps: Record<string, unknown>;
  /** Inline styles for interactive pseudo-state simulation (hover, focus, active). */
  interactiveStyles: {
    hover?: Record<string, string>;
    focus?: Record<string, string>;
    active?: Record<string, string>;
  };
}

/**
 * Process a ComponentState object and return:
 * - shouldRender: false if visible === false
 * - stateProps: props to spread onto the component (disabled, loading, expanded, selected)
 * - interactiveStyles: hover/focus/active style maps for event-based styling
 */
export function applyState(state: ComponentState | undefined): StateResult {
  if (!state) {
    return { shouldRender: true, stateProps: {}, interactiveStyles: {} };
  }

  // 1. Visibility — if false, component is not rendered
  const shouldRender = state.visible !== false;

  // 2. Build stateProps from boolean flags
  const stateProps: Record<string, unknown> = {};

  if (state.disabled != null) {
    stateProps.disabled = state.disabled;
  }

  if (state.loading != null) {
    stateProps.loading = state.loading;
  }

  if (state.expanded != null) {
    stateProps.expanded = state.expanded;
  }

  if (state.selected != null) {
    stateProps.selected = state.selected;
  }

  // 3. Interactive state styles (hover, focus, active)
  const interactiveStyles: StateResult["interactiveStyles"] = {};

  if (state.hover) {
    interactiveStyles.hover = state.hover;
  }

  if (state.focus) {
    interactiveStyles.focus = state.focus;
  }

  if (state.active) {
    interactiveStyles.active = state.active;
  }

  return {
    shouldRender,
    stateProps,
    interactiveStyles,
  };
}
