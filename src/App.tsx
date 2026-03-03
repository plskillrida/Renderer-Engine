import { useEffect } from "react";
import { SchemaRenderer } from "./renderer";
import { setupRegistry } from "./renderer/setup";
import { sampleSchema } from "./schemas/sampleSchema";

function App() {
  // Register all components on mount
  useEffect(() => {
    setupRegistry();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FFFBFE",
        fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
      }}
    >
      <SchemaRenderer schema={sampleSchema} />
    </div>
  );
}

export default App;
