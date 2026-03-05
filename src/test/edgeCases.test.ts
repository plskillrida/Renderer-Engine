// Edge case & integration tests — testing the full pipeline behavior
import { describe, it, expect, beforeEach } from "vitest";
import {
  componentRegistry,
  registerComponent,
  getComponent,
} from "../renderer/registry/componentRegistry";
import { interpretLayout } from "../renderer/layout/layoutInterpreter";
import { resolveTokens } from "../renderer/tokens/tokenMapper";
import { resolveResponsive } from "../renderer/responsive/responsiveResolver";
import { applyState } from "../renderer/state/stateHandler";
import { defaultTokens } from "../renderer/tokens/defaultTokens";
import type { SchemaNode } from "../renderer/types/schema";

// Mock component
const MockComponent = () => null;

describe("Edge Cases", () => {
  describe("empty schema node", () => {
    it("should handle a node with only a type", () => {
      const node: SchemaNode = { type: "Button" };
      // Layout
      expect(interpretLayout(node.layout)).toEqual({});
      // Tokens
      expect(resolveTokens(node.styles, defaultTokens)).toEqual({});
      // Responsive
      expect(resolveResponsive(node.responsive, "desktop")).toEqual({});
      // State
      const stateResult = applyState(node.state);
      expect(stateResult.shouldRender).toBe(true);
      expect(stateResult.stateProps).toEqual({});
    });
  });

  describe("null-ish values throughout pipeline", () => {
    it("should handle undefined everywhere gracefully", () => {
      expect(interpretLayout(undefined)).toEqual({});
      expect(resolveTokens(undefined, undefined)).toEqual({});
      expect(resolveResponsive(undefined, "mobile")).toEqual({});
      expect(applyState(undefined).shouldRender).toBe(true);
    });
  });

  describe("registry edge cases", () => {
    beforeEach(() => {
      for (const key of Object.keys(componentRegistry)) {
        delete componentRegistry[key];
      }
    });

    it("should handle empty string as component name", () => {
      registerComponent("", MockComponent);
      expect(getComponent("")).toBe(MockComponent);
    });

    it("should handle special characters in component name", () => {
      registerComponent("My-Custom_Widget.v2", MockComponent);
      expect(getComponent("My-Custom_Widget.v2")).toBe(MockComponent);
    });
  });

  describe("layout edge cases", () => {
    it("should handle flex with no optional properties", () => {
      const result = interpretLayout({ type: "flex" });
      expect(result).toEqual({ display: "flex" });
    });

    it("should handle grid with no columns or rows", () => {
      const result = interpretLayout({ type: "grid" });
      expect(result).toEqual({ display: "grid" });
    });

    it("should handle stack with no gap or direction", () => {
      const result = interpretLayout({ type: "stack" });
      expect(result).toEqual({
        display: "flex",
        flexDirection: "column",
      });
    });
  });

  describe("token edge cases", () => {
    it("should handle empty styles object", () => {
      expect(resolveTokens({}, defaultTokens)).toEqual({});
    });

    it("should handle unknown property names gracefully", () => {
      const result = resolveTokens(
        { customProp: "someValue" } as Record<string, string>,
        defaultTokens
      );
      expect(result.customProp).toBe("someValue");
    });

    it("should handle deeply nested dot paths that don't exist", () => {
      const result = resolveTokens(
        { color: "colors.nonexistent.deep.path" },
        defaultTokens
      );
      expect(result.color).toBe("colors.nonexistent.deep.path");
    });
  });

  describe("responsive edge cases", () => {
    it("should handle responsive with only tablet defined", () => {
      const result = resolveResponsive(
        { tablet: { layout: { type: "grid", columns: 2 } } },
        "mobile"
      );
      // Mobile shouldn't get tablet overrides (no cascade down)
      expect(result).toEqual({});
    });

    it("should handle responsive with only tablet — accessed from tablet", () => {
      const result = resolveResponsive(
        { tablet: { layout: { type: "grid", columns: 2 } } },
        "tablet"
      );
      expect(result.layout).toEqual({ type: "grid", columns: 2 });
    });
  });

  describe("state edge cases", () => {
    it("should handle empty state object", () => {
      const result = applyState({});
      expect(result.shouldRender).toBe(true);
      expect(result.stateProps).toEqual({});
      expect(result.interactiveStyles).toEqual({});
    });

    it("should handle visible: false with other states", () => {
      const result = applyState({
        visible: false,
        disabled: true,
        loading: true,
        hover: { backgroundColor: "red" },
      });
      // Should not render — but state props are still computed
      expect(result.shouldRender).toBe(false);
      expect(result.stateProps.disabled).toBe(true);
    });
  });
});

describe("Integration: Full Pipeline Simulation", () => {
  beforeEach(() => {
    for (const key of Object.keys(componentRegistry)) {
      delete componentRegistry[key];
    }
  });

  it("should process a complete schema node through all systems", () => {
    // 1. Registry
    registerComponent("Card", MockComponent);
    const Component = getComponent("Card");
    expect(Component).toBeDefined();

    // 2. State
    const stateResult = applyState({ visible: true, disabled: false });
    expect(stateResult.shouldRender).toBe(true);

    // 3. Responsive
    const responsiveOverrides = resolveResponsive(
      {
        mobile: { layout: { type: "flex", direction: "column" } },
        desktop: { layout: { type: "flex", direction: "row" } },
      },
      "desktop"
    );
    expect(responsiveOverrides.layout?.direction).toBe("row");

    // 4. Layout
    const layoutStyles = interpretLayout(responsiveOverrides.layout);
    expect(layoutStyles.display).toBe("flex");
    expect(layoutStyles.flexDirection).toBe("row");

    // 5. Tokens
    const resolvedStyles = resolveTokens(
      { backgroundColor: "surface", padding: "lg", borderRadius: "md" },
      defaultTokens
    );
    expect(resolvedStyles.backgroundColor).toBe("#FFFFFF");
    expect(resolvedStyles.padding).toBe("24px");
    expect(resolvedStyles.borderRadius).toBe("8px");

    // 6. Merge
    const finalStyles = { ...layoutStyles, ...resolvedStyles };
    expect(finalStyles.display).toBe("flex");
    expect(finalStyles.backgroundColor).toBe("#FFFFFF");
  });

  it("should skip rendering when state.visible is false", () => {
    registerComponent("Button", MockComponent);
    const stateResult = applyState({ visible: false });
    expect(stateResult.shouldRender).toBe(false);
    // The pipeline should stop here — no layout/token/responsive needed
  });

  it("should handle a node with no optional fields", () => {
    registerComponent("Header", MockComponent);
    const Component = getComponent("Header");
    expect(Component).toBeDefined();

    const layout = interpretLayout(undefined);
    const styles = resolveTokens(undefined, defaultTokens);
    const responsive = resolveResponsive(undefined, "desktop");
    const state = applyState(undefined);

    expect(layout).toEqual({});
    expect(styles).toEqual({});
    expect(responsive).toEqual({});
    expect(state.shouldRender).toBe(true);
  });
});
