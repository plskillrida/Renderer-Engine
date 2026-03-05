// Unit tests for responsiveResolver
import { describe, it, expect } from "vitest";
import { resolveResponsive } from "../renderer/responsive/responsiveResolver";
import type { ResponsiveSchema } from "../renderer/types/schema";

describe("resolveResponsive", () => {
  describe("undefined / empty", () => {
    it("should return empty object for undefined responsive", () => {
      expect(resolveResponsive(undefined, "desktop")).toEqual({});
    });

    it("should return empty object for empty responsive object", () => {
      expect(resolveResponsive({}, "desktop")).toEqual({});
    });
  });

  describe("exact breakpoint match", () => {
    it("should return mobile overrides when breakpoint is mobile", () => {
      const responsive: ResponsiveSchema = {
        mobile: {
          layout: { type: "flex", direction: "column" },
        },
      };
      const result = resolveResponsive(responsive, "mobile");
      expect(result.layout).toEqual({ type: "flex", direction: "column" });
    });

    it("should return desktop overrides when breakpoint is desktop", () => {
      const responsive: ResponsiveSchema = {
        desktop: {
          layout: { type: "flex", direction: "row" },
        },
      };
      const result = resolveResponsive(responsive, "desktop");
      expect(result.layout).toEqual({ type: "flex", direction: "row" });
    });
  });

  describe("cascading behavior", () => {
    it("should cascade mobile overrides up to tablet", () => {
      const responsive: ResponsiveSchema = {
        mobile: {
          layout: { type: "flex", direction: "column" },
        },
      };
      const result = resolveResponsive(responsive, "tablet");
      expect(result.layout).toEqual({ type: "flex", direction: "column" });
    });

    it("should cascade mobile overrides up to desktop", () => {
      const responsive: ResponsiveSchema = {
        mobile: {
          layout: { type: "flex", direction: "column" },
        },
      };
      const result = resolveResponsive(responsive, "desktop");
      expect(result.layout).toEqual({ type: "flex", direction: "column" });
    });

    it("should NOT cascade desktop down to mobile", () => {
      const responsive: ResponsiveSchema = {
        desktop: {
          layout: { type: "flex", direction: "row" },
        },
      };
      const result = resolveResponsive(responsive, "mobile");
      expect(result).toEqual({});
    });

    it("should NOT cascade desktop down to tablet", () => {
      const responsive: ResponsiveSchema = {
        desktop: {
          layout: { type: "flex", direction: "row" },
        },
      };
      const result = resolveResponsive(responsive, "tablet");
      expect(result).toEqual({});
    });
  });

  describe("breakpoint override priority", () => {
    it("should prefer desktop over mobile when at desktop", () => {
      const responsive: ResponsiveSchema = {
        mobile: {
          layout: { type: "flex", direction: "column" },
        },
        desktop: {
          layout: { type: "flex", direction: "row" },
        },
      };
      const result = resolveResponsive(responsive, "desktop");
      expect(result.layout).toEqual({ type: "flex", direction: "row" });
    });

    it("should prefer tablet over mobile when at tablet", () => {
      const responsive: ResponsiveSchema = {
        mobile: {
          layout: { type: "flex", direction: "column" },
        },
        tablet: {
          layout: { type: "grid", columns: 2 },
        },
      };
      const result = resolveResponsive(responsive, "tablet");
      expect(result.layout).toEqual({ type: "grid", columns: 2 });
    });
  });

  describe("deep merging", () => {
    it("should deep-merge props from cascading breakpoints", () => {
      const responsive: ResponsiveSchema = {
        mobile: {
          props: { size: "small", variant: "compact" },
        },
        desktop: {
          props: { size: "large" },
        },
      };
      const result = resolveResponsive(responsive, "desktop");
      expect(result.props).toEqual({ size: "large", variant: "compact" });
    });

    it("should deep-merge styles from cascading breakpoints", () => {
      const responsive: ResponsiveSchema = {
        mobile: {
          styles: { padding: "sm", fontSize: "sm" },
        },
        desktop: {
          styles: { padding: "lg" },
        },
      };
      const result = resolveResponsive(responsive, "desktop");
      expect(result.styles).toEqual({ padding: "lg", fontSize: "sm" });
    });
  });

  describe("three-tier cascading", () => {
    it("should cascade through mobile → tablet → desktop", () => {
      const responsive: ResponsiveSchema = {
        mobile: {
          layout: { type: "flex", direction: "column" },
          styles: { padding: "sm" },
        },
        tablet: {
          styles: { padding: "md" },
        },
        desktop: {
          layout: { type: "flex", direction: "row" },
        },
      };

      const mobileResult = resolveResponsive(responsive, "mobile");
      expect(mobileResult.layout).toEqual({
        type: "flex",
        direction: "column",
      });
      expect(mobileResult.styles).toEqual({ padding: "sm" });

      const tabletResult = resolveResponsive(responsive, "tablet");
      expect(tabletResult.layout).toEqual({
        type: "flex",
        direction: "column",
      });
      expect(tabletResult.styles).toEqual({ padding: "md" });

      const desktopResult = resolveResponsive(responsive, "desktop");
      expect(desktopResult.layout).toEqual({
        type: "flex",
        direction: "row",
      });
    });
  });
});
