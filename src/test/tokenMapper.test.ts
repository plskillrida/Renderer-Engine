// Unit tests for tokenMapper
import { describe, it, expect } from "vitest";
import { resolveTokens } from "../renderer/tokens/tokenMapper";
import { defaultTokens } from "../renderer/tokens/defaultTokens";

describe("resolveTokens", () => {
  describe("edge cases", () => {
    it("should return empty object for undefined styles", () => {
      expect(resolveTokens(undefined, defaultTokens)).toEqual({});
    });

    it("should return copy of styles when tokens are undefined", () => {
      const styles = { backgroundColor: "red" };
      const result = resolveTokens(styles, undefined);
      expect(result).toEqual({ backgroundColor: "red" });
      expect(result).not.toBe(styles); // should be a new object
    });

    it("should return empty object when both are undefined", () => {
      expect(resolveTokens(undefined, undefined)).toEqual({});
    });
  });

  describe("color resolution", () => {
    it("should resolve 'primary' to the primary color", () => {
      const result = resolveTokens(
        { backgroundColor: "primary" },
        defaultTokens
      );
      expect(result.backgroundColor).toBe("#6200EE");
    });

    it("should resolve 'onPrimary' for color property", () => {
      const result = resolveTokens({ color: "onPrimary" }, defaultTokens);
      expect(result.color).toBe("#FFFFFF");
    });

    it("should resolve 'error' for borderColor", () => {
      const result = resolveTokens({ borderColor: "error" }, defaultTokens);
      expect(result.borderColor).toBe("#B3261E");
    });

    it("should resolve 'secondary' for backgroundColor", () => {
      const result = resolveTokens(
        { backgroundColor: "secondary" },
        defaultTokens
      );
      expect(result.backgroundColor).toBe("#03DAC6");
    });
  });

  describe("spacing resolution", () => {
    it("should resolve 'md' padding to 16px", () => {
      const result = resolveTokens({ padding: "md" }, defaultTokens);
      expect(result.padding).toBe("16px");
    });

    it("should resolve 'xs' margin to 4px", () => {
      const result = resolveTokens({ margin: "xs" }, defaultTokens);
      expect(result.margin).toBe("4px");
    });

    it("should resolve 'xl' gap to 32px", () => {
      const result = resolveTokens({ gap: "xl" }, defaultTokens);
      expect(result.gap).toBe("32px");
    });

    it("should resolve individual padding properties", () => {
      const result = resolveTokens(
        { paddingTop: "sm", paddingBottom: "lg" },
        defaultTokens
      );
      expect(result.paddingTop).toBe("8px");
      expect(result.paddingBottom).toBe("24px");
    });
  });

  describe("borderRadius resolution", () => {
    it("should resolve 'md' borderRadius to 8px", () => {
      const result = resolveTokens({ borderRadius: "md" }, defaultTokens);
      expect(result.borderRadius).toBe("8px");
    });

    it("should resolve 'full' borderRadius to 9999px", () => {
      const result = resolveTokens({ borderRadius: "full" }, defaultTokens);
      expect(result.borderRadius).toBe("9999px");
    });

    it("should resolve 'sm' borderRadius to 4px", () => {
      const result = resolveTokens({ borderRadius: "sm" }, defaultTokens);
      expect(result.borderRadius).toBe("4px");
    });
  });

  describe("shadow resolution", () => {
    it("should resolve 'md' boxShadow", () => {
      const result = resolveTokens({ boxShadow: "md" }, defaultTokens);
      expect(result.boxShadow).toBe("0 4px 6px rgba(0,0,0,0.1)");
    });

    it("should resolve 'sm' boxShadow", () => {
      const result = resolveTokens({ boxShadow: "sm" }, defaultTokens);
      expect(result.boxShadow).toBe("0 1px 2px rgba(0,0,0,0.1)");
    });
  });

  describe("typography resolution", () => {
    it("should resolve 'lg' fontSize to 1.25rem", () => {
      const result = resolveTokens({ fontSize: "lg" }, defaultTokens);
      expect(result.fontSize).toBe("1.25rem");
    });

    it("should resolve 'bold' fontWeight to 700", () => {
      const result = resolveTokens({ fontWeight: "bold" }, defaultTokens);
      expect(result.fontWeight).toBe("700");
    });

    it("should resolve 'tight' lineHeight", () => {
      const result = resolveTokens({ lineHeight: "tight" }, defaultTokens);
      expect(result.lineHeight).toBe("1.25");
    });

    it("should resolve 'default' fontFamily", () => {
      const result = resolveTokens({ fontFamily: "default" }, defaultTokens);
      expect(result.fontFamily).toBe(
        "'Roboto', 'Helvetica', 'Arial', sans-serif"
      );
    });
  });

  describe("dot-notation paths", () => {
    it("should resolve 'colors.primary' via dot-notation", () => {
      const result = resolveTokens(
        { backgroundColor: "colors.primary" },
        defaultTokens
      );
      expect(result.backgroundColor).toBe("#6200EE");
    });

    it("should resolve 'spacing.md' via dot-notation and append px", () => {
      const result = resolveTokens(
        { padding: "spacing.md" },
        defaultTokens
      );
      expect(result.padding).toBe("16px");
    });

    it("should resolve 'typography.fontSize.sm' via deep dot-notation", () => {
      const result = resolveTokens(
        { fontSize: "typography.fontSize.sm" },
        defaultTokens
      );
      expect(result.fontSize).toBe("0.875rem");
    });
  });

  describe("literal CSS passthrough", () => {
    it("should pass through hex colors that aren't tokens", () => {
      const result = resolveTokens(
        { backgroundColor: "#FF5733" },
        defaultTokens
      );
      expect(result.backgroundColor).toBe("#FF5733");
    });

    it("should pass through rgb values", () => {
      const result = resolveTokens(
        { color: "rgb(100, 200, 50)" },
        defaultTokens
      );
      expect(result.color).toBe("rgb(100, 200, 50)");
    });

    it("should pass through pixel values", () => {
      const result = resolveTokens({ padding: "20px" }, defaultTokens);
      expect(result.padding).toBe("20px");
    });

    it("should pass through rem values for fontSize", () => {
      const result = resolveTokens({ fontSize: "2rem" }, defaultTokens);
      expect(result.fontSize).toBe("2rem");
    });
  });

  describe("multiple properties at once", () => {
    it("should resolve a mix of token types simultaneously", () => {
      const result = resolveTokens(
        {
          backgroundColor: "primary",
          color: "onPrimary",
          padding: "md",
          borderRadius: "sm",
          boxShadow: "lg",
        },
        defaultTokens
      );
      expect(result).toEqual({
        backgroundColor: "#6200EE",
        color: "#FFFFFF",
        padding: "16px",
        borderRadius: "4px",
        boxShadow: "0 10px 15px rgba(0,0,0,0.1)",
      });
    });
  });

  describe("unknown tokens", () => {
    it("should pass through values that don't match any token", () => {
      const result = resolveTokens(
        { backgroundColor: "nonExistentToken" },
        defaultTokens
      );
      expect(result.backgroundColor).toBe("nonExistentToken");
    });
  });
});
