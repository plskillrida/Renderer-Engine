// Renderer.tsx — Root renderer entry point
// Takes a UISchema and renders the component tree
// Phase 6: Full integration pipeline with error boundaries & memoization

import { useState, useMemo, memo } from "react";
import { getComponent } from "./registry";
import { interpretLayout } from "./layout";
import { resolveTokens } from "./tokens";
import { TokenProvider, useTokens } from "./tokens/TokenProvider";
import { useBreakpoint } from "./responsive";
import { resolveResponsive } from "./responsive";
import { applyState } from "./state";
import { NodeErrorBoundary } from "./ErrorBoundary";
import type { StateResult } from "./state";
import type { DesignTokens, SchemaNode, UISchema } from "./types";
import type { Breakpoint } from "./responsive";

interface SchemaRendererProps {
  schema: UISchema;
}

// ─────────────────────────────────────────────────────────
// Render Pipeline (per schema node)
// ─────────────────────────────────────────────────────────
//  1. State Handling        → check visible, disabled, loading
//  2. Registry Lookup       → find the React component
//  3. Responsive Resolver   → pick layout/styles/props for breakpoint
//  4. Layout Interpreter    → convert layout rules → CSS
//  5. Token Mapper          → resolve token names → real values
//  6. Style Merge           → layout + tokens + responsive → final styles
//  7. Props Merge           → node + responsive + state → final props
//  8. Recursive Children    → render child nodes
//  9. Error Boundary Wrap   → catch render errors per component
// 10. Render                → <Component {...props} style={styles}>{children}</Component>
// ─────────────────────────────────────────────────────────

/**
 * Render a single schema node through the full pipeline,
 * recursively rendering its children.
 */
function renderNode(
  node: SchemaNode,
  tokens: DesignTokens,
  breakpoint: Breakpoint,
  index: number = 0
): React.ReactNode {
  // ── Step 1: State Handling ──
  const { shouldRender, stateProps, interactiveStyles } = applyState(
    node.state
  );
  if (!shouldRender) return null;

  // ── Step 2: Registry Lookup ──
  const Component = getComponent(node.type);

  if (!Component) {
    return (
      <div
        key={index}
        style={{
          border: "2px dashed #f44336",
          padding: "8px 12px",
          margin: "4px",
          borderRadius: "4px",
          color: "#f44336",
          fontSize: "0.875rem",
          fontFamily: "monospace",
        }}
      >
        ⚠ Unknown component: <strong>{node.type}</strong>
      </div>
    );
  }

  // ── Step 3: Responsive Resolver ──
  const responsiveOverrides = resolveResponsive(node.responsive, breakpoint);

  // ── Step 4: Layout Interpretation ──
  const activeLayout = responsiveOverrides.layout || node.layout;
  const layoutStyles = interpretLayout(activeLayout);

  // ── Step 5: Token Resolution ──
  const activeStyles = {
    ...node.styles,
    ...responsiveOverrides.styles,
  };
  const resolvedStyles = resolveTokens(
    Object.keys(activeStyles).length > 0 ? activeStyles : undefined,
    tokens
  );

  // ── Step 6: Style Merge ──
  const mergedStyles: React.CSSProperties = {
    ...layoutStyles,
    ...(resolvedStyles as React.CSSProperties),
  };

  // ── Step 7: Props Merge ──
  const activeProps = {
    ...(node.props || {}),
    ...responsiveOverrides.props,
    ...stateProps,
  };

  // ── Step 8: Recursive Children ──
  const children = node.children?.map((child, i) =>
    renderNode(child, tokens, breakpoint, i)
  );

  // ── Step 9 & 10: Error Boundary + Render ──
  const hasStyles = Object.keys(mergedStyles).length > 0;
  const hasInteractiveStyles =
    interactiveStyles.hover ||
    interactiveStyles.focus ||
    interactiveStyles.active;

  if (hasInteractiveStyles) {
    return (
      <NodeErrorBoundary key={index} componentType={node.type}>
        <InteractiveWrapper
          interactiveStyles={interactiveStyles}
          baseStyles={hasStyles ? mergedStyles : {}}
          tokens={tokens}
        >
          <Component {...activeProps}>{children}</Component>
        </InteractiveWrapper>
      </NodeErrorBoundary>
    );
  }

  return (
    <NodeErrorBoundary key={index} componentType={node.type}>
      <Component
        {...activeProps}
        {...(hasStyles ? { style: mergedStyles } : {})}
      >
        {children}
      </Component>
    </NodeErrorBoundary>
  );
}

/**
 * Wrapper component that handles hover, focus, and active interactive states
 * by applying style changes via event listeners.
 */
function InteractiveWrapper({
  children,
  interactiveStyles,
  baseStyles,
  tokens,
}: {
  children: React.ReactNode;
  interactiveStyles: StateResult["interactiveStyles"];
  baseStyles: React.CSSProperties;
  tokens: DesignTokens;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isActive, setIsActive] = useState(false);

  // Memoize resolved interactive styles to avoid re-resolving on every render
  const hoverResolved = useMemo(
    () =>
      interactiveStyles.hover
        ? (resolveTokens(interactiveStyles.hover, tokens) as React.CSSProperties)
        : {},
    [interactiveStyles.hover, tokens]
  );

  const focusResolved = useMemo(
    () =>
      interactiveStyles.focus
        ? (resolveTokens(interactiveStyles.focus, tokens) as React.CSSProperties)
        : {},
    [interactiveStyles.focus, tokens]
  );

  const activeResolved = useMemo(
    () =>
      interactiveStyles.active
        ? (resolveTokens(interactiveStyles.active, tokens) as React.CSSProperties)
        : {},
    [interactiveStyles.active, tokens]
  );

  // Merge: base → hover → focus → active (active wins over all)
  const computedStyles: React.CSSProperties = {
    ...baseStyles,
    ...(isHovered ? hoverResolved : {}),
    ...(isFocused ? focusResolved : {}),
    ...(isActive ? activeResolved : {}),
    transition: "all 0.15s ease",
  };

  return (
    <div
      style={computedStyles}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsActive(false);
      }}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
    >
      {children}
    </div>
  );
}

/**
 * Inner component that consumes tokens and breakpoint from context/hooks
 * and renders the schema tree. Memoized to avoid unnecessary re-renders
 * when parent re-renders without schema changes.
 */
const SchemaRendererInner = memo(function SchemaRendererInner({
  schema,
}: SchemaRendererProps) {
  const tokens = useTokens();
  const breakpoint = useBreakpoint();

  return (
    <div className="schema-renderer">
      {renderNode(schema.root, tokens, breakpoint)}
    </div>
  );
});

/**
 * SchemaRenderer — the single entry point.
 * Pass a UISchema and it renders the full UI tree.
 *
 * Pipeline: TokenProvider → useBreakpoint → renderNode (recursive)
 *   renderNode: State → Registry → Responsive → Layout → Tokens → Merge → ErrorBoundary → Render
 */
export function SchemaRenderer({ schema }: SchemaRendererProps) {
  return (
    <TokenProvider tokens={schema.project?.design_tokens}>
      <SchemaRendererInner schema={schema} />
    </TokenProvider>
  );
}
