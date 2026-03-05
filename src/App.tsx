import { SchemaRenderer } from "./renderer";
import { setupRegistry } from "./renderer/setup";
import { sampleSchema } from "./schemas/sampleSchema";

// Register all components before any render
setupRegistry();

function App() {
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
