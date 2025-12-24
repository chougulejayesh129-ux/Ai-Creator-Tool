import { useState } from "react";
import axios from "axios";

function ToolsPage() {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setOutput("");

    try {
      const res = await axios.post("http://localhost:5000/api/tools/generate", { prompt });
      setOutput(res.data.output);
    } catch (err) {
      setOutput("❌ Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>AI Content Generator</h1>
      <textarea
        rows={4}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your prompt..."
        style={{ width: "60%", padding: "10px", marginTop: "20px" }}
      />
      <br />
      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate"}
      </button>
      <div style={{ marginTop: "30px", whiteSpace: "pre-wrap" }}>{output}</div>
    </div>
  );
}

export default ToolsPage;
