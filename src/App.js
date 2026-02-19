import React, { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => setDarkMode(!darkMode);

  const lightStyles = {
    backgroundColor: "#fff8f0",
    color: "#333",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    transition: "all 0.4s ease",
    fontFamily: "'Comic Sans MS', cursive, sans-serif",
  };

  const darkStyles = {
    backgroundColor: "#2f2b44",
    color: "#f0e6f6",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    transition: "all 0.4s ease",
    fontFamily: "'Comic Sans MS', cursive, sans-serif",
  };

  return (
    <div style={darkMode ? darkStyles : lightStyles}>
      <h1 style={{ fontSize: 36, marginBottom: 10 }}>
        {darkMode ? "🌙 Night Owl Mode" : "☀️ Sunshine Mode"}
      </h1>

      <label
        style={{
          display: "flex",
          alignItems: "center",
          cursor: "pointer",
          marginTop: 20,
          userSelect: "none",
          gap: 12,
          fontWeight: "bold",
          fontSize: 18,
        }}
      >
        <input
          type="checkbox"
          checked={darkMode}
          onChange={toggleMode}
          style={{ display: "none" }}
          aria-label="Toggle dark/light mode"
        />
        <span
          style={{
            width: 60,
            height: 30,
            backgroundColor: darkMode ? "#7f53ac" : "#fcd5ce",
            borderRadius: 30,
            position: "relative",
            transition: "background-color 0.3s",
            boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: 3,
              left: darkMode ? 32 : 3,
              width: 24,
              height: 24,
              backgroundColor: "white",
              borderRadius: "50%",
              transition: "left 0.3s",
              boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
            }}
          />
        </span>
        <span>{darkMode ? "✨ Sweet Dreams!" : "🌸 Hello Sunshine!"}</span>
      </label>
    </div>
  );
}

export default App;
