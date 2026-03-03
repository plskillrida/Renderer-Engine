# Renderer Engine — Build Roadmap

> **Renderer** = Schema → React Components → Real UI  
> This is a **frontend-only** system. It does NOT call LLMs, generate schemas, or modify schemas.  
> It **renders UI from schema** — nothing more, nothing less.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                     JSON Schema                         │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│                   RENDERER ENGINE                       │
│                                                         │
│  ┌───────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  Component    │  │   Layout     │  │ Style Token  │  │
│  │  Registry     │  │  Interpreter │  │   Mapping    │  │
│  └───────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
│          │                 │                  │         │
│  ┌───────┴───────┐  ┌─────┴────────┐                    │
│  │  Responsive   │  │    State     │                    │
│  │  Behavior     │  │   Handling   │                    │
│  └───────────────┘  └──────────────┘                    │
└────────────────────────┬────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────┐
│                    Real UI (React)                       │
└─────────────────────────────────────────────────────────┘
```

---

## Phase 0 — Project Setup

**Goal:** Bootstrap the React project, establish folder structure, tooling, and conventions.

### Tasks

| #  | Task                                        | Details                                                                 |
|----|---------------------------------------------|-------------------------------------------------------------------------|
| 0.1 | Initialize React project                   | Use Vite + React + TypeScript                                           |
| 0.2 | Set up folder structure                    | See **Folder Structure** section below                                  |
| 0.3 | Install core dependencies                  | `react`, `react-dom`, `typescript`                                      |
| 0.4 | Configure linting & formatting             | ESLint + Prettier                                                       |
| 0.5 | Create sample schema JSON for testing      | A minimal schema with 2-3 components to validate each phase against     |

### Folder Structure

```
src/
├── renderer/
│   ├── Renderer.tsx              # Root renderer component
│   ├── registry/
│   │   ├── componentRegistry.ts  # Central component map
│   │   └── index.ts
│   ├── layout/
│   │   ├── layoutInterpreter.ts  # Layout rules → CSS styles
│   │   └── index.ts
│   ├── tokens/
│   │   ├── tokenMapper.ts        # Design token resolution
│   │   ├── defaultTokens.ts      # Default token definitions
│   │   └── index.ts
│   ├── responsive/
│   │   ├── useBreakpoint.ts      # Hook: current breakpoint
│   │   ├── responsiveResolver.ts # Picks layout per breakpoint
│   │   └── index.ts
│   ├── state/
│   │   ├── stateHandler.ts       # State logic (visible, disabled, etc.)
│   │   └── index.ts
│   └── types/
│       └── schema.ts             # TypeScript types for the schema
├── components/
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── Input.tsx
│   └── index.ts
└── App.tsx
```

### Deliverable

- Running React app that renders a hardcoded `<Button label="Submit" />` from a JSON schema.

---

## Phase 1 — Component Registry

**Goal:** Build a central dictionary that maps schema `type` strings → actual React components.

### Core Concept

```
Schema: { "type": "Button" }  →  Registry lookup  →  <ButtonComponent />
```

### Tasks

| #  | Task                                         | Details                                                                |
|----|----------------------------------------------|------------------------------------------------------------------------|
| 1.1 | Define `ComponentRegistry` type             | `Record<string, React.ComponentType<any>>`                             |
| 1.2 | Create `componentRegistry.ts`               | Map of `"Button" → ButtonComponent`, `"Card" → CardComponent`, etc.   |
| 1.3 | Build base UI components                    | `Button`, `Card`, `Header`, `Sidebar`, `Input` — minimal versions     |
| 1.4 | Create `Renderer.tsx`                       | Reads `node.type`, looks up in registry, renders `<Component {...node.props} />` |
| 1.5 | Add fallback for unknown types              | If type not in registry → render warning/placeholder, never crash      |
| 1.6 | Add `registerComponent()` utility           | Allow dynamic registration of new components at runtime                |
| 1.7 | Write unit tests                            | Test known type renders, unknown type falls back, props pass through   |

### Key Code Pattern

```tsx
// componentRegistry.ts
const componentRegistry: Record<string, React.ComponentType<any>> = {
  Button: ButtonComponent,
  Card: CardComponent,
  Header: HeaderComponent,
  Sidebar: SidebarComponent,
  Input: InputComponent,
};

// Renderer.tsx
const Component = componentRegistry[node.type];
if (!Component) return <UnknownComponent type={node.type} />;
return <Component {...node.props} />;
```

### Why This Matters

| Without Registry           | With Registry              |
|---------------------------|----------------------------|
| LLM can invent random types | Only known components render |
| Renderer crashes           | Easy to extend              |
| No control or validation   | Strong, predictable architecture |

### Deliverable

- Render any component from `{ "type": "X", "props": {...} }` via registry lookup.
- Unknown types fail gracefully with a visible fallback.

---

## Phase 2 — Layout Interpreter

**Goal:** Read layout rules from schema and convert them into real CSS / inline styles.

### Core Concept

```
Schema: { "layout": { "type": "flex", "direction": "row", "gap": 16 } }
  →  Layout Interpreter
  →  style={ display: "flex", flexDirection: "row", gap: "16px" }
```

### Tasks

| #  | Task                                         | Details                                                                     |
|----|----------------------------------------------|-----------------------------------------------------------------------------|
| 2.1 | Define `LayoutSchema` type                  | `{ type, direction, justify, align, gap, wrap, ... }`                       |
| 2.2 | Build `interpretLayout()` function          | Takes layout schema object → returns `React.CSSProperties`                 |
| 2.3 | Support `flex` layout type                  | Map `direction`, `justify`, `align`, `gap`, `wrap`                          |
| 2.4 | Support `grid` layout type                  | Map `columns`, `rows`, `gap`, `areas`                                       |
| 2.5 | Support `stack` shorthand                   | Vertical/horizontal stack as syntactic sugar over flex                       |
| 2.6 | Integrate into `Renderer.tsx`               | Apply interpreted layout styles to wrapper `<div>` around children          |
| 2.7 | Handle nesting                              | Each schema node can have its own layout; children inherit container layout |
| 2.8 | Write unit tests                            | Test flex, grid, stack, edge cases (missing fields, invalid values)         |

### Layout Property Mapping

| Schema Field   | CSS Property        | Example                  |
|---------------|---------------------|--------------------------|
| `type: "flex"` | `display: "flex"`   |                          |
| `direction`    | `flexDirection`     | `"row"` → `"row"`       |
| `justify`      | `justifyContent`    | `"space-between"`        |
| `align`        | `alignItems`        | `"center"`               |
| `gap`          | `gap`               | `16` → `"16px"`          |
| `wrap`         | `flexWrap`          | `true` → `"wrap"`        |
| `type: "grid"` | `display: "grid"`   |                          |
| `columns`      | `gridTemplateColumns` | `3` → `"repeat(3, 1fr)"` |

### Deliverable

- Schema layout objects correctly produce styled containers.
- Nested layouts work recursively.

---

## Phase 3 — Style Token Mapping

**Goal:** Resolve abstract token names (e.g., `"primary"`) to real values (e.g., `#6200EE`) using design tokens.

### Core Concept

```
Schema: { "styles": { "backgroundColor": "primary" } }
  +  Tokens: { "colors": { "primary": "#6200EE" } }
  →  Token Mapper
  →  style={ backgroundColor: "#6200EE" }
```

### Tasks

| #  | Task                                         | Details                                                                      |
|----|----------------------------------------------|------------------------------------------------------------------------------|
| 3.1 | Define `DesignTokens` type                  | `{ colors, typography, spacing, borderRadius, shadows, ... }`                |
| 3.2 | Create `defaultTokens.ts`                   | Ship with a sensible default token set (Material 3-inspired)                 |
| 3.3 | Build `resolveTokens()` function            | Takes a styles object + token definitions → returns resolved CSS properties  |
| 3.4 | Handle nested token paths                   | `"colors.primary"` lookups via dot notation                                  |
| 3.5 | Create `TokenProvider` context              | React context that provides token set to entire renderer tree                |
| 3.6 | Support theming / token overrides           | Allow passing custom token set (dark mode, brand themes)                     |
| 3.7 | Integrate into `Renderer.tsx`               | Merge resolved token styles with layout styles on each component             |
| 3.8 | Write unit tests                            | Token resolution, fallback for unknown tokens, theme switching               |

### Token Categories

| Category        | Example Tokens                                    |
|----------------|--------------------------------------------------|
| **Colors**      | `primary`, `secondary`, `surface`, `error`, `onPrimary` |
| **Typography**  | `fontFamily`, `fontSize.sm/md/lg`, `fontWeight`   |
| **Spacing**     | `spacing.xs/sm/md/lg/xl` → `4/8/16/24/32`        |
| **Radius**      | `borderRadius.sm/md/lg` → `4/8/16`               |
| **Shadows**     | `shadow.sm/md/lg` → box-shadow values             |

### Why This Matters

| Without Token Mapping      | With Token Mapping             |
|---------------------------|-------------------------------|
| Hardcoded hex codes        | Change once → whole UI updates |
| No theme switching         | Dark mode ready                |
| No design consistency      | Material 3-style token system  |

### Deliverable

- `"backgroundColor": "primary"` resolves to actual color from token set.
- Switching token sets (e.g., light → dark) re-themes the entire rendered UI.

---

## Phase 4 — Responsive Behavior

**Goal:** Render different layouts / styles based on screen size (mobile, tablet, desktop).

### Core Concept

```
Schema:
{
  "responsive": {
    "mobile":  { "layout": { "type": "flex", "direction": "column" } },
    "desktop": { "layout": { "type": "flex", "direction": "row" } }
  }
}
  →  Responsive Resolver (checks screen width)
  →  Applies correct layout
```

### Tasks

| #  | Task                                         | Details                                                                    |
|----|----------------------------------------------|----------------------------------------------------------------------------|
| 4.1 | Define breakpoints                          | `mobile: 0-767`, `tablet: 768-1023`, `desktop: 1024+`                     |
| 4.2 | Build `useBreakpoint()` hook                | Returns current breakpoint name; listens to `resize`                       |
| 4.3 | Build `resolveResponsive()` function        | Takes responsive schema + current breakpoint → returns active layout/styles |
| 4.4 | Integrate into `Renderer.tsx`               | Before interpreting layout, check if responsive overrides exist            |
| 4.5 | Support per-component responsive overrides  | Each node can have its own `responsive` block                              |
| 4.6 | Optional: CSS media query generation        | For SSR-friendly or CSS-only responsive as an alternative approach          |
| 4.7 | Write unit tests                            | Mock window widths, verify correct layout is chosen per breakpoint         |

### Breakpoint Defaults

| Breakpoint | Range           | Typical Devices        |
|-----------|-----------------|------------------------|
| `mobile`   | `0 – 767px`     | Phones                 |
| `tablet`   | `768 – 1023px`  | Tablets, small laptops |
| `desktop`  | `1024px+`       | Laptops, desktops      |

### Deliverable

- Same schema renders column layout on mobile, row layout on desktop.
- Resizing the browser triggers live re-layout.

---

## Phase 5 — State Handling

**Goal:** Make rendered components interactive by interpreting state from the schema.

### Core Concept

```
Schema:
{
  "state": {
    "visible": true,
    "disabled": false,
    "loading": false
  }
}
  →  State Handler
  →  if (!visible) return null;
     <Component disabled={disabled} loading={loading} />
```

### Tasks

| #  | Task                                         | Details                                                                    |
|----|----------------------------------------------|----------------------------------------------------------------------------|
| 5.1 | Define `ComponentState` type                | `{ visible, disabled, loading, hover, focus, active, expanded, selected }` |
| 5.2 | Build `applyState()` function               | Takes state object → returns props + conditional render logic              |
| 5.3 | Handle `visible: false`                     | Component is not rendered at all (`return null`)                           |
| 5.4 | Handle `disabled`                           | Pass as prop; components must respect it                                   |
| 5.5 | Handle `loading`                            | Pass as prop; components can show skeleton/spinner                         |
| 5.6 | Handle interactive states                   | `hover`, `focus`, `active` — apply via CSS pseudo-classes or event handlers |
| 5.7 | Handle UI states                            | `expanded`, `selected` — toggle-based states managed via local React state |
| 5.8 | Integrate into `Renderer.tsx`               | Apply state logic before rendering each component                          |
| 5.9 | Write unit tests                            | Test visibility toggle, disabled prop passing, loading state               |

### Supported States

| State       | Behavior                                   |
|------------|-------------------------------------------|
| `visible`   | `false` → component not rendered           |
| `disabled`  | Passed as prop, disables interaction       |
| `loading`   | Passed as prop, shows loading indicator    |
| `hover`     | Style changes on mouse hover               |
| `focus`     | Style changes when focused                 |
| `active`    | Style changes when pressed/active          |
| `expanded`  | Toggle expanded/collapsed content          |
| `selected`  | Toggle selected visual state               |

### Deliverable

- Components respond to state flags from schema.
- `visible: false` hides components; `disabled: true` disables them.
- Interactive states (hover, focus) work correctly.

---

## Phase 6 — Integration & Renderer Pipeline

**Goal:** Wire all five systems into a single, clean render pipeline.

### Render Pipeline (per schema node)

```
Schema Node
  │
  ├─ 1. Registry Lookup        → find the React component
  │
  ├─ 2. State Handling          → check visible, disabled, loading
  │     (if not visible → skip)
  │
  ├─ 3. Responsive Resolver     → pick layout/styles for current breakpoint
  │
  ├─ 4. Layout Interpreter      → convert layout rules → CSS
  │
  ├─ 5. Token Mapper            → resolve token names → real values
  │
  └─ 6. Render                  → <Component {...props} style={mergedStyles}>
                                      {children (recurse)}
                                   </Component>
```

### Tasks

| #  | Task                                         | Details                                                         |
|----|----------------------------------------------|-----------------------------------------------------------------|
| 6.1 | Build unified `renderNode()` function       | Orchestrates all 5 systems in correct order                     |
| 6.2 | Handle recursive children rendering         | Schema nodes can have `children: [...]` arrays                  |
| 6.3 | Error boundaries                            | Wrap each component in React error boundary for resilience      |
| 6.4 | Performance: memoization                    | Memoize registry lookups, token resolution, layout interpretation |
| 6.5 | Build `<SchemaRenderer schema={...} />`     | Single entry-point component that takes full schema and renders  |
| 6.6 | End-to-end test with full schema            | Render a complete multi-component schema with all features       |

### Deliverable

- `<SchemaRenderer schema={mySchema} />` renders a full, styled, responsive, interactive UI.

---

## Phase 7 — Testing, Polish & Documentation

| #  | Task                                         | Details                                          |
|----|----------------------------------------------|--------------------------------------------------|
| 7.1 | Unit tests for every module                 | Registry, layout, tokens, responsive, state       |
| 7.2 | Integration tests                           | Full schema → rendered output snapshots           |
| 7.3 | Edge case handling                          | Empty schema, unknown types, missing tokens, etc. |
| 7.4 | Developer documentation                     | How to add components, tokens, layouts            |
| 7.5 | Performance profiling                       | Ensure large schemas render efficiently           |

---

## Build Order Summary

```
Phase 0  →  Project Setup
Phase 1  →  Component Registry          (foundation — everything depends on this)
Phase 2  →  Layout Interpreter           (structural positioning)
Phase 3  →  Style Token Mapping          (design consistency)
Phase 4  →  Responsive Behavior          (multi-device support)
Phase 5  →  State Handling               (interactivity)
Phase 6  →  Integration & Pipeline       (wire everything together)
Phase 7  →  Testing & Polish             (production readiness)
```

Each phase builds on the previous. **Phase 1 is the foundation** — without the registry, nothing else works. Phases 2–5 are independent modules that plug into the renderer. Phase 6 is the glue.

---

## Constraints (Non-Negotiable)

| Rule                        | Reason                                    |
|----------------------------|------------------------------------------|
| Renderer does NOT call LLM  | It is a pure rendering layer              |
| Renderer does NOT generate schema | Schema comes from upstream           |
| Renderer does NOT modify schema   | Read-only consumption of schema      |
| Unknown types never crash    | Graceful fallback for every edge case    |
| Token-based styling only     | No hardcoded colors/sizes in components  |

---

*This roadmap is the blueprint. Each phase will be implemented step by step.*
