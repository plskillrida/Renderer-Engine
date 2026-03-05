// Unit tests for layoutInterpreter
import { describe, it, expect } from "vitest";
import { interpretLayout } from "../renderer/layout/layoutInterpreter";
import type { LayoutSchema } from "../renderer/types/schema";

describe("interpretLayout", () => {
  describe("undefined / missing layout", () => {
    it("should return empty object for undefined layout", () => {
      expect(interpretLayout(undefined)).toEqual({});
    });
  });

  describe("unknown layout type", () => {
    it("should return empty object and warn for unknown type", () => {
      const layout = { type: "unknown" } as unknown as LayoutSchema;
      expect(interpretLayout(layout)).toEqual({});
    });
  });

  describe("flex layout", () => {
    it("should set display: flex", () => {
      const result = interpretLayout({ type: "flex" });
      expect(result.display).toBe("flex");
    });

    it("should map direction to flexDirection", () => {
      const result = interpretLayout({ type: "flex", direction: "row" });
      expect(result.flexDirection).toBe("row");
    });

    it("should map column direction", () => {
      const result = interpretLayout({ type: "flex", direction: "column" });
      expect(result.flexDirection).toBe("column");
    });

    it("should map justify to justifyContent", () => {
      const result = interpretLayout({
        type: "flex",
        justify: "space-between",
      });
      expect(result.justifyContent).toBe("space-between");
    });

    it("should map align to alignItems", () => {
      const result = interpretLayout({ type: "flex", align: "center" });
      expect(result.alignItems).toBe("center");
    });

    it("should convert gap to px string", () => {
      const result = interpretLayout({ type: "flex", gap: 16 });
      expect(result.gap).toBe("16px");
    });

    it("should handle gap of 0", () => {
      const result = interpretLayout({ type: "flex", gap: 0 });
      expect(result.gap).toBe("0px");
    });

    it("should map wrap: true to flexWrap: wrap", () => {
      const result = interpretLayout({ type: "flex", wrap: true });
      expect(result.flexWrap).toBe("wrap");
    });

    it("should not set flexWrap when wrap is false", () => {
      const result = interpretLayout({ type: "flex", wrap: false });
      expect(result.flexWrap).toBeUndefined();
    });

    it("should handle all flex properties together", () => {
      const result = interpretLayout({
        type: "flex",
        direction: "row",
        justify: "center",
        align: "flex-start",
        gap: 8,
        wrap: true,
      });
      expect(result).toEqual({
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: "8px",
        flexWrap: "wrap",
      });
    });

    it("should only set provided properties", () => {
      const result = interpretLayout({ type: "flex", gap: 12 });
      expect(result).toEqual({
        display: "flex",
        gap: "12px",
      });
    });
  });

  describe("grid layout", () => {
    it("should set display: grid", () => {
      const result = interpretLayout({ type: "grid" });
      expect(result.display).toBe("grid");
    });

    it("should convert numeric columns to repeat()", () => {
      const result = interpretLayout({ type: "grid", columns: 3 });
      expect(result.gridTemplateColumns).toBe("repeat(3, 1fr)");
    });

    it("should pass string columns directly", () => {
      const result = interpretLayout({
        type: "grid",
        columns: "200px 1fr 1fr",
      });
      expect(result.gridTemplateColumns).toBe("200px 1fr 1fr");
    });

    it("should convert numeric rows to repeat()", () => {
      const result = interpretLayout({ type: "grid", rows: 2 });
      expect(result.gridTemplateRows).toBe("repeat(2, 1fr)");
    });

    it("should pass string rows directly", () => {
      const result = interpretLayout({
        type: "grid",
        rows: "auto 1fr auto",
      });
      expect(result.gridTemplateRows).toBe("auto 1fr auto");
    });

    it("should set gridTemplateAreas", () => {
      const areas = '"header header" "sidebar main"';
      const result = interpretLayout({ type: "grid", areas });
      expect(result.gridTemplateAreas).toBe(areas);
    });

    it("should convert gap to px string", () => {
      const result = interpretLayout({ type: "grid", gap: 24 });
      expect(result.gap).toBe("24px");
    });

    it("should map align and justify for grid", () => {
      const result = interpretLayout({
        type: "grid",
        align: "center",
        justify: "space-between",
      });
      expect(result.alignItems).toBe("center");
      expect(result.justifyContent).toBe("space-between");
    });

    it("should handle all grid properties together", () => {
      const result = interpretLayout({
        type: "grid",
        columns: 4,
        rows: 2,
        gap: 16,
        align: "stretch",
      });
      expect(result).toEqual({
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gridTemplateRows: "repeat(2, 1fr)",
        gap: "16px",
        alignItems: "stretch",
      });
    });
  });

  describe("stack layout", () => {
    it("should default to vertical (column) flex", () => {
      const result = interpretLayout({ type: "stack" });
      expect(result.display).toBe("flex");
      expect(result.flexDirection).toBe("column");
    });

    it("should support horizontal (row) stack", () => {
      const result = interpretLayout({ type: "stack", direction: "row" });
      expect(result.flexDirection).toBe("row");
    });

    it("should convert gap to px string", () => {
      const result = interpretLayout({ type: "stack", gap: 20 });
      expect(result.gap).toBe("20px");
    });

    it("should map align and justify", () => {
      const result = interpretLayout({
        type: "stack",
        align: "center",
        justify: "flex-end",
      });
      expect(result.alignItems).toBe("center");
      expect(result.justifyContent).toBe("flex-end");
    });

    it("should map wrap: true to flexWrap: wrap", () => {
      const result = interpretLayout({ type: "stack", wrap: true });
      expect(result.flexWrap).toBe("wrap");
    });
  });
});
