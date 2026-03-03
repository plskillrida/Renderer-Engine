import type { UISchema } from "../renderer/types";

/**
 * Sample schema for testing the renderer.
 * Demonstrates: Header, Card with children, Button, Input, and an unknown type.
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
    children: [
      {
        type: "Header",
        props: {
          title: "Welcome to the Renderer",
          subtitle: "Schema → React Components → Real UI",
        },
      },
      {
        type: "Card",
        props: { title: "User Form", elevation: 2 },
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
            type: "Button",
            props: { label: "Submit", variant: "filled" },
          },
          {
            type: "Button",
            props: { label: "Cancel", variant: "outlined" },
          },
        ],
      },
      {
        type: "UnknownWidget",
        props: { foo: "bar" },
      },
    ],
  },
};
