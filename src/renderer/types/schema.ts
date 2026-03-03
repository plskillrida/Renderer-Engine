// ============================================================
// Schema Types — TypeScript definitions for the Renderer schema
// ============================================================

/**
 * Design tokens provided at the project level.
 */
export interface DesignTokens {
  colors: Record<string, string>;
  typography: {
    fontFamily?: string;
    fontSize?: Record<string, string>; // sm, md, lg, xl
    fontWeight?: Record<string, number>;
    lineHeight?: Record<string, string>;
  };
  spacing: Record<string, number>; // xs, sm, md, lg, xl → 4, 8, 16, 24, 32
  borderRadius: Record<string, number>; // sm, md, lg → 4, 8, 16
  shadows: Record<string, string>; // sm, md, lg → box-shadow values
}

/**
 * Layout rules that the Layout Interpreter converts to CSS.
 */
export interface LayoutSchema {
  type: "flex" | "grid" | "stack";
  direction?: "row" | "column" | "row-reverse" | "column-reverse";
  justify?:
    | "flex-start"
    | "flex-end"
    | "center"
    | "space-between"
    | "space-around"
    | "space-evenly";
  align?: "flex-start" | "flex-end" | "center" | "stretch" | "baseline";
  gap?: number;
  wrap?: boolean;
  // Grid-specific
  columns?: number | string;
  rows?: number | string;
  areas?: string;
}

/**
 * Responsive overrides keyed by breakpoint name.
 */
export interface ResponsiveSchema {
  mobile?: Partial<SchemaNodeOverrides>;
  tablet?: Partial<SchemaNodeOverrides>;
  desktop?: Partial<SchemaNodeOverrides>;
}

/**
 * Fields that can be overridden per breakpoint.
 */
export interface SchemaNodeOverrides {
  layout: LayoutSchema;
  styles: Record<string, string>;
  props: Record<string, unknown>;
}

/**
 * Component state flags that control visibility and interaction.
 */
export interface ComponentState {
  visible?: boolean;
  disabled?: boolean;
  loading?: boolean;
  hover?: Record<string, string>;
  focus?: Record<string, string>;
  active?: Record<string, string>;
  expanded?: boolean;
  selected?: boolean;
}

/**
 * A single node in the UI schema tree.
 */
export interface SchemaNode {
  type: string;
  props?: Record<string, unknown>;
  layout?: LayoutSchema;
  styles?: Record<string, string>;
  responsive?: ResponsiveSchema;
  state?: ComponentState;
  children?: SchemaNode[];
}

/**
 * Root schema object that includes project-level config + UI tree.
 */
export interface UISchema {
  project?: {
    name?: string;
    design_tokens?: DesignTokens;
  };
  root: SchemaNode;
}
