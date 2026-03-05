import type { UISchema } from "../renderer/types";

/**
 * Sample schema for testing the renderer.
 * Demonstrates: Header, Card with children, Button, Input, layout (flex/grid/stack), and an unknown type.
 */
export const sampleSchema: UISchema = {
  project: {
    name: "Renderer Demo",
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
      },
      typography: {
        fontFamily: "'Roboto', sans-serif",
        fontSize: { sm: "0.875rem", md: "1rem", lg: "1.25rem" },
        fontWeight: { regular: 400, medium: 500, bold: 700 },
        lineHeight: { normal: "1.5" },
      },
      spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
      borderRadius: { sm: 4, md: 8, lg: 16 },
      shadows: {
        sm: "0 1px 2px rgba(0,0,0,0.1)",
        md: "0 4px 6px rgba(0,0,0,0.1)",
        lg: "0 10px 15px rgba(0,0,0,0.1)",
      },
    },
  },
  root: {
    type: "Card",
    props: { title: "Renderer Demo" },
    // Stack layout: vertical column with 16px gap
    layout: { type: "stack", gap: 16 },
    // Token-based styles: "background" resolves from colors, "borderRadius" from borderRadius tokens
    styles: { backgroundColor: "background", borderRadius: "lg", padding: "lg" },
    children: [
      {
        type: "Header",
        props: {
          title: "Welcome to the Renderer",
          subtitle: "Schema → React Components → Real UI",
        },
        // Token-based: backgroundColor uses "primary" token, borderRadius uses "md"
        styles: { backgroundColor: "primary", color: "onPrimary", borderRadius: "md" },
      },
      {
        type: "Card",
        props: { title: "User Form", elevation: 2 },
        // Stack layout for form fields
        layout: { type: "stack", gap: 12 },
        styles: { backgroundColor: "surface", padding: "md" },
        children: [
          {
            type: "Input",
            props: { label: "Username", placeholder: "Enter your name" },
          },
          {
            type: "Input",
            props: {
              label: "Email",
              placeholder: "you@example.com",
              type: "email",
            },
          },
          {
            // Disabled input — demonstrates disabled state
            type: "Input",
            props: {
              label: "Role",
              placeholder: "Admin (read-only)",
            },
            state: { disabled: true },
          },
          {
            // Flex row for buttons side by side — stacks on mobile
            type: "Card",
            props: { elevation: 0 },
            layout: { type: "flex", direction: "row", gap: 12, justify: "flex-end" },
            responsive: {
              mobile: { layout: { type: "flex", direction: "column", gap: 8 } },
            },
            children: [
              {
                type: "Button",
                props: { label: "Cancel", variant: "outlined" },
              },
              {
                type: "Button",
                props: { label: "Submit", variant: "filled" },
              },
            ],
          },
        ],
      },
      {
        type: "Card",
        props: { title: "Feature Grid", elevation: 1 },
        // Grid layout: 3 columns on desktop, responsive down
        layout: { type: "grid", columns: 3, gap: 16 },
        styles: { padding: "md" },
        responsive: {
          mobile: { layout: { type: "grid", columns: 1, gap: 12 } },
          tablet: { layout: { type: "grid", columns: 2, gap: 16 } },
        },
        children: [
          {
            type: "Card",
            props: { title: "Feature 1", elevation: 2 },
            styles: { backgroundColor: "surface", boxShadow: "md" },
            // Hover effect — card lifts on hover
            state: {
              hover: { boxShadow: "lg", backgroundColor: "#F3E8FF" },
            },
            children: [
              { type: "Button", props: { label: "Learn More", variant: "text" } },
            ],
          },
          {
            type: "Card",
            props: { title: "Feature 2", elevation: 2 },
            styles: { backgroundColor: "surface", boxShadow: "md" },
            state: {
              hover: { boxShadow: "lg", backgroundColor: "#E8F5E9" },
            },
            children: [
              { type: "Button", props: { label: "Learn More", variant: "text" } },
            ],
          },
          {
            type: "Card",
            props: { title: "Feature 3", elevation: 2 },
            styles: { backgroundColor: "surface", boxShadow: "md" },
            state: {
              hover: { boxShadow: "lg", backgroundColor: "#FFF3E0" },
            },
            children: [
              { type: "Button", props: { label: "Learn More", variant: "text" } },
            ],
          },
        ],
      },
      {
        // Hidden component — demonstrates visible: false
        type: "Card",
        props: { title: "Secret Card" },
        state: { visible: false },
      },
      {
        type: "UnknownWidget",
        props: { foo: "bar" },
      },
    ],
  },
};
