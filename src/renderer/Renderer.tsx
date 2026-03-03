// Renderer.tsx — Root renderer entry point
// Takes a UISchema and renders the component tree

import { getComponent } from "./registry";
import { applyState } from "./state";
import type { SchemaNode, UISchema } from "./types";

interface SchemaRendererProps {
  schema: UISchema;
}

/**
 * Render a single schema node by looking up its type in the registry
 * and recursively rendering its children.
 */
function renderNode(node: SchemaNode, index: number = 0): React.ReactNode {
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

  // 3. Render children recursively
  const children = node.children?.map((child, i) => renderNode(child, i));

  // 4. Render the component with its props
  return (
    <Component key={index} {...(node.props || {})}>
      {children}
    </Component>
  );
}

/**
 * SchemaRenderer — the single entry point.
 * Pass a UISchema and it renders the full UI tree.
 */
export function SchemaRenderer({ schema }: SchemaRendererProps) {
  return <div className="schema-renderer">{renderNode(schema.root)}</div>;
}
