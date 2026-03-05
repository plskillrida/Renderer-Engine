import type { UISchema } from "../renderer/types";

/**
 * Comprehensive end-to-end test schema.
 * Exercises ALL renderer features:
 *   - Component Registry (all 5 types + unknown fallback)
 *   - Layout Interpreter (flex, grid, stack)
 *   - Token Mapping (colors, spacing, borderRadius, shadows, typography)
 *   - Responsive Behavior (mobile/tablet/desktop overrides)
 *   - State Handling (visible, disabled, loading, hover, focus, active)
 *   - Error Boundary (unknown types don't crash the app)
 *   - Nested children (deep recursion)
 */
export const fullTestSchema: UISchema = {
  project: {
    name: "E2E Renderer Test",
    design_tokens: {
      colors: {
        primary: "#6200EE",
        onPrimary: "#FFFFFF",
        secondary: "#03DAC6",
        onSecondary: "#000000",
        surface: "#FFFFFF",
        onSurface: "#1C1B1F",
        error: "#B3261E",
        onError: "#FFFFFF",
        background: "#FFFBFE",
        outline: "#79747E",
        surfaceVariant: "#E7E0EC",
      },
      typography: {
        fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
        fontSize: {
          xs: "0.75rem",
          sm: "0.875rem",
          md: "1rem",
          lg: "1.25rem",
          xl: "1.5rem",
        },
        fontWeight: {
          light: 300,
          regular: 400,
          medium: 500,
          bold: 700,
        },
        lineHeight: {
          tight: "1.25",
          normal: "1.5",
          relaxed: "1.75",
        },
      },
      spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
      borderRadius: { sm: 4, md: 8, lg: 16, full: 9999 },
      shadows: {
        sm: "0 1px 2px rgba(0,0,0,0.1)",
        md: "0 4px 6px rgba(0,0,0,0.1)",
        lg: "0 10px 15px rgba(0,0,0,0.1)",
      },
    },
  },
  root: {
    type: "Card",
    props: { title: "Full Renderer Test", elevation: 0 },
    layout: { type: "stack", gap: 24 },
    styles: { backgroundColor: "background", padding: "lg" },
    children: [
      // ── Section 1: Header ──
      {
        type: "Header",
        props: {
          title: "Renderer Engine — E2E Test",
          subtitle: "Testing all 7 phases of the render pipeline",
        },
        styles: {
          backgroundColor: "primary",
          color: "onPrimary",
          borderRadius: "md",
        },
      },

      // ── Section 2: Layout with Sidebar ──
      {
        type: "Card",
        props: { title: "Layout Demo — Sidebar + Content", elevation: 1 },
        layout: { type: "flex", direction: "row", gap: 16 },
        styles: { padding: "md" },
        responsive: {
          mobile: {
            layout: { type: "flex", direction: "column", gap: 12 },
          },
        },
        children: [
          {
            type: "Sidebar",
            props: { width: 200 },
            styles: { borderRadius: "md" },
          },
          {
            type: "Card",
            props: { title: "Main Content Area", elevation: 0 },
            layout: { type: "stack", gap: 12 },
            styles: {
              backgroundColor: "surfaceVariant",
              padding: "md",
              borderRadius: "md",
            },
            children: [
              {
                type: "Header",
                props: { title: "Nested Header Inside Content" },
                styles: { backgroundColor: "secondary", color: "onSecondary" },
              },
              {
                type: "Button",
                props: { label: "Action Button", variant: "filled" },
                state: {
                  hover: { backgroundColor: "#7C4DFF" },
                },
              },
            ],
          },
        ],
      },

      // ── Section 3: Form with State Demos ──
      {
        type: "Card",
        props: { title: "State Handling Demo", elevation: 2 },
        layout: { type: "stack", gap: 16 },
        styles: { padding: "md", backgroundColor: "surface" },
        children: [
          {
            type: "Input",
            props: { label: "Enabled Input", placeholder: "Type here..." },
          },
          {
            type: "Input",
            props: {
              label: "Disabled Input",
              placeholder: "Cannot edit this",
            },
            state: { disabled: true },
          },
          {
            // Hidden component — should NOT appear
            type: "Card",
            props: { title: "I am hidden!" },
            state: { visible: false },
          },
          {
            type: "Card",
            props: { elevation: 0 },
            layout: {
              type: "flex",
              direction: "row",
              gap: 12,
              justify: "flex-start",
            },
            responsive: {
              mobile: {
                layout: { type: "flex", direction: "column", gap: 8 },
              },
            },
            children: [
              {
                type: "Button",
                props: { label: "Enabled", variant: "filled" },
              },
              {
                type: "Button",
                props: { label: "Disabled", variant: "outlined" },
                state: { disabled: true },
              },
              {
                type: "Button",
                props: { label: "Loading...", variant: "filled" },
                state: { loading: true },
              },
            ],
          },
        ],
      },

      // ── Section 4: Responsive Grid ──
      {
        type: "Card",
        props: { title: "Responsive Grid (resize to test)", elevation: 1 },
        layout: { type: "grid", columns: 4, gap: 16 },
        styles: { padding: "md" },
        responsive: {
          mobile: { layout: { type: "grid", columns: 1, gap: 8 } },
          tablet: { layout: { type: "grid", columns: 2, gap: 12 } },
        },
        children: [
          {
            type: "Card",
            props: { title: "Card A", elevation: 2 },
            styles: { backgroundColor: "surface", boxShadow: "sm" },
            state: { hover: { boxShadow: "lg", backgroundColor: "#E8EAF6" } },
          },
          {
            type: "Card",
            props: { title: "Card B", elevation: 2 },
            styles: { backgroundColor: "surface", boxShadow: "sm" },
            state: { hover: { boxShadow: "lg", backgroundColor: "#E8F5E9" } },
          },
          {
            type: "Card",
            props: { title: "Card C", elevation: 2 },
            styles: { backgroundColor: "surface", boxShadow: "sm" },
            state: { hover: { boxShadow: "lg", backgroundColor: "#FFF3E0" } },
          },
          {
            type: "Card",
            props: { title: "Card D", elevation: 2 },
            styles: { backgroundColor: "surface", boxShadow: "sm" },
            state: { hover: { boxShadow: "lg", backgroundColor: "#FCE4EC" } },
          },
        ],
      },

      // ── Section 5: Token Resolution Demo ──
      {
        type: "Card",
        props: { title: "Token Resolution Demo", elevation: 1 },
        layout: { type: "stack", gap: 12 },
        styles: { padding: "md" },
        children: [
          {
            type: "Card",
            props: { elevation: 0 },
            styles: {
              backgroundColor: "primary",
              color: "onPrimary",
              padding: "md",
              borderRadius: "lg",
              boxShadow: "md",
            },
            children: [
              {
                type: "Header",
                props: {
                  title: "Primary Token",
                  subtitle: "backgroundColor: 'primary', color: 'onPrimary'",
                },
                styles: { backgroundColor: "primary", color: "onPrimary" },
              },
            ],
          },
          {
            type: "Card",
            props: { elevation: 0 },
            styles: {
              backgroundColor: "secondary",
              color: "onSecondary",
              padding: "md",
              borderRadius: "lg",
            },
            children: [
              {
                type: "Header",
                props: {
                  title: "Secondary Token",
                  subtitle:
                    "backgroundColor: 'secondary', color: 'onSecondary'",
                },
                styles: {
                  backgroundColor: "secondary",
                  color: "onSecondary",
                },
              },
            ],
          },
          {
            type: "Card",
            props: { elevation: 0 },
            styles: {
              backgroundColor: "error",
              color: "onError",
              padding: "md",
              borderRadius: "lg",
            },
            children: [
              {
                type: "Header",
                props: {
                  title: "Error Token",
                  subtitle: "backgroundColor: 'error', color: 'onError'",
                },
                styles: { backgroundColor: "error", color: "onError" },
              },
            ],
          },
        ],
      },

      // ── Section 6: Error Boundary — Unknown Components ──
      {
        type: "Card",
        props: {
          title: "Error Boundary — Unknown Types (graceful fallback)",
          elevation: 1,
        },
        layout: { type: "stack", gap: 8 },
        styles: { padding: "md" },
        children: [
          { type: "UnknownWidget", props: { data: "test" } },
          { type: "NonExistentChart", props: {} },
          {
            type: "Button",
            props: {
              label: "I still work after unknown components above!",
              variant: "filled",
            },
          },
        ],
      },
    ],
  },
};
