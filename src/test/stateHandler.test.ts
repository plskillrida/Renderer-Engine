// Unit tests for stateHandler
import { describe, it, expect } from "vitest";
import { applyState } from "../renderer/state/stateHandler";
import type { ComponentState } from "../renderer/types/schema";

describe("applyState", () => {
  describe("undefined / missing state", () => {
    it("should return default result for undefined state", () => {
      const result = applyState(undefined);
      expect(result.shouldRender).toBe(true);
      expect(result.stateProps).toEqual({});
      expect(result.interactiveStyles).toEqual({});
    });
  });

  describe("visibility", () => {
    it("should set shouldRender to false when visible is false", () => {
      const result = applyState({ visible: false });
      expect(result.shouldRender).toBe(false);
    });

    it("should set shouldRender to true when visible is true", () => {
      const result = applyState({ visible: true });
      expect(result.shouldRender).toBe(true);
    });

    it("should default shouldRender to true when visible is not set", () => {
      const result = applyState({});
      expect(result.shouldRender).toBe(true);
    });
  });

  describe("disabled state", () => {
    it("should pass disabled: true as a state prop", () => {
      const result = applyState({ disabled: true });
      expect(result.stateProps.disabled).toBe(true);
    });

    it("should pass disabled: false as a state prop", () => {
      const result = applyState({ disabled: false });
      expect(result.stateProps.disabled).toBe(false);
    });

    it("should not include disabled when not specified", () => {
      const result = applyState({});
      expect(result.stateProps).not.toHaveProperty("disabled");
    });
  });

  describe("loading state", () => {
    it("should pass loading: true as a state prop", () => {
      const result = applyState({ loading: true });
      expect(result.stateProps.loading).toBe(true);
    });

    it("should not include loading when not specified", () => {
      const result = applyState({});
      expect(result.stateProps).not.toHaveProperty("loading");
    });
  });

  describe("expanded state", () => {
    it("should pass expanded: true as a state prop", () => {
      const result = applyState({ expanded: true });
      expect(result.stateProps.expanded).toBe(true);
    });

    it("should pass expanded: false as a state prop", () => {
      const result = applyState({ expanded: false });
      expect(result.stateProps.expanded).toBe(false);
    });

    it("should not include expanded when not specified", () => {
      const result = applyState({});
      expect(result.stateProps).not.toHaveProperty("expanded");
    });
  });

  describe("selected state", () => {
    it("should pass selected: true as a state prop", () => {
      const result = applyState({ selected: true });
      expect(result.stateProps.selected).toBe(true);
    });

    it("should not include selected when not specified", () => {
      const result = applyState({});
      expect(result.stateProps).not.toHaveProperty("selected");
    });
  });

  describe("interactive styles", () => {
    it("should pass hover styles", () => {
      const hoverStyles = { backgroundColor: "#EEE", transform: "scale(1.05)" };
      const result = applyState({ hover: hoverStyles });
      expect(result.interactiveStyles.hover).toEqual(hoverStyles);
    });

    it("should pass focus styles", () => {
      const focusStyles = { outline: "2px solid blue" };
      const result = applyState({ focus: focusStyles });
      expect(result.interactiveStyles.focus).toEqual(focusStyles);
    });

    it("should pass active styles", () => {
      const activeStyles = { transform: "scale(0.98)" };
      const result = applyState({ active: activeStyles });
      expect(result.interactiveStyles.active).toEqual(activeStyles);
    });

    it("should not include interactive styles when not specified", () => {
      const result = applyState({});
      expect(result.interactiveStyles).toEqual({});
    });

    it("should handle all interactive styles together", () => {
      const state: ComponentState = {
        hover: { backgroundColor: "#EEE" },
        focus: { outline: "2px solid blue" },
        active: { transform: "scale(0.98)" },
      };
      const result = applyState(state);
      expect(result.interactiveStyles.hover).toEqual({
        backgroundColor: "#EEE",
      });
      expect(result.interactiveStyles.focus).toEqual({
        outline: "2px solid blue",
      });
      expect(result.interactiveStyles.active).toEqual({
        transform: "scale(0.98)",
      });
    });
  });

  describe("combined states", () => {
    it("should handle visibility + disabled + hover together", () => {
      const result = applyState({
        visible: true,
        disabled: true,
        hover: { backgroundColor: "gray" },
      });
      expect(result.shouldRender).toBe(true);
      expect(result.stateProps.disabled).toBe(true);
      expect(result.interactiveStyles.hover).toEqual({
        backgroundColor: "gray",
      });
    });

    it("should handle all states at once", () => {
      const result = applyState({
        visible: true,
        disabled: false,
        loading: true,
        expanded: true,
        selected: false,
        hover: { opacity: "0.9" },
        focus: { outline: "1px solid" },
        active: { scale: "0.95" },
      });
      expect(result.shouldRender).toBe(true);
      expect(result.stateProps).toEqual({
        disabled: false,
        loading: true,
        expanded: true,
        selected: false,
      });
      expect(Object.keys(result.interactiveStyles)).toHaveLength(3);
    });
  });
});
