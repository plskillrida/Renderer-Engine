// Renderer.tsx — Root renderer entry point
// Takes a UISchema and renders the component tree

import { getComponent } from "./registry";
import { interpretLayout } from "./layout";
import { resolveTokens } from "./tokens";
import { TokenProvider, useTokens } from "./tokens/TokenProvider";
import { applyState } from "./state";
import type { DesignTokens, SchemaNode, UISchema } from "./types";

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

  // 3. Layout interpretation — convert layout schema → CSS styles
  const layoutStyles = interpretLayout(node.layout);

  // 4. Token resolution — resolve abstract token names → real CSS values
  const resolvedStyles = resolveTokens(node.styles, tokens);

  // 5. Merge layout styles with resolved token styles
  const mergedStyles: React.CSSProperties = {
    ...layoutStyles,
    ...(resolvedStyles as React.CSSProperties),
  };

  // 6. Render children recursively
  const children = node.children?.map((child, i) =>
    renderNode(child, tokens, i)
  );

  // 7. Render the component with its props and merged styles
  const hasStyles = Object.keys(mergedStyles).length > 0;

  return (
    <Component
      key={index}
      {...(node.props || {})}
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
  return (
    <div className="schema-renderer">{renderNode(schema.root, tokens)}</div>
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
