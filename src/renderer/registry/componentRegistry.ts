// Component Registry — maps schema type strings → React components
// Will be populated in Phase 1

import type React from "react";

/**
 * Central registry: schema "type" → React component.
 */
const componentRegistry: Record<string, React.ComponentType<any>> = {};

/**
 * Register a component into the registry.
 */
export function registerComponent(
  name: string,
  component: React.ComponentType<any>
) {
  componentRegistry[name] = component;
}

/**
 * Look up a component by schema type name.
 * Returns undefined if not found.
 */
export function getComponent(
  name: string
): React.ComponentType<any> | undefined {
  return componentRegistry[name];
}

export { componentRegistry };
