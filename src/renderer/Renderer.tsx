// Renderer.tsx — Root renderer entry point
// Takes a UISchema and renders the component tree

import { getComponent } from "./registry";
import { interpretLayout } from "./layout";
import { resolveTokens } from "./tokens";
import { TokenProvider, useTokens } from "./tokens/TokenProvider";
import { useBreakpoint } from "./responsive";
import { resolveResponsive } from "./responsive";
import { applyState } from "./state";
import type { DesignTokens, SchemaNode, UISchema } from "./types";
import type { Breakpoint } from "./responsive";

interface SchemaRendererProps {
  schema: UISchema;
}

/**
 * Render a single schema node by looking up its type in the registry
 * and recursively rendering its children.
 */
function renderNode(
  node: SchemaNode,
  tokens: DesignTokens,
  breakpoint: Breakpoint,
  index: number = 0
): React.ReactNode {
  // 1. State handling — check if component should render
  const { shouldRender } = applyState(node.state);
  if (!shouldRender) return null;

  // 2. Registry lookup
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

  // 3. Responsive resolver — pick overrides for current breakpoint
  const responsiveOverrides = resolveResponsive(node.responsive, breakpoint);

  // 4. Layout interpretation — use responsive layout if available, else node's layout
  const activeLayout = responsiveOverrides.layout || node.layout;
  const layoutStyles = interpretLayout(activeLayout);

  // 5. Token resolution — merge responsive styles over node styles, then resolve tokens
  const activeStyles = {
    ...node.styles,
    ...responsiveOverrides.styles,
  };
  const resolvedStyles = resolveTokens(
    Object.keys(activeStyles).length > 0 ? activeStyles : undefined,
    tokens
  );

  // 6. Merge layout styles with resolved token styles
  const mergedStyles: React.CSSProperties = {
    ...layoutStyles,
    ...(resolvedStyles as React.CSSProperties),
  };

  // 7. Merge responsive props over node props
  const activeProps = {
    ...(node.props || {}),
    ...responsiveOverrides.props,
  };

  // 8. Render children recursively
  const children = node.children?.map((child, i) =>
    renderNode(child, tokens, breakpoint, i)
  );

  // 9. Render the component with its props and merged styles
  const hasStyles = Object.keys(mergedStyles).length > 0;

  return (
    <Component
      key={index}
      {...activeProps}
      {...(hasStyles ? { style: mergedStyles } : {})}
    >
      {children}
    </Component>
  );
}

/**
 * Inner component that consumes tokens from context and renders the tree.
 */
function SchemaRendererInner({ schema }: SchemaRendererProps) {
  const tokens = useTokens();
  const breakpoint = useBreakpoint();
  return (
    <div className="schema-renderer">
      {renderNode(schema.root, tokens, breakpoint)}
    </div>
  );
}

/**
 * SchemaRenderer — the single entry point.
 * Pass a UISchema and it renders the full UI tree.
 * Wraps the tree in a TokenProvider using the schema's design tokens.
 */
export function SchemaRenderer({ schema }: SchemaRendererProps) {
  return (
    <TokenProvider tokens={schema.project?.design_tokens}>
      <SchemaRendererInner schema={schema} />
    </TokenProvider>
  );
}
