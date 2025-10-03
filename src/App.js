import React, { useState } from "react";

function App() {
  const [q, setQ] = useState("");
  const [result, setResult] = useState(null);

  function handleSearch(e) {
    e.preventDefault();
    if (!q) return;

    // Fake result for now — later we’ll connect to backend
    setResult({
      brand: "Apple",
      model: "iPhone 17 Pro",
      release: "2025-09-12",
      specs: {
        display: "6.3'' OLED, 120Hz",
        soc: "A19 Bionic",
        ram: "8GB",
        battery: "3400mAh"
      }
    });
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: "600px", margin: "20px auto" }}>
      <h2>Phone Finder</h2>
      <form onSubmit={handleSearch}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search mobile model (e.g. iPhone 17 Pro)"
          style={{ width: "100%", padding: "12px", fontSize: "16px" }}
        />
      </form>

      {result && (
        <div style={{ border: "1px solid #ddd", marginTop: "16px", padding: "12px", borderRadius: "6px" }}>
          <h3>{result.brand} {result.model}</h3>
          <p><strong>Release:</strong> {result.release}</p>
          <p><strong>Display:</strong> {result.specs.display}</p>
          <p><strong>SoC:</strong> {result.specs.soc}</p>
          <p><strong>RAM:</strong> {result.specs.ram}</p>
          <p><strong>Battery:</strong> {result.specs.battery}</p>
        </div>
      )}
    </div>
  );
}

export default App;
