// setup.ts — Register all components into the registry
// This is the single place where components are mapped to schema types.

import { registerComponent } from "../renderer/registry";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";
import { Input } from "../components/Input";

export function setupRegistry() {
  registerComponent("Button", Button);
  registerComponent("Card", Card);
  registerComponent("Header", Header);
  registerComponent("Sidebar", Sidebar);
  registerComponent("Input", Input);
}
