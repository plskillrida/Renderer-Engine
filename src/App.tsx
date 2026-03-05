import { useState } from "react";
import { SchemaRenderer } from "./renderer";
import { setupRegistry } from "./renderer/setup";
import { sampleSchema } from "./schemas/sampleSchema";
import { fullTestSchema } from "./schemas/fullTestSchema";
import type { UISchema } from "./renderer/types";

// Register all components before any render
setupRegistry();

const schemas: Record<string, UISchema> = {
  sample: sampleSchema,
  fullTest: fullTestSchema,
};

function App() {
  const [activeSchema, setActiveSchema] = useState<string>("sample");

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FFFBFE",
        fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
      }}
    >
      {/* Schema switcher */}
      <div
        style={{
          padding: "8px 16px",
          backgroundColor: "#1C1B1F",
          display: "flex",
          gap: "8px",
          alignItems: "center",
        }}
      >
        <span style={{ color: "#FFFFFF", fontSize: "0.875rem", marginRight: "8px" }}>
          Schema:
        </span>
        {Object.keys(schemas).map((key) => (
          <button
            key={key}
            onClick={() => setActiveSchema(key)}
            style={{
              padding: "6px 16px",
              fontSize: "0.8rem",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              backgroundColor: activeSchema === key ? "#6200EE" : "#49454F",
              color: "#FFFFFF",
              fontWeight: activeSchema === key ? 600 : 400,
            }}
          >
            {key === "sample" ? "Sample" : "Full E2E Test"}
          </button>
        ))}
      </div>

      <SchemaRenderer schema={schemas[activeSchema]} />
    </div>
  );
}

export default App;
