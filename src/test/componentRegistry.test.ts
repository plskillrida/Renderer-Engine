// Unit tests for componentRegistry
import { describe, it, expect, beforeEach } from "vitest";
import {
  componentRegistry,
  registerComponent,
  getComponent,
} from "../renderer/registry/componentRegistry";

// A simple mock component for testing
const MockButton = () => null;
const MockCard = () => null;

describe("componentRegistry", () => {
  beforeEach(() => {
    // Clear registry between tests
    for (const key of Object.keys(componentRegistry)) {
      delete componentRegistry[key];
    }
  });

  describe("registerComponent", () => {
    it("should register a component by name", () => {
      registerComponent("Button", MockButton);
      expect(componentRegistry["Button"]).toBe(MockButton);
    });

    it("should register multiple components", () => {
      registerComponent("Button", MockButton);
      registerComponent("Card", MockCard);
      expect(Object.keys(componentRegistry)).toHaveLength(2);
    });

    it("should overwrite an existing component with the same name", () => {
      registerComponent("Button", MockButton);
      registerComponent("Button", MockCard);
      expect(componentRegistry["Button"]).toBe(MockCard);
    });
  });

  describe("getComponent", () => {
    it("should return a registered component", () => {
      registerComponent("Button", MockButton);
      expect(getComponent("Button")).toBe(MockButton);
    });

    it("should return undefined for an unknown type", () => {
      expect(getComponent("NonExistent")).toBeUndefined();
    });

    it("should return undefined when registry is empty", () => {
      expect(getComponent("Button")).toBeUndefined();
    });

    it("should be case-sensitive", () => {
      registerComponent("Button", MockButton);
      expect(getComponent("button")).toBeUndefined();
      expect(getComponent("BUTTON")).toBeUndefined();
    });
  });
});
